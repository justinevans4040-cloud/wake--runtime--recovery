const FIREBASE_DATABASE_URL = "https://pagefusion-d3cb1-default-rtdb.firebaseio.com";
const FIREBASE_API_KEY = "AIzaSyChNFuAAaO6oG3ESAE3i85smofmNudADMQ"; // pagefusion-7801e (dev)

// ✅ OUTSIDE the listener — never resets
var setting = {
    'speed': "25",
    'color': "white",
    'size': "70",
    'transparent': "20",
    'notes_welcome_notification': false,
    'scripts_welcome_notification': false,
    'ask_ai_welcome_notification1': false,
    'ask_ai_welcome_notification': false,
    'teleprompter_welcome_notification': false,
    'alignment': "center",
    'sidebar_icon': true,
    'edit_script_id': '',
    'selected_type': '',
    'transparent_button_info_open': false,
    'transparent_button_info_open1': false,
    'picture_in_picture_button_info_open': true,
    'script_selection_info_open': false,
    'script_selection_info_open1': true,
    'auto_title_info_open': false,
    'sidebar_icon_info': false,
    'join_beta_info': false,
    'user_signed_in': false,
    'smart_selection': false,
    'webCaptureHighlight_icon': false,
    'sidebar_icon_position_top': '70%',
    'whats_new_dot': true,
    'whats_new_dot1': true,
    'join_beta_dot': true,
    'newfeature1': true,
    'newfeature2': true,
    'newfeature3': true,
    'sidebar_icon_disabled_site': [],
    'first_use_date': "",
    'current_month': "",
    'floating_note_width': "",
    'floating_note_height': "",
    'new_feature_name': "",
    'new_feature_status': false,
    'show_filter_section': false,
    'sort_by': 'new',
    'auto_backup': true,
    'recent_note_state': 'float',
    'first_login': true,
    'docking_style': 'right',
    'valid_data': 'false',
    'current_version': "",
    'notification_dismissed': false,
    'settings_updated_at': 0,
    'icon_style': 'sidebar',
    'sidebar_style_chosen': false
};

// ✅ OUTSIDE the listener
var user_login_Details = {
    'email': "",
    'id': "",
    'name': "",
    'picture': '',
    'token': ''
};



  let cachedFirebaseToken = null;
  let cachedFirebaseTokenExpiry = 0;
  let cachedRefreshToken = null;
  let firebaseApiKey = null;

  // Matches popup.js / web app format: "Apr 24, 2026 3:45:12 pm"
  function formatUpdatedDate() {
      var d = new Date();
      var mon = d.toLocaleString('en-US', { month: 'short' });
      var day = String(d.getDate()).padStart(2, '0');
      var yr  = d.getFullYear();
      var h   = d.getHours() % 12 || 12;
      var min = String(d.getMinutes()).padStart(2, '0');
      var sec = String(d.getSeconds()).padStart(2, '0');
      var ampm = d.getHours() < 12 ? 'am' : 'pm';
      return mon + ' ' + day + ', ' + yr + ' ' + h + ':' + min + ':' + sec + ' ' + ampm;
  }

  // Last time we did a read-before-merge write (in-memory; resets on service worker restart = safe)
  let _lastMergeWriteTime = 0;
  const MERGE_STALE_MS = 10 * 60 * 1000; // 10 minutes

  // Lightweight merge: Firebase is source of truth; local wins only if newer by updated_at
  function mergeContentArrays(localArr, remoteArr, lastSync) {
      lastSync = lastSync || 0;
      var merged = {};
      // Start with all remote items
      (remoteArr || []).forEach(function(item) { if (item && item.id) merged[item.id] = item; });
      // Overlay local items that are genuinely newer or newly created
      (localArr || []).forEach(function(item) {
          if (!item || !item.id) return;
          var remote = merged[item.id];
          if (remote) {
              if (remote.trash == 1) return; // remote deletion wins
              if ((item.updated_at || 0) > (remote.updated_at || 0)) merged[item.id] = item;
          } else {
              // Not in Firebase — only add if created after last sync (offline-created)
              if (lastSync === 0 || (item.updated_at || 0) > lastSync) {
                  if (item.trash != 1) merged[item.id] = item;
              }
          }
      });
      return Object.values(merged);
  }

  // Sync full content + folder to Firebase after any silent save
  function syncSilentSaveToFirebase() {
      chrome.storage.local.get('firebase_refresh_token', function(res) {
          if (!res.firebase_refresh_token) return;
          _syncSilentSaveToFirebaseImpl();
      });
  }

  function _syncSilentSaveToFirebaseImpl() {
      getValidToken().then(function(token) {
          if (!token) return;
          chrome.storage.local.get(['scripts_data', 'folder_data', 'firebase_uid', 'id'], function(result) {
              var uid = result.firebase_uid || result.id;
              if (!uid) return;
              var content = (result.scripts_data || []).filter(function(item) { return item && !item.demo; });
              var folder = result.folder_data || [];

              // Guard: if local content is empty, restore from Firebase instead of overwriting
              if (content.length === 0) {
                  fetch(FIREBASE_DATABASE_URL + '/users/' + uid + '/content.json?auth=' + token)
                      .then(function(r) { return r.json(); })
                      .then(function(existing) {
                          if (existing && typeof existing === 'object' && Object.keys(existing).length > 0) {
                              fetch(FIREBASE_DATABASE_URL + '/users/' + uid + '.json?auth=' + token)
                                  .then(function(r) { return r.json(); })
                                  .then(function(firebaseData) {
                                      if (firebaseData && firebaseData.content) {
                                          var restored = Object.values(firebaseData.content);
                                          chrome.storage.local.set({ scripts_data: restored, folder_data: Object.values(firebaseData.folder || {}) });
                                      }
                                  }).catch(function() {});
                          }
                      }).catch(function() {});
                  return;
              }

              // Stale-session guard: if local data hasn't been refreshed from Firebase recently,
              // read-merge-write to avoid overwriting web app changes with stale extension data.
              var isStale = !_lastMergeWriteTime || (Date.now() - _lastMergeWriteTime) > MERGE_STALE_MS;
              if (isStale) {
                  fetch(FIREBASE_DATABASE_URL + '/users/' + uid + '.json?auth=' + token)
                      .then(function(r) { return r.json(); })
                      .then(function(remote) {
                          var lastSync = _lastMergeWriteTime || 0;
                          var mergedContent = mergeContentArrays(content, remote ? Object.values(remote.content || {}) : [], lastSync);
                          var mergedFolder  = mergeContentArrays(folder,  remote ? Object.values(remote.folder  || {}) : [], lastSync);
                          // Update local storage with merged result
                          chrome.storage.local.set({ scripts_data: mergedContent, folder_data: mergedFolder });
                          _lastMergeWriteTime = Date.now();
                          fetch(FIREBASE_DATABASE_URL + '/users/' + uid + '.json?auth=' + token, {
                              method: 'PATCH',
                              headers: { 'Content-Type': 'application/json' },
                              body: JSON.stringify({ content: mergedContent, folder: mergedFolder, updated_date: formatUpdatedDate() })
                          }).catch(function() {});
                      }).catch(function() {
                          // Read failed — fall back to direct write
                          fetch(FIREBASE_DATABASE_URL + '/users/' + uid + '.json?auth=' + token, {
                              method: 'PATCH',
                              headers: { 'Content-Type': 'application/json' },
                              body: JSON.stringify({ content: content, folder: folder, updated_date: formatUpdatedDate() })
                          }).catch(function() {});
                      });
                  return;
              }

              fetch(FIREBASE_DATABASE_URL + '/users/' + uid + '.json?auth=' + token, {
                  method: 'PATCH',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify({ content: content, folder: folder, updated_date: formatUpdatedDate() })
              }).then(function() { _lastMergeWriteTime = Date.now(); }).catch(function() {});
          });
      });
  }

  // Lazy token refresh — only called right before a sync
  async function getValidToken() {
      // 1. In-memory cache still valid
      if (cachedFirebaseToken && Date.now() < cachedFirebaseTokenExpiry) {
          return cachedFirebaseToken;
      }

      // 2. Recover from Chrome storage (survives service worker restarts)
      const stored = await chrome.storage.local.get([
          'firebase_id_token', 'firebase_token_expiry',
          'firebase_refresh_token', 'firebase_api_key',
          'token' // Google access token — last-resort fallback
      ]);

      if (!cachedRefreshToken && stored.firebase_refresh_token) cachedRefreshToken = stored.firebase_refresh_token;
      if (!firebaseApiKey) firebaseApiKey = stored.firebase_api_key || FIREBASE_API_KEY;

      if (stored.firebase_id_token && Date.now() < (stored.firebase_token_expiry || 0)) {
          cachedFirebaseToken = stored.firebase_id_token;
          cachedFirebaseTokenExpiry = stored.firebase_token_expiry;
          return cachedFirebaseToken;
      }

      // 3. Use refresh token to get a new ID token
      if (cachedRefreshToken) {
          try {
              const res = await fetch(
                  `https://securetoken.googleapis.com/v1/token?key=${firebaseApiKey}`,
                  {
                      method: "POST",
                      headers: { "Content-Type": "application/json" },
                      body: JSON.stringify({ grant_type: "refresh_token", refresh_token: cachedRefreshToken })
                  }
              );
              const data = await res.json();
              if (data.id_token) {
                  cachedFirebaseToken = data.id_token;
                  cachedFirebaseTokenExpiry = Date.now() + 55 * 60 * 1000;
                  if (data.refresh_token) cachedRefreshToken = data.refresh_token;
                  chrome.storage.local.set({
                      firebase_id_token: cachedFirebaseToken,
                      firebase_token_expiry: cachedFirebaseTokenExpiry,
                      firebase_refresh_token: cachedRefreshToken
                  });
                  return cachedFirebaseToken;
              }
          } catch(e) {}
      }

      return null;
  }


function openAddScriptBox() {
    chrome.tabs.query({ active: true, currentWindow: true }, function (tabs) {
        if (tabs.length > 0) {
            var valid = validUrl(tabs[0].url);
            if (valid == true) {
                chrome.tabs.sendMessage(tabs[0].id, { message: "popout_script_context", selectedType: 2, add: true }, (response) => {});
            }
        }
    });
}

function validUrl(tabURL) {
    var result = true;
    var not_supported_url = ["chrome://", "chrome.google.com", "addons.mozilla.org", "about:devtools", "about:newtab", "microsoftedge.microsoft.com", "edge://"];
    for (var i = 0; i < not_supported_url.length; i++) {
        if (tabURL.indexOf(not_supported_url[i]) > -1) {
            result = false;
            break;
        }
    }
    return result;
}

function executeScript(tab) {
    for (const cs of chrome.runtime.getManifest().content_scripts) {
        var valid = validUrl(tab.url);
        if (valid == true) {
            chrome.scripting.executeScript({
                target: { tabId: tab.id },
                files: cs.js,
            });
        }
    }
}

// chrome.runtime.onInstalled.addListener(function (details) {
//     if (details.reason === "install") {
//         chrome.storage.local.set({ is_new_user: true }, function () {});
//     }
// });

chrome.runtime.onInstalled.addListener(function (details) {
    if (details.reason === "install") {
        chrome.storage.local.set({ is_new_user: true }, function () {});
    }
});


chrome.runtime.setUninstallURL('https://forms.gle/ZJNxA8VAYGBQgQnq6');

chrome.contextMenus.onClicked.addListener(function (info, tab) {
    if (info.menuItemId === 'addToProNoto') {
        chrome.tabs.sendMessage(tab.id, { action: 'addToProNoto' });
    }
    if (info.menuItemId === 'addImageToProNoto') {
        chrome.tabs.sendMessage(tab.id, { action: 'addImageToProNoto', src: info.srcUrl });
    }
});

// Build all context menus once — no dynamic removal/recreation, so they appear instantly
function buildContextMenus() {
    chrome.contextMenus.removeAll(() => {
        // Text selection — Chrome only shows this when text is selected
        chrome.contextMenus.create({ id: 'addToProNoto', title: 'Save to ProNoto', contexts: ['selection'] });
        // Image — Chrome only shows this when right-clicking an image
        chrome.contextMenus.create({ id: 'addImageToProNoto', title: 'Save Image to ProNoto', contexts: ['image'] });
        // Shortcuts submenu — 'page' context excludes image, selection, and link by Chrome spec
        const shortcutContexts = ['page'];
        chrome.contextMenus.create({ id: 'proNotoQuickOptions', title: 'Pronoto Actions', contexts: shortcutContexts });
        chrome.contextMenus.create({ id: 'openPronoto', parentId: 'proNotoQuickOptions', title: 'Open Pronoto', contexts: shortcutContexts });
        chrome.contextMenus.create({ id: 'pageFusionAddScript', parentId: 'proNotoQuickOptions', title: 'Quick Note', contexts: shortcutContexts });
        chrome.contextMenus.create({ id: 'pageFusionTakeScreenshot', parentId: 'proNotoQuickOptions', title: 'Capture Selected Portion', contexts: shortcutContexts });
        chrome.contextMenus.create({ id: 'pageFusionTakeScreenshot1', parentId: 'proNotoQuickOptions', title: 'Capture Entire Screen', contexts: shortcutContexts });
        chrome.contextMenus.create({ id: 'pageFusionFloatingBoxAddWebLink', parentId: 'proNotoQuickOptions', title: 'Bookmark This Page', contexts: shortcutContexts });
        chrome.contextMenus.create({ id: 'pageFusionFloatingBoxAskAI', parentId: 'proNotoQuickOptions', title: 'Ask Noto AI', contexts: shortcutContexts });
        chrome.contextMenus.create({ id: 'pageFusionFloatingBoxSmartWebSelect', parentId: 'proNotoQuickOptions', title: 'Grab Web Snippet', contexts: shortcutContexts });
    });
}
chrome.runtime.onInstalled.addListener(buildContextMenus);
chrome.runtime.onStartup.addListener(buildContextMenus);

chrome.contextMenus.onClicked.addListener(function (info, tab) {
    switch (info.menuItemId) {
        case "openPronoto": chrome.tabs.sendMessage(tab.id, { message: 'open_pronoto_panel' }); break;
        case "pageFusionTakeScreenshot": chrome.tabs.sendMessage(tab.id, { action: 'take_screenshot' }); break;
        case "pageFusionTakeScreenshot1": chrome.tabs.sendMessage(tab.id, { action: 'take_screenshot_fullscreen' }); break;
        case "pageFusionAddScript": openAddScriptBox(); break;
        case "pageFusionFloatingBoxAddWebLink": chrome.tabs.sendMessage(tab.id, { action: 'bookmark_this_page' }); break;
        case "pageFusionFloatingBoxSmartWebSelect": chrome.tabs.sendMessage(tab.id, { action: 'text_image_capture' }); break;
        case "pageFusionFloatingBoxAskAI": chrome.tabs.sendMessage(tab.id, { action: 'ai_buddy_float' }); break;
    }
});

chrome.runtime.onInstalled.addListener(function (details) {
    if (details.reason == "install") {
        var script_data = [
            {
                demo: true, type: "2", transparent: true, transparency: "15",
                title: "🚀 Welcome to ProNoto",updated_at: Date.now(),
                description: `<div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; line-height: 1.6;"><h2 style="color: #00d4ff; text-align: center;">One Tool. <b>Infinite Uses.</b></h2><p style="text-align: center; color: #888; margin-bottom: 20px;">Discover how <b>ProNoto</b> transforms your workflow:</p><br><div style="background: rgba(255, 255, 255, 0.05); border-radius: 10px; padding: 15px; border: 1px solid rgba(255, 255, 255, 0.1);"><div style="margin-bottom: 15px;"><span style="background-color: #ff0054; color: white; padding: 2px 8px; border-radius: 4px; font-size: 0.8em; font-weight: bold; margin-right: 10px;">MEETINGS: </span><p style="display: inline;"><b> Capture action items</b> while on Zoom calls using our <b>Floating Mode</b>.</p><br></div><br><div style="margin-bottom: 15px;"><span style="background-color: #9d4edd; color: white; padding: 2px 8px; border-radius: 4px; font-size: 0.8em; font-weight: bold; margin-right: 10px;">RESEARCH: </span><p style="display: inline;"><b> Highlight web text</b> and instantly sync it to your <b>Nested Folders</b>.</p><br></div><br><div style="margin-bottom: 15px;"><span style="background-color: #00f5d4; color: #00332c; padding: 2px 8px; border-radius: 4px; font-size: 0.8em; font-weight: bold; margin-right: 10px;">CREATIVE: </span><p style="display: inline;"> Store <b>Inspiration Images</b> and <b>Color Palettes</b> with Drag & Drop.</p><br></div><br><div style="margin-bottom: 5px;"><span style="background-color: #ff9100; color: white; padding: 2px 8px; border-radius: 4px; font-size: 0.8em; font-weight: bold; margin-right: 10px;">STUDY: </span><p style="display: inline;"> Let <b>AI Summarize</b> long articles into <b>Concise Bullet Points</b>.</p></div><br><div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px; font-size: 0.9em;"><div style="color: #00d4ff;">✔ <b>Transparent</b> UI</div><div style="color: #00d4ff;">✔ <b>Offline</b> Access</div><div style="color: #00d4ff;">✔ <b>Cloud</b> Sync</div><div style="color: #00d4ff;">✔ <b>Secure</b> Data</div></div><hr style="border: 0; height: 1px; background: linear-gradient(to right, transparent, #555, transparent); margin: 25px 0;"><div style="text-align: center; padding: 10px;"><p style="font-size: 1.2em; color: #ffffff;">Ready to get organized?</p><div style="margin-top: 15px; padding: 12px; border: 2px dashed #ff9100; border-radius: 8px; background: rgba(255, 145, 0, 0.1);"><span style="font-weight: bold; color: #ff9100; font-size: 1.1em; letter-spacing: 1px;">✨ CREATE YOUR FIRST NOTE NOW</span></div><p style="font-size: 0.8em; color: #777; margin-top: 10px;">Click the <b>+ Add Note</b> button to get started.</p></div></div></div>`
            },
            {
                demo: true,type: "1", title: "Welcome to Prompter!", updated_at: Date.now(),
                description: "<h3>Experience the First-Ever Teleprompter Right in Your Browser!</h3><br><h4><b>🤖 <span style='color: orange;'>AI-Powered Script Generation</span></b></h4><p>Generate scripts effortlessly with our advanced AI.</p><br><p style='background-color: yellow; color: black; padding: 10px;'><b>Transform your presentations with Teleprompter.</b></p>"
            }
        ];

        chrome.storage.local.set({ 'scripts_data': script_data }, function () {});

        chrome.tabs.query({ currentWindow: true }, tabs => {
            for (const tab of tabs) { executeScript(tab); }
        });

        chrome.tabs.create({ url: "https://pronoto.ai/welcome-extension" });
    }
});

// ✅ SINGLE MAIN LISTENER
chrome.runtime.onMessage.addListener(function (request, sender, sendResponse) {

    if (request.message === 'start_capture') {
        chrome.tabs.query({active: true, currentWindow: true}).then(([tab]) => {
            chrome.scripting.insertCSS({ target: {tabId: tab.id}, files: ['css/screen-capture.css'] });
            chrome.scripting.executeScript({ target: {tabId: tab.id}, files: ['scripts/lib/screen-capture.js'] });
        });
        return false; // fire-and-forget
    }

    if (request.message === 'viewport_capture') {
        chrome.tabs.query({active: true, currentWindow: true}).then(([tab]) => {
            chrome.scripting.executeScript({ target: {tabId: tab.id}, files: ['scripts/lib/viewport-capture.js'] });
        });
        return false; // fire-and-forget
    }

    if (request.message === 'capture') {
        chrome.tabs.query({active: true, currentWindow: true}, (tab) => {
            chrome.tabs.captureVisibleTab(tab.windowId, {format: request.format, quality: request.quality}, (image) => {
                sendResponse({message: 'image', image});
            });
        });
    }

    if (request.message === "save_scripts") {
        var incoming = request.scripts_data;
        chrome.storage.local.get(['scripts_data', 'firebase_refresh_token'], function(result) {
            var isSignedIn = !!result.firebase_refresh_token;
            // Guards only apply when signed in — protects against accidental data loss during sync
            if (isSignedIn) {
                if (!incoming || !Array.isArray(incoming) || incoming.length === 0) {
                    sendResponse({ status: "skipped_empty" });
                    return;
                }
                var existing = result.scripts_data || [];
                if (existing.length >= 6 && incoming.length < existing.length * 0.5) {
                    sendResponse({ status: "skipped_reduction" });
                    return;
                }
            }
            chrome.storage.local.set({ 'scripts_data': incoming || [] });
            sendResponse({ status: "ok" });
        });
        return true; // async response
    }

    // Silent capture saves — bypass popup.js, save directly to chrome.storage
    if (request.message === 'save_capture_silent') {
        var _tabId1 = sender.tab.id;
        chrome.storage.local.get(['scripts_data', 'folder_data', 'active_space'], function(result) {
            var scripts = result.scripts_data || [];
            var activeSpace = result.active_space || null;
            var note = Object.assign({}, request.note);
            note.id = note.id || crypto.randomUUID();
            if (activeSpace) note.folderID = activeSpace.id;
            scripts.push(note);
            chrome.storage.local.set({ scripts_data: scripts }, function() {
                var folders = (result.folder_data || []).filter(function(f) { return !f.trash && (f.type == 2 || f.type == null || f.type == undefined); });
                chrome.tabs.sendMessage(_tabId1, { action: 'show_space_card', noteId: note.id, folders: folders, activeSpace: activeSpace, captureType: request.toastMsg || 'Saved!' });
                syncSilentSaveToFirebase();
            });
        });
        sendResponse({});
        return true;
    }

    if (request.message === 'save_screenshot_silent') {
        var _tabId2 = sender.tab.id;
        chrome.tabs.get(_tabId2, function(tab) {
            var noteTitle = tab.title || 'Screenshot';
            var noteUrl = tab.url || '';
            var description = "<p><img src='" + request.selectedImg + "' style='max-width:-webkit-fill-available;'/></p>";
            chrome.storage.local.get(['scripts_data', 'folder_data', 'active_space'], function(result) {
                var scripts = result.scripts_data || [];
                var activeSpace = result.active_space || null;
                var noteId = crypto.randomUUID();
                var note = { id: noteId, type: 2, title: noteTitle, description: description, updated_date: formatUpdatedDate(), updated_at: Date.now(), note_type: 4, web_link: noteUrl };
                if (activeSpace) note.folderID = activeSpace.id;
                scripts.push(note);
                chrome.storage.local.set({ scripts_data: scripts }, function() {
                    var folders = (result.folder_data || []).filter(function(f) { return !f.trash && (f.type == 2 || f.type == null || f.type == undefined); });
                    chrome.tabs.sendMessage(_tabId2, { action: 'show_space_card', noteId: noteId, folders: folders, activeSpace: activeSpace, captureType: 'Screenshot saved!' });
                    syncSilentSaveToFirebase();
                });
            });
        });
        sendResponse({});
        return true;
    }

    if (request.message === 'save_snippet_silent') {
        var _tabId3 = sender.tab.id;
        var pageTitle = request.pageTitle || '';
        var pageUrl = request.pageUrl || '';
        var domain = '';
        try { domain = new URL(pageUrl).hostname.replace(/^www\./, ''); } catch(e) { domain = pageUrl; }
        var description = '<p><strong>\u2014 Web Snippet \u2014</strong></p>' +
            '<p><em>\u201c' + request.selectedText + '\u201d</em></p>' +
            '<p>' + pageTitle + ' \u00b7 <a href="' + pageUrl + '" target="_blank">' + domain + '</a></p>';
        chrome.storage.local.get(['scripts_data', 'folder_data', 'active_space'], function(result) {
            var scripts = result.scripts_data || [];
            var activeSpace = result.active_space || null;
            var noteId = crypto.randomUUID();
            var note = { id: noteId, type: 2, title: pageTitle, description: description, updated_date: formatUpdatedDate(), updated_at: Date.now(), note_type: 3, web_link: pageUrl };
            if (activeSpace) note.folderID = activeSpace.id;
            scripts.push(note);
            chrome.storage.local.set({ scripts_data: scripts }, function() {
                var folders = (result.folder_data || []).filter(function(f) { return !f.trash && (f.type == 2 || f.type == null || f.type == undefined); });
                chrome.tabs.sendMessage(_tabId3, { action: 'show_space_card', noteId: noteId, folders: folders, activeSpace: activeSpace, captureType: 'Snippet saved!' });
                syncSilentSaveToFirebase();
            });
        });
        sendResponse({});
        return true;
    }

    if (request.message === "get_scripts_data") {
        chrome.storage.local.get(['scripts_data'], function (result) {
            sendResponse({ scripts_data: result.scripts_data });
        });
    }

    if (request.message === "save_folder_data") {
        chrome.storage.local.set({ 'folder_data': request.folder_data });
        sendResponse({ status: "ok" });
        return false;
    }

    if (request.message === 'set_active_space') {
        chrome.storage.local.set({ active_space: request.space || null }, function() {
            sendResponse({ status: 'ok' });
        });
        return true;
    }

    if (request.message === 'move_note_to_space') {
        chrome.storage.local.get(['scripts_data'], function(result) {
            var scripts = result.scripts_data || [];
            var note = scripts.find(function(n) { return n.id === request.noteId; });
            if (note) { note.folderID = request.spaceId || 0; note.updated_at = Date.now(); }
            chrome.storage.local.set({ scripts_data: scripts }, function() {
                sendResponse({ status: 'ok' });
            });
        });
        return true;
    }

    if (request.message === 'create_space_silent') {
        chrome.storage.local.get(['folder_data', 'scripts_data'], function(result) {
            var folders = result.folder_data || [];
            var scripts = result.scripts_data || [];
            var newId = Date.now();
            var newFolder = { id: newId, name: request.name, type: 2, updated_date: formatUpdatedDate(), updated_at: Date.now() };
            folders.push(newFolder);
            var note = scripts.find(function(n) { return n.id === request.noteId; });
            if (note) note.folderID = newId;
            chrome.storage.local.set({ folder_data: folders, scripts_data: scripts, active_space: { id: newId, name: request.name } }, function() {
                sendResponse({ status: 'ok', space: { id: newId, name: request.name } });
            });
        });
        return true;
    }

    if (request.message === "get_folder_data") {
        chrome.storage.local.get(['folder_data'], function (result) {
            sendResponse({ folder_data: result.folder_data });
        });
    }

    // ✅ FIXED: was nested before
    if (request.message === "save_user_login_Details") {
        chrome.storage.local.set(request.user_login_Details, function () {
            if (chrome.runtime.lastError) {
                sendResponse({ status: "error", message: chrome.runtime.lastError });
            } else {
                sendResponse({ status: "success", message: "User details saved successfully" });
            }
        });
    }

    if (request.action === 'captureFullScreen') {
        chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
            if (tabs.length > 0) {
                chrome.tabs.sendMessage(tabs[0].id, { message: 'viewport_capture' });
            }
        });
    }

    if (request.message === "get_user_login_Details") {
        chrome.storage.local.get(user_login_Details, function (result) {
            sendResponse({ user_login_Details: result });
        });
    }

if (request.message === "save_setting") {
    // ✅ Always stamp the time — applies to ALL 45 save calls automatically
    request.setting.settings_updated_at = Date.now();
    chrome.storage.local.set(request.setting);
    sendResponse({ status: "ok" });
    return false;
}
    if (request.message === "get_setting") {
        chrome.storage.local.get(setting, function (result) {
            sendResponse({ setting: result });
        });
    }

    if (request.message === "send_to_Ask_ai") {
        chrome.runtime.sendMessage({ msg: "send_to_Ask_ai", index: request.index });
    }

    if (request.message === "prompter_speed_control") {
        chrome.runtime.sendMessage({ msg: "prompter_speed_control", type: request.type });
    }

    if (request.message === "add_to_notebook") {
        chrome.runtime.sendMessage({ msg: "add_to_notebook", selectedText: request.selectedText });
    }

    if (request.message === "add_to_notebook_Screenshot") {
        chrome.runtime.sendMessage({ msg: "add_to_notebook_Screenshot", selectedImg: request.selectedImg });
    }

    if (request.message === "add_to_notebook_Screenshot1") {
        chrome.runtime.sendMessage({ msg: "add_to_notebook_Screenshot1", selectedImg: request.selectedImg });
    }

    if (request.message === "add_content_from_page") {
        chrome.runtime.sendMessage({ msg: "add_content_from_page", selectedText: request.selectedText });
    }

    if (request.message === "add_quick_note") {
        chrome.runtime.sendMessage({ msg: "add_quick_note" });
    }

    if (request.message === "add_prompter") {
        chrome.runtime.sendMessage({ msg: "add_prompter" });
    }

    if (request.message === "add_web_Link") {
        chrome.runtime.sendMessage({ msg: "add_web_Link" });
    }

    if (request.message === "add_web_capture_note") {
        chrome.runtime.sendMessage({ msg: "add_web_capture_note", selectedText: request.selectedText });
    }

    if (request.message === "smart_select_ai_note") {
        chrome.runtime.sendMessage({ msg: "smart_select_ai_note", selectedText: request.selectedText, action: request.action });
    }

    if (request.message === "backup_data") {
        chrome.runtime.sendMessage({ msg: "backup_data" });
    }

    if (request.message === "open_ask_ai") {
        chrome.runtime.sendMessage({ msg: "open_ask_ai" });
    }

    if (request.message === "edit_note") {
        chrome.runtime.sendMessage({ msg: "edit_note", edit_id: request.edit_id });
    }

    if (request.message === "refresh_data") {
        chrome.runtime.sendMessage({ msg: "refresh_data" });
        sendResponse({ status: "ok" });
        return false;
    }

    if (request.message === "refresh_setting") {
        chrome.runtime.sendMessage({ msg: "refresh_setting" });
        sendResponse({ status: "ok" });
        return false;
    }

    if (request.message === "show_paste_button_on_add_screen") {
        chrome.runtime.sendMessage({ msg: "show_paste_button_on_add_screen", selectedText: request.selectedText });
    }

    if (request.message === "hide_paste_button_on_add_screen") {
        chrome.runtime.sendMessage({ msg: "hide_paste_button_on_add_screen" });
    }

    if (request.message === "remove_selected_tele_script") {
        chrome.runtime.sendMessage({ msg: "remove_selected_tele_script" });
    }

    if (request.message === "add_link") {
        chrome.runtime.sendMessage({ msg: "add_link", page_link: request.page_link });
    }

  if (request.message === "store_firebase_token") {
      cachedFirebaseToken = request.token;
      cachedFirebaseTokenExpiry = Date.now() + 55 * 60 * 1000; // 55 min
      if (request.refreshToken) cachedRefreshToken = request.refreshToken;
      if (request.apiKey) firebaseApiKey = request.apiKey;
      chrome.storage.local.set({ user_signed_in: true });
      sendResponse({ success: true });
  }

if (request.message === "sync_content_to_firebase") {
      const requestedUid = request.uid;
      if (!requestedUid) { sendResponse({ success: false }); return true; }

      getValidToken().then(token => {
          if (!token) { sendResponse({ success: false }); return; }

          // Always use the verified Firebase UID from storage — never the potentially-stale
          // Google ID that popout_script may pass if migration hasn't updated storage yet
          chrome.storage.local.get(['scripts_data', 'folder_data', 'firebase_uid'], function(result) {
              const uid = result.firebase_uid || requestedUid;
              const content = (result.scripts_data || []).filter(item => item && !item.demo);
              const folder = result.folder_data || [];

              // Guard: if local content is empty, check Firebase before overwriting
              if (content.length === 0) {
                  fetch(`${FIREBASE_DATABASE_URL}/users/${uid}/content.json?auth=${token}`)
                      .then(r => r.json())
                      .then(existing => {
                          if (existing && typeof existing === 'object' && Object.keys(existing).length > 0) {
                              sendResponse({ success: false, error: 'data_loss_prevented' });
                          } else {
                              fetch(`${FIREBASE_DATABASE_URL}/users/${uid}.json?auth=${token}`, {
                                  method: "PATCH",
                                  headers: { "Content-Type": "application/json" },
                                  body: JSON.stringify({ content, folder, updated_date: formatUpdatedDate() })
                              }).then(() => sendResponse({ success: true }))
                              .catch(e => sendResponse({ success: false, error: e.message }));
                          }
                      }).catch(e => sendResponse({ success: false, error: e.message }));
                  return;
              }

              fetch(`${FIREBASE_DATABASE_URL}/users/${uid}.json?auth=${token}`, {
                  method: "PATCH",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({ content, folder, updated_date: formatUpdatedDate() })
              })
              .then(res => res.json())
              .then(() => sendResponse({ success: true }))
              .catch(e => sendResponse({ success: false, error: e.message }));
          });
      });

      return true;
  }



if (request.msg === "save_ai_chat") {
    const { uid, chatData } = request;

    if (!uid || !chatData || !cachedFirebaseToken) {
        sendResponse({ success: false, error: 'missing uid, chatData or token' });
        return true;
    }

    const url = `${FIREBASE_DATABASE_URL}/users/${uid}/ai_chats/${chatData.id}.json?auth=${cachedFirebaseToken}`;
    fetch(url, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(chatData)
    })
    .then(res => res.json())
    .then(data => {
        sendResponse(data?.error ? { success: false, error: data.error } : { success: true });
    })
    .catch(e => {
        sendResponse({ success: false, error: e.message });
    });
}


    // Only keep the message channel open for handlers that call sendResponse asynchronously.
    // Fire-and-forget messages must NOT return true — Chrome warns if the channel closes with no response.
    const asyncResponseMessages = [
        'capture',
        'get_scripts_data',
        'get_folder_data',
        'save_user_login_Details',
        'get_user_login_Details',
        'get_setting',
        'store_firebase_token',
        'sync_content_to_firebase',
        'save_ai_chat'
    ];
    return asyncResponseMessages.includes(request.message);
});
// ── SSO: receive custom token from SAAS (externally_connectable) ──────────────
chrome.runtime.onMessageExternal.addListener((message, sender, sendResponse) => {
    if (message.type !== "PRONOTO_EXTENSION_LOGIN") return false;

    const { token } = message;
    if (!token) { sendResponse({ success: false, error: "No token" }); return true; }

    (async () => {
        try {
            // Exchange custom token → Firebase idToken + refreshToken
            const res = await fetch(
                `https://identitytoolkit.googleapis.com/v1/accounts:signInWithCustomToken?key=${FIREBASE_API_KEY}`,
                {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ token, returnSecureToken: true })
                }
            );
            const data = await res.json();
            if (!data.idToken) throw new Error(data.error?.message || "No idToken returned");

            // Look up user profile (email, displayName)
            const infoRes = await fetch(
                `https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${FIREBASE_API_KEY}`,
                {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ idToken: data.idToken })
                }
            );
            const infoData = await infoRes.json();
            const userInfo = infoData.users?.[0] || {};

            const expiry = Date.now() + 55 * 60 * 1000;

            // Update in-memory cache
            cachedFirebaseToken = data.idToken;
            cachedFirebaseTokenExpiry = expiry;
            cachedRefreshToken = data.refreshToken;
            firebaseApiKey = FIREBASE_API_KEY;

            const ssoUserDetails = {
                id: data.localId || userInfo.localId || '',
                email: userInfo.email || '',
                name: userInfo.displayName || userInfo.email?.split('@')[0] || '',
                picture: userInfo.photoUrl || '',
                token: ''
            };

            // Persist everything — popup.js reads these on next open
            // Store individual keys so get_user_login_Details handler returns them correctly
            await chrome.storage.local.set({
                firebase_id_token: data.idToken,
                firebase_token_expiry: expiry,
                firebase_refresh_token: data.refreshToken,
                firebase_api_key: FIREBASE_API_KEY,
                firebase_uid: data.localId,
                signInMethod: 'sso',
                sso_custom_token: token,
                user_login_Details_sso: ssoUserDetails,
                // Individual keys for get_user_login_Details handler
                email: ssoUserDetails.email,
                id: ssoUserDetails.id,
                name: ssoUserDetails.name,
                picture: ssoUserDetails.picture,
                token: ''
            });

            // Also update in-memory user_login_Details for background use
            user_login_Details = ssoUserDetails;

            // Pre-populate Firebase SDK auth state in IndexedDB so popup.js is
            // already authenticated when it opens — eliminates the signInWithCustomToken
            // network call entirely (background & popup share the same extension origin IDB)
            const uid = ssoUserDetails.id;
            const idbKey = `firebase:authUser:${FIREBASE_API_KEY}:[DEFAULT]`;
            const firebaseUserRecord = {
                uid,
                email: ssoUserDetails.email,
                displayName: ssoUserDetails.name,
                photoURL: ssoUserDetails.picture,
                emailVerified: true,
                isAnonymous: false,
                providerData: (userInfo.providerUserInfo || []).map(p => ({
                    uid: p.rawId || p.federatedId || '',
                    displayName: p.displayName || '',
                    email: p.email || '',
                    phoneNumber: null,
                    photoURL: p.photoUrl || '',
                    providerId: p.providerId || 'google.com'
                })),
                stsTokenManager: {
                    refreshToken: data.refreshToken,
                    accessToken: data.idToken,
                    expirationTime: expiry
                },
                createdAt: userInfo.createdAt || String(Date.now()),
                lastLoginAt: userInfo.lastLoginAt || String(Date.now()),
                apiKey: FIREBASE_API_KEY,
                appName: '[DEFAULT]'
            };
            await new Promise((resolve) => {
                const req = indexedDB.open('firebaseLocalStorageDb', 1);
                req.onupgradeneeded = e => {
                    e.target.result.createObjectStore('firebaseLocalStorage', { keyPath: 'fbase_key' });
                };
                req.onsuccess = e => {
                    const idb = e.target.result;
                    const tx = idb.transaction('firebaseLocalStorage', 'readwrite');
                    tx.objectStore('firebaseLocalStorage').put({ fbase_key: idbKey, value: firebaseUserRecord });
                    tx.oncomplete = resolve;
                    tx.onerror = resolve; // non-fatal — popup will fall back to signInWithCustomToken
                };
                req.onerror = resolve;
            });

            sendResponse({ success: true });

            // Close the SAAS login tab — SSO is complete
            if (sender.tab?.id) chrome.tabs.remove(sender.tab.id);

            // Notify the popup (if open) so it can start syncing immediately
            chrome.runtime.sendMessage({
                type: 'SSO_COMPLETE',
                token,
                ssoUserDetails
            }).catch(() => {
                // Popup is not open — fine, verifyToken() will handle it on next open
            });
        } catch (e) {
            console.error("SSO token exchange failed:", e);
            sendResponse({ success: false, error: String(e) });
        }
    })();

    return true; // keep message channel open for async response
});
