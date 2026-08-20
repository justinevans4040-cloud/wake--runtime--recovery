
// Signal to pronoto.ai that the extension is installed — only on pronoto.ai pages
if (location.hostname === 'pronoto.ai' || location.hostname === 'www.pronoto.ai') {
    document.documentElement.setAttribute('data-pronoto-ext', 'true');
}

// Shared date formatter — matches popup.js / web app: "Apr 24, 2026 3:45:12 pm"
function pnFormatDate() {
    var d = new Date();
    var mon  = d.toLocaleString('en-US', { month: 'short' });
    var day  = String(d.getDate()).padStart(2, '0');
    var yr   = d.getFullYear();
    var h    = d.getHours() % 12 || 12;
    var min  = String(d.getMinutes()).padStart(2, '0');
    var sec  = String(d.getSeconds()).padStart(2, '0');
    var ampm = d.getHours() < 12 ? 'am' : 'pm';
    return mon + ' ' + day + ', ' + yr + ' ' + h + ':' + min + ':' + sec + ' ' + ampm;
}

var web_capture_text = "";
var enable_web_capture = false;
var web_capture_notification = true;

var web_capture_note = false;

 var smart_select_ai = false;

 var capture_screen_shot = false;

// ── Side Action Items settings — injected directly, no iframe ──────────────
function showSideIconSettingsModal() {
    if (document.getElementById("pnSettingsOverlay")) return;

    // Inject scoped styles once
    if (!document.getElementById("pnSettingsStyle")) {
        var s = document.createElement("style");
        s.id = "pnSettingsStyle";
        s.textContent = [
            "#pnSettingsOverlay{position:fixed;top:0;left:0;width:100%;height:100%;z-index:2147483647;display:flex;align-items:center;justify-content:center;backdrop-filter:blur(6px) brightness(0.80);background:rgba(6,11,20,0.55);}",
            "#pnSettingsPanel{font-family:'Inter','Helvetica Neue',Arial,sans-serif;background:#131E2E;border-radius:18px;width:460px;max-width:calc(100vw - 32px);max-height:84vh;overflow-y:auto;overflow-x:hidden;box-shadow:0 28px 70px rgba(0,0,0,0.7);color:#DDE5F0;scrollbar-width:thin;scrollbar-color:#2E4460 transparent;}",
            "#pnSettingsPanel::-webkit-scrollbar{width:5px;}",
            "#pnSettingsPanel::-webkit-scrollbar-thumb{background:#2E4460;border-radius:4px;}",
            "#pnSettingsPanel *{box-sizing:border-box;}",
            "#pnSettingsPanel .pn-sh{display:flex;justify-content:space-between;align-items:center;padding:20px 22px 16px;border-bottom:1px solid #1E3250;position:sticky;top:0;background:#131E2E;z-index:10;margin:0;}",
            "#pnSettingsPanel .pn-sh span{font-size:15px;font-weight:700;color:#E8EDF5;letter-spacing:0.1px;}",
            "#pnSettingsPanel .pn-sh-close{width:30px;height:30px;display:flex;align-items:center;justify-content:center;cursor:pointer;border-radius:8px;color:#6A8BAA;font-size:20px;line-height:1;transition:background 0.15s,color 0.15s;padding:0;background:none;border:none;}",
            "#pnSettingsPanel .pn-sh-close:hover{background:rgba(255,255,255,0.08);color:#DDE5F0;}",
            "#pnSettingsPanel .pn-body{padding:20px 22px 28px;display:flex;flex-direction:column;gap:16px;margin:0;}",
            "#pnSettingsBody{display:flex;flex-direction:column;gap:14px;}",
            "#pnSettingsPanel .pn-row{display:flex;align-items:center;justify-content:space-between;background:#1A2B42;border:1px solid #253650;border-radius:12px;padding:15px 18px;gap:16px;margin:0;}",
            "#pnSettingsPanel .pn-row-label{font-size:14px;font-weight:500;color:#C4D4E8;flex:1;}",
            "#pnSettingsPanel .pn-toggle{position:relative;width:44px;height:26px;flex-shrink:0;}",
            "#pnSettingsPanel .pn-toggle input{opacity:0;width:0;height:0;position:absolute;}",
            "#pnSettingsPanel .pn-toggle-track{position:absolute;inset:0;background:#3D5068;border-radius:13px;cursor:pointer;transition:background 0.2s;}",
            "#pnSettingsPanel .pn-toggle input:checked+.pn-toggle-track{background:#F6B640;}",
            "#pnSettingsPanel .pn-toggle-track::after{content:'';position:absolute;width:20px;height:20px;background:#fff;border-radius:50%;top:3px;left:3px;transition:transform 0.2s;box-shadow:0 1px 4px rgba(0,0,0,0.25);}",
            "#pnSettingsPanel .pn-toggle input:checked+.pn-toggle-track::after{transform:translateX(18px);}",
            "#pnSettingsPanel .pn-sec-label{font-size:11px;font-weight:700;letter-spacing:0.7px;text-transform:uppercase;color:#4A6A8A;padding:2px 0 6px;margin:0;}",
            "#pnSettingsPanel .pn-style-row{display:flex;gap:10px;margin:0;}",
            "#pnSettingsPanel .pn-style-card{flex:1;display:flex;align-items:center;gap:12px;background:#1A2B42;border:1.5px solid #253650;border-radius:12px;padding:14px 16px;cursor:pointer;transition:border-color 0.2s,background 0.15s;margin:0;}",
            "#pnSettingsPanel .pn-style-card:hover{border-color:#3D5A7A;}",
            "#pnSettingsPanel .pn-style-card.pn-selected{border-color:#F6B640;background:rgba(246,182,64,0.07);}",
            "#pnSettingsPanel .pn-style-icon{width:28px;height:44px;background:#0F1C2E;border:1px solid #2A3E58;border-radius:5px;flex-shrink:0;position:relative;overflow:hidden;}",
            "#pnSettingsPanel .pn-sidebar-icon::after{content:'';position:absolute;right:4px;top:8px;bottom:8px;width:4px;background:#F6B640;border-radius:2px;}",
            "#pnSettingsPanel .pn-edge-icon::after{content:'';position:absolute;right:0px;top:8px;bottom:8px;width:4px;background:#F6B640;border-radius:2px 0 0 2px;opacity:0.45;}",
            "#pnSettingsPanel .pn-edge-icon::before{content:'';position:absolute;right:4px;top:12px;bottom:12px;width:3px;background:#F6B640;border-radius:2px;opacity:0.9;}",
            "#pnSettingsPanel .pn-style-name{font-size:13px;font-weight:600;color:#DDE5F0;margin-bottom:3px;}",
            "#pnSettingsPanel .pn-style-desc{font-size:11px;color:#4A6A8A;line-height:1.4;margin:0;}",
            "#pnSettingsPanel .pn-select{appearance:none;-webkit-appearance:none;background:#0F1C2E url(\"data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='6'%3E%3Cpath fill='%2378909C' d='M5 6L0 0h10z'/%3E%3C/svg%3E\") no-repeat right 12px center;padding:8px 32px 8px 12px;border:1px solid #2A3E58;border-radius:9px;color:#B8C9DE;font-size:13px;font-family:inherit;min-width:150px;cursor:pointer;outline:none;transition:border-color 0.2s;}",
            "#pnSettingsPanel .pn-select:focus{border-color:#F6B640;}",
            "#pnSettingsPanel .pn-select option{background:#0F1C2E;}",
            "#pnSettingsPanel .pn-sites-box{background:#1A2B42;border:1px solid #253650;border-radius:12px;overflow:hidden;margin:0;}",
            "#pnSettingsPanel .pn-site-row{display:flex;align-items:center;justify-content:space-between;padding:12px 16px;border-bottom:1px solid rgba(36,53,80,0.7);font-size:13px;color:#B8C9DE;margin:0;}",
            "#pnSettingsPanel .pn-site-row:last-child{border-bottom:none;}",
            "#pnSettingsPanel .pn-site-remove{font-size:18px;color:#4A6A8A;cursor:pointer;line-height:1;transition:color 0.15s;padding:0 4px;}",
            "#pnSettingsPanel .pn-site-remove:hover{color:#E8EDF5;}",
            "#pnSettingsPanel .pn-empty{padding:14px 16px;font-size:13px;color:#3D5A7A;margin:0;}",
            "#pnSettingsPanel .pn-btn{width:100%;background:rgba(246,182,64,0.07);border:1px solid rgba(246,182,64,0.20);color:#F6B640;font-size:13px;font-weight:600;font-family:inherit;border-radius:10px;padding:12px 16px;cursor:pointer;transition:background 0.2s;text-align:left;display:flex;align-items:center;gap:8px;margin:0;}",
            "#pnSettingsPanel .pn-btn:hover{background:rgba(246,182,64,0.13);}",
            "#pnSettingsPanel .pn-nudge{display:flex;align-items:flex-start;gap:12px;background:rgba(246,182,64,0.05);border:1px solid rgba(246,182,64,0.14);border-radius:12px;padding:14px 16px;font-size:13px;color:#8AAAC8;line-height:1.55;margin:0;}",
            "#pnSettingsPanel .pn-nudge span{flex:1;}",
            "#pnSettingsPanel .pn-nudge-close{background:none;border:none;color:#F6B640;font-size:13px;font-weight:600;font-family:inherit;cursor:pointer;flex-shrink:0;padding:0;opacity:0.85;transition:opacity 0.15s;}",
            "#pnSettingsPanel .pn-nudge-close:hover{opacity:1;}",
            "#pnSettingsPanel .pn-icon-list{background:#1A2B42;border:1px solid #253650;border-radius:12px;overflow:hidden;margin:0;}",
            "#pnSettingsPanel .pn-icon-item{display:flex;align-items:center;gap:10px;padding:12px 16px;border-bottom:1px solid rgba(36,53,80,0.7);margin:0;cursor:default;transition:background 0.12s;}",
            "#pnSettingsPanel .pn-icon-item:last-child{border-bottom:none;}",
            "#pnSettingsPanel .pn-icon-item.pn-drag-over{background:rgba(246,182,64,0.08);border-top:2px solid rgba(246,182,64,0.5);}",
            "#pnSettingsPanel .pn-drag-handle{width:14px;flex-shrink:0;cursor:grab;opacity:0.3;transition:opacity 0.15s;display:flex;flex-direction:column;gap:3px;padding:2px 0;}",
            "#pnSettingsPanel .pn-drag-handle:active{cursor:grabbing;}",
            "#pnSettingsPanel .pn-icon-item:hover .pn-drag-handle{opacity:0.7;}",
            "#pnSettingsPanel .pn-drag-handle span{display:block;width:14px;height:2px;background:#7A9ABE;border-radius:1px;}",
            "#pnSettingsPanel .pn-icon-label{font-size:13px;font-weight:500;color:#B8C9DE;flex:1;}"
        ].join("");
        document.head.appendChild(s);
    }

    var ICON_LIST = [
        { key: "addScreenshot",      title: "Capture Selected Portion" },
        { key: "oneClickScreenshot", title: "Capture Entire Screen" },
        { key: "webSelect",          title: "Hover & Grab Web Text" },
        { key: "addWebpageLink",     title: "Bookmark This Page" },
        { key: "createNote",         title: "Quick Note" },
        { key: "askAi",              title: "Ask Noto AI" }
    ];

    chrome.storage.local.get(["mainCheck","ghostOpacity","icon_style","sidebar_icon_disabled_site","contextMenuNudgeSeen","enabled","sorting"], function(res) {
        var isEnabled = res.mainCheck === "enabled";
        var opacity   = (res.ghostOpacity != null) ? res.ghostOpacity.toFixed(2) : "0.10";
        var iconStyle = res.icon_style || "edge";
        var sites     = res.sidebar_icon_disabled_site || [];
        var nudgeSeen = res.contextMenuNudgeSeen;
        var enabledKeys = res.enabled && res.enabled.length ? res.enabled : ["addScreenshot","addWebpageLink","createNote","askAi"];

        // Respect saved sort order
        var orderedIcons = ICON_LIST.slice();
        if (res.sorting && res.sorting.length) {
            orderedIcons.sort(function(a, b) {
                var ai = res.sorting.indexOf(a.key), bi = res.sorting.indexOf(b.key);
                if (ai === -1) ai = 999; if (bi === -1) bi = 999;
                return ai - bi;
            });
        }

        function sitesHtml() {
            if (!sites.length) return '<div class="pn-empty">No sites hidden yet.</div>';
            return sites.map(function(s) {
                return '<div class="pn-site-row"><span>' + s + '</span><span class="pn-site-remove" data-site="' + s + '">×</span></div>';
            }).join("");
        }

        function iconListHtml() {
            return orderedIcons.map(function(icon) {
                var on = enabledKeys.indexOf(icon.key) !== -1;
                return '<div class="pn-icon-item" draggable="true" data-key="' + icon.key + '">' +
                    '<div class="pn-drag-handle"><span></span><span></span><span></span></div>' +
                    '<span class="pn-icon-label">' + icon.title + '</span>' +
                    '<label class="pn-toggle"><input type="checkbox" class="pn-icon-toggle" data-key="' + icon.key + '"' + (on ? " checked" : "") + '><span class="pn-toggle-track"></span></label>' +
                '</div>';
            }).join("");
        }

        var html =
            '<div class="pn-sh">' +
                '<span>Side Menu Settings</span>' +
                '<div class="pn-sh-close" id="pnSettingsClose">×</div>' +
            '</div>' +
            '<div class="pn-body">' +
                (nudgeSeen ? "" :
                    '<div class="pn-nudge" id="pnNudge">' +
                        '<span>Tip: Right-click anywhere to access Pronoto from the context menu.</span>' +
                        '<button class="pn-nudge-close" id="pnNudgeClose">Got it</button>' +
                    '</div>') +
                '<div class="pn-row">' +
                    '<span class="pn-row-label">Show Side Menu</span>' +
                    '<label class="pn-toggle"><input type="checkbox" id="pnMainToggle"' + (isEnabled ? " checked" : "") + '><span class="pn-toggle-track"></span></label>' +
                '</div>' +
                '<div id="pnSettingsBody"' + (isEnabled ? "" : ' style="display:none"') + '>' +
                    '<div class="pn-sec-label">Icon Style</div>' +
                    '<div class="pn-style-row">' +
                        '<div class="pn-style-card' + (iconStyle==="sidebar" ? " pn-selected" : "") + '" data-style="sidebar">' +
                            '<div class="pn-style-icon pn-sidebar-icon"></div>' +
                            '<div><div class="pn-style-name">Always Visible</div><div class="pn-style-desc">Strip stays on screen edge</div></div>' +
                        '</div>' +
                        '<div class="pn-style-card' + (iconStyle==="edge" ? " pn-selected" : "") + '" data-style="edge">' +
                            '<div class="pn-style-icon pn-edge-icon"></div>' +
                            '<div><div class="pn-style-name">Edge Only</div><div class="pn-style-desc">Slides in when near edge</div></div>' +
                        '</div>' +
                    '</div>' +
                    '<div class="pn-row">' +
                        '<span class="pn-row-label">Icon Opacity</span>' +
                        '<select id="pnOpacitySelect" class="pn-select">' +
                            '<option value="0.00">Hidden</option>' +
                            '<option value="0.10">Very Low</option>' +
                            '<option value="0.20">Low</option>' +
                            '<option value="0.40">Medium</option>' +
                            '<option value="0.60">High</option>' +
                            '<option value="0.80">Always Visible</option>' +
                        '</select>' +
                    '</div>' +
                    '<div class="pn-sec-label">Actions</div>' +
                    '<div class="pn-icon-list">' + iconListHtml() + '</div>' +
                    '<div class="pn-sec-label">Hidden on Sites</div>' +
                    '<div class="pn-sites-box" id="pnSitesList">' + sitesHtml() + '</div>' +
                    '<button class="pn-btn" id="pnHideSiteBtn">+ Hide on Current Site</button>' +
                '</div>' +
            '</div>';

        var overlay = document.createElement("div");
        overlay.id = "pnSettingsOverlay";
        var panel = document.createElement("div");
        panel.id = "pnSettingsPanel";
        panel.innerHTML = html;
        overlay.appendChild(panel);
        document.body.appendChild(overlay);

        // Lock background scroll
        var prevOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";

        // Set opacity dropdown
        var sel = document.getElementById("pnOpacitySelect");
        if (sel) sel.value = opacity;

        // Close
        function closePanel() {
            overlay.remove();
            document.body.style.overflow = prevOverflow;
        }
        document.getElementById("pnSettingsClose").addEventListener("click", closePanel);
        overlay.addEventListener("click", function(e) { if (e.target === overlay) closePanel(); });

        // Prevent scroll from bubbling out of panel to background page
        panel.addEventListener("wheel", function(e) { e.stopPropagation(); }, { passive: true });

        // Nudge dismiss
        var nudgeClose = document.getElementById("pnNudgeClose");
        if (nudgeClose) nudgeClose.addEventListener("click", function() {
            document.getElementById("pnNudge").remove();
            chrome.storage.local.set({ contextMenuNudgeSeen: true });
        });

        // Main toggle
        document.getElementById("pnMainToggle").addEventListener("change", function() {
            var on = this.checked;
            chrome.storage.local.set({ mainCheck: on ? "enabled" : "disabled" });
            document.getElementById("pnSettingsBody").style.display = on ? "" : "none";
            updateEnabledSettings();
        });

        // Icon style
        panel.querySelectorAll(".pn-style-card").forEach(function(card) {
            card.addEventListener("click", function() {
                panel.querySelectorAll(".pn-style-card").forEach(function(c) { c.classList.remove("pn-selected"); });
                card.classList.add("pn-selected");
                var newStyle = card.dataset.style;
                chrome.storage.local.set({ icon_style: newStyle }, function() {
                    window._pnBubbleMode = false;
                    window._pnEdgeMode = false;
                    $("#pnBubbleContainer").remove();
                    $("#pageFusionFloatingBox").remove();
                    closePanel();
                    showCollapseIcon();
                });
            });
        });

        // Opacity
        document.getElementById("pnOpacitySelect").addEventListener("change", function() {
            var val = parseFloat(this.value);
            chrome.storage.local.set({ ghostOpacity: val });
            GHOST_OPACITY = val;
            if (!window._pnBubbleMode) $icon().css("opacity", val);
            else $("#pnBubbleBtn").css("opacity", val);
        });

        // Per-icon toggles
        panel.addEventListener("change", function(e) {
            if (!e.target.classList.contains("pn-icon-toggle")) return;
            var key = e.target.dataset.key;
            if (e.target.checked) {
                if (enabledKeys.indexOf(key) === -1) enabledKeys.push(key);
            } else {
                enabledKeys = enabledKeys.filter(function(k) { return k !== key; });
            }
            chrome.storage.local.set({ enabled: enabledKeys }, function() {
                updateEnabledSettings();
            });
        });

        // Remove site
        panel.addEventListener("click", function(e) {
            var btn = e.target.closest(".pn-site-remove");
            if (!btn) return;
            var site = btn.dataset.site;
            sites = sites.filter(function(s) { return s !== site; });
            chrome.storage.local.set({ sidebar_icon_disabled_site: sites });
            document.getElementById("pnSitesList").innerHTML = sitesHtml();
        });

        // Hide current site
        document.getElementById("pnHideSiteBtn").addEventListener("click", function() {
            var hostname = location.hostname;
            if (!hostname || sites.indexOf(hostname) !== -1) return;
            sites.push(hostname);
            chrome.storage.local.set({ sidebar_icon_disabled_site: sites });
            document.getElementById("pnSitesList").innerHTML = sitesHtml();
            $("#pageFusionFloatingBox").hide();
            $("#pnBubbleContainer").hide();
        });

        // Drag-and-drop reordering of icon rows
        var dragSrcKey = null;
        var iconList = panel.querySelector(".pn-icon-list");
        iconList.addEventListener("dragstart", function(e) {
            var item = e.target.closest(".pn-icon-item");
            if (!item) return;
            dragSrcKey = item.dataset.key;
            e.dataTransfer.effectAllowed = "move";
            setTimeout(function() { item.style.opacity = "0.4"; }, 0);
        });
        iconList.addEventListener("dragend", function(e) {
            var item = e.target.closest(".pn-icon-item");
            if (item) item.style.opacity = "";
            iconList.querySelectorAll(".pn-icon-item").forEach(function(el) { el.classList.remove("pn-drag-over"); });
        });
        iconList.addEventListener("dragover", function(e) {
            e.preventDefault();
            e.dataTransfer.dropEffect = "move";
            var item = e.target.closest(".pn-icon-item");
            iconList.querySelectorAll(".pn-icon-item").forEach(function(el) { el.classList.remove("pn-drag-over"); });
            if (item && item.dataset.key !== dragSrcKey) item.classList.add("pn-drag-over");
        });
        iconList.addEventListener("drop", function(e) {
            e.preventDefault();
            var targetItem = e.target.closest(".pn-icon-item");
            if (!targetItem || !dragSrcKey || targetItem.dataset.key === dragSrcKey) return;
            // Reorder orderedIcons array
            var fromIdx = orderedIcons.findIndex(function(i) { return i.key === dragSrcKey; });
            var toIdx   = orderedIcons.findIndex(function(i) { return i.key === targetItem.dataset.key; });
            var moved = orderedIcons.splice(fromIdx, 1)[0];
            orderedIcons.splice(toIdx, 0, moved);
            // Re-render list
            iconList.innerHTML = iconListHtml();
            // Save new order
            var newSorting = orderedIcons.map(function(i) { return i.key; });
            chrome.storage.local.set({ sorting: newSorting }, function() {
                updateEnabledSettings();
            });
        });
    });
}

window.addEventListener('message', function (e) {
    // (settings iframe removed — settings panel is now native DOM)

    if (e.data == "close_pagefusion_popup") {
        $("#pageFusionPanelContainer").remove();
    }
    else if (e.data == "close_pagefusion_prompter_popup") {
        $("#pageFusionPrompterContainer").remove();
        $("#pageFusionFloatingBoxShowSidepanel").click();
        chrome.runtime.sendMessage({ message: "remove_selected_tele_script" }, function (response) {

        })
    }

  else         
  if (e.data.type === "close_pagefusion_ai_popup") {
      $(".pageFusionPopoutContainer").filter(function() {
          return $(this).find("#pageFusionPopoutFrame").length > 0;
      }).remove();
  }

    else if (e.data == "fullscreen_pagefusion_prompter_popup") {

        $("#pageFusionPrompterPanel").css({
            "border-radius": "0px"
        });

        $("#pageFusionPrompterContainer").css("width", "100%");
        $("#pageFusionPrompterContainer").css("height", "100%");
        $("#pageFusionPrompterContainer").css("margin-left", "0px");
        $("#pageFusionPrompterContainer").css("left", "0%");
        $("#pageFusionPrompterContainer").css("top", "0px");
    }
    else if (e.data == "fullscreen_pagefusion_prompter_popup_exit") {

        $("#pageFusionPrompterPanel").css({
            "border-radius": "12px"
        });

        $("#pageFusionPrompterContainer").css("width", "680px");
        $("#pageFusionPrompterContainer").css("height", "480px");
        $("#pageFusionPrompterContainer").css("margin-left", "-350px");
        $("#pageFusionPrompterContainer").css("left", "50%");
        $("#pageFusionPrompterContainer").css("top", "10px");
        $("#pageFusionPrompterContainer").css("border-radius", "12px");
    }
    else if (e.data == "collapsepageFusionPanel") {
        showCollapseIcon();
    }
    else if (e.data == "collapsepageFusionPanel_silent") {
        window._pnPrompterCollapse = true;
        showCollapseIcon();
    }
    else if (e.data == "paste_selected_text") {
        $("#pageFusionSelectonIcon").click();
    }
    else if (e.data == "smart_selection_setting" || e.data == "show_sidebar_icon_setting" || e.data == "show_webCaptureHighlight_icon_setting"  ) {
        chrome.runtime.sendMessage({ message: "get_setting" }, function (response) {
            setting = response.setting;
        })
    }
    else if (e.data == "pagefusion_prompter_started") {
        window._pnPrompterCollapse = true;
        showCollapseIcon();
    }
	else if (e.data == "popout_prompter") {

		if ($("#pageFusionFloatingBox").length==0)
		   {
		       window._pnPrompterCollapse = true;
			     showCollapseIcon();
		   }
		    $("#pageFusionPrompterContainer").remove();
    }
    else if (e.data == "add_web_capture") {
        enable_web_capture = true;
		web_capture_notification = true;
		var notifyIcon = chrome.runtime.getURL("images/notify.svg");
        $("body").append("<div class='pageFusionNotification' style='position: fixed;bottom: 20px;background: #000000;border-radius: 8px;width: fit-content;left: 0;right: 0;margin-left: auto;margin-right: auto;padding: 10px;text-align: center;z-index:99999999999999999999999;color:#fff;font-size: 16px;'>Hover & Click to grab a text snippet or select manually. Press Esc to cancel.</div>")
        autoCloseOpenContainer();
    }
	else if (e.data == "remove_web_capture") {
        enable_web_capture = false;
		web_capture_notification = false;
		web_capture_note = false;
		$(".pageFusionNotification").remove();
        $('.jcrop-holder').hide();
        capture_screen_shot = false;
    }
	 else if (e.data == "add_web_capture_note") {
	    window._pnCaptureSource = 'panel';
	    autoCloseOpenContainer();
        enable_web_capture = true;
		web_capture_notification = true;
		web_capture_note = true;
		var notifyIcon = chrome.runtime.getURL("images/notify.svg");
        $("body").append("<div class='pageFusionNotification' style='position: fixed;bottom: 20px;background: #000000;border-radius: 8px;width: fit-content;left: 0;right: 0;margin-left: auto;margin-right: auto;padding: 10px;text-align: center;z-index:99999999999999999999999;color:#fff;font-size: 16px;'>Hover & Click to grab a text snippet or select manually. Press Esc to cancel.</div>")
				
    }
	
	else if (e.data == "showPanelContainer") {
        // Re-show the panel after web capture without toggling (only shows, never hides)
        if ($("#pageFusionPanelContainer").length > 0 && !$("#pageFusionPanelContainer").is(":visible")) {
            chrome.runtime.sendMessage({ message: "get_setting" }, function (response) {
                setting = response.setting;
                var dir = (setting.docking_style === 'left') ? 'left' : 'right';
                $("#pageFusionPanelContainer").show("slide", { direction: dir }, "fast");
            });
        }
    }
	else if (e.data == "add_web_link") {
        window._pnCaptureSource = 'panel';
        add_web_Link();
        // showActivityNotification("Bookmark Added!");
        
    }
	//  else if (e.data == "add_screenshot_capture") {
	// 	initiateCapture();
	// 	autoCloseOpenContainer()
	//  }
    else if (e.data == "add_screenshot_capture") {
		window._pnCaptureSource = 'panel';
		autoCloseOpenContainer();
		
		 chrome.runtime.sendMessage({
          message: 'start_capture' }, (res) => { })
		  setTimeout(function () {
			  capture_screen_shot = true;
		//   var notifyIcon = chrome.runtime.getURL("images/notify.svg");
        // $("body").append("<div class='pageFusionNotification' style='position: fixed;bottom: 20px;background: #000000;border-radius: 8px;width: fit-content;left: 0;right: 0;margin-left: auto;margin-right: auto;padding: 10px;text-align: center;z-index:99999999999999999999999;color:#fff;font-size: 16px;'>Capture Selected Portion or Press <u>Enter</u> to Capture Entire Screen. Esc to cancel.</div>");
    },500);
	 }
	  else if (e.data == "viewpot_screenshot_capture") {
		  
		  if(capture_screen_shot==true)
		  {
			  capture_screen_shot = false;
			   chrome.runtime.sendMessage({
          message: 'viewport_capture' }, (res) => { })
		  }
	  }
	else if (e.data == "autoCloseOpenContainer") {
        autoCloseOpenContainer()
    }
	else if (e.data == "fullscreenpageFusionPopup") {
       $("#pageFusionPanelContainer").css("width","100%");
	    $("#pageFusionPanelContainer iframe").css("border-radius","0px");
    }
	else if (e.data == "fullscreenClosepageFusionPopup") {
    //    $("#pageFusionPanelContainer").css("width","445px");
    //    $("#pageFusionPanelContainer").css("width", $("#pageFusionPanelContainer").width());
    //    $("#pageFusionPanelContainer").css("width", $("#pageFusionPanelContainer").width() + "px");
    chrome.storage.local.get('panelWidth', function (result) {
        var currentWidth = result.panelWidth || 515;
        $("#pageFusionPanelContainer").css("width", currentWidth + "px");
        $("#pageFusionPanelContainer iframe").css("border-radius", "8px 0px 0px 8px");
    });


    }
    else {
        if (typeof e.data === 'string' && (e.data.indexOf("closepageFusionPopout_") > -1 || e.data.indexOf("closepageFusionPopoutRm_") > -1)) {
            var data = e.data.split('_');
            if ($("#pageFusionPopoutContainer" + data[1] + "").length > 0) {
                $("#pageFusionPopoutContainer" + data[1] + "").remove();
                        $("#pageFusionDisableBoxBackdrop1").remove();

                if (e.data.indexOf("closepageFusionPopoutRm_") > -1) {
                    $("#pageFusionPopoutContainer" + data[1] + "").remove();
                    $("#pageFusionDisableBoxBackdrop1").remove();
                    // $("#pageFusionFloatingBoxShowSidepanel").click();
                    autoCloseOpenContainer();
                }
            } else {
                $("#pageFusionPopoutContainer99999").remove();
            }

            chrome.storage.local.set({ aiPopupTriggered: false }, function() {
            });
             $("#pageFusionFloatingIcon").show();
        }
        
        
        else if (typeof e.data === 'string' && e.data?.indexOf("updatepageFusionPopout_") > -1) {
            var data = e.data.split('_');

            $("#pageFusionPopoutContainer" + data[1] + "").attr("data-id", data[2]);
            $("#pageFusionPopoutContainer" + data[1] + "").attr("id", "pageFusionPopoutContainer" + data[2]);
			resizePopout(data[2],"e");
             savePositionSizeChanges(data[2],'n');
        }
        else if (typeof e.data === 'string' && e.data?.indexOf("pagefusionSidebarPopoutIcon_") > -1) {

            var data = e.data.split('_');
            if ($("#pageFusionPopoutContainer" + data[1] + "").length > 0) {
                $("#pageFusionPopoutContainer" + data[1] + "").remove();
            }
            else {
                $("#pageFusionPopoutContainer99999").remove();
            }

            var req = {};
            req.type = 2;
		   if(data[1]>5000)
		   {
			   req.add = true;
		   }
		   else
		   {
            req.edit = true;
            req.edit_id = data[1];
		   }
            showPagefusionPopup(req);
        }
		else if (typeof e.data === 'string' && e.data?.indexOf("openPinedNoteAfterDone_") > -1) {
			
			 var data = e.data.split('_');
             showCollapseIcon();
			  showPopoutScript(data[1],"a");
		}

        else if (typeof e.data === 'string' && e.data?.indexOf("openReadingModeAfterDone_") > -1) {
			
            var data = e.data.split('_');
             showPopoutScript(data[1],"rm");
             showCollapseIcon();
       }
		
		else if (typeof e.data === 'string' && e.data?.indexOf("openEditModepopout_") > -1) {
			
			 var data = e.data.split('_');
			  showPopoutScript(data[1],"e");
		}
		else  if (typeof e.data === 'string' && e.data?.indexOf("collapsepageFusionPopout_") > -1) {
            var data = e.data.split('_');
			 
            if ($("#pageFusionPopoutContainer" + data[1] + "").length > 0) {
				 $("#pageFusionPopoutContainer" + data[1] + "").css("transition","height 0.2s");
                $("#pageFusionPopoutContainer" + data[1] + "").css("height","45px");
            }
            else {
				$("#pageFusionPopoutContainer99999").css("transition","height 0.2s");
                $("#pageFusionPopoutContainer99999").css("height","45px");
            }
        }
		else  if (typeof e.data === 'string' && e.data?.indexOf("expandpageFusionPopout_") > -1) {
            var data = e.data.split('_');
			
			var screenWidth = window.innerWidth;
            var screenHeight = window.innerHeight;
            // var width = Math.max(Math.floor(screenWidth * 0.260), 445);
            // var height = Math.floor(screenHeight * 0.500);
            var width = 500;
            var height = 370;

			// if (setting.floating_note_width != undefined && setting.floating_note_width!="") {
			// 	width = setting.floating_note_width;
			// 	height = setting.floating_note_height;
			// }

            if ($("#pageFusionPopoutContainer" + data[1] + "").length > 0) {
				 $("#pageFusionPopoutContainer" + data[1] + "").css("transition","height 0.2s");
                $("#pageFusionPopoutContainer" + data[1] + "").css("height",height);
				// setTimeout(function () {
					$("#pageFusionPopoutContainer" + data[1] + "").css("transition","none");
				// }, 10);
				 
            }
            else {
				$("#pageFusionPopoutContainer99999").css("transition","height 0.2s");
                $("#pageFusionPopoutContainer99999").css("height",height);
				//  setTimeout(function () {
					$("#pageFusionPopoutContainer99999").css("transition","none");
				// }, 10);
            }
        }
		else  if (typeof e.data === 'string' && e.data?.indexOf("collapsepageFusionPopoutCompact_") > -1) {
            var data = e.data.split('_');
			 
            if ($("#pageFusionPopoutContainer" + data[1] + "").length > 0) {
				 $("#pageFusionPopoutContainer" + data[1] + "").css("transition","height 0.2s");
                $("#pageFusionPopoutContainer" + data[1] + "").css("height","35px");
            }
            else {
				$("#pageFusionPopoutContainer99999").css("transition","height 0.2s");
                $("#pageFusionPopoutContainer99999").css("height","35px");
            }
        }
		else  if (typeof e.data === 'string' && e.data?.indexOf("expandpageFusionPopoutCompact_") > -1) {
            var data = e.data.split('_');
			
		chrome.runtime.sendMessage({ message: "get_scripts_data" }, function (response) {

				var latest_scripts_data = response.scripts_data;
				var width = 240;
               var height = 190;

				if (latest_scripts_data[data[1]]['width_compact'] != undefined && latest_scripts_data[data[1]]['width_compact']!="") {
					width = latest_scripts_data[data[1]]['width_compact'];
					height = latest_scripts_data[data[1]]['height_compact'];
				}

				if ($("#pageFusionPopoutContainer" + data[1] + "").length > 0) {
					 $("#pageFusionPopoutContainer" + data[1] + "").css("transition","height 0.2s");
					$("#pageFusionPopoutContainer" + data[1] + "").css("height",height);
					// setTimeout(function () {
						$("#pageFusionPopoutContainer" + data[1] + "").css("transition","none");
					// }, 10);
					 
				}
				else {
					$("#pageFusionPopoutContainer99999").css("transition","height 0.2s");
					$("#pageFusionPopoutContainer99999").css("height",height);
					//  setTimeout(function () {
						$("#pageFusionPopoutContainer99999").css("transition","none");
					// }, 10);
				}
			})
        }
		else  if (typeof e.data === 'string' && e.data?.indexOf("fullscreenpageFusionPopout_") > -1) {
            var data = e.data.split('_');
            if ($("#pageFusionPopoutContainer" + data[1] + "").length > 0) {
                $("#pageFusionPopoutContainer" + data[1] + "").css("height","100%");
				$("#pageFusionPopoutContainer" + data[1] + "").css("width","100%");
				$("#pageFusionPopoutContainer" + data[1] + "").css("top","0");
				$("#pageFusionPopoutContainer" + data[1] + "").css("left","0");
				 $("#pageFusionPopoutContainer" + data[1] + "").find("iframe").css("border-radius","0px");
            }
            else {
				 $("#pageFusionPopoutContainer99999").css("height","100%");
				$("#pageFusionPopoutContainer99999").css("width","100%");
				$("#pageFusionPopoutContainer99999").css("top","0");
				$("#pageFusionPopoutContainer99999").css("left","0");
				 	$("#pageFusionPopoutContainer99999").find("iframe").css("border-radius","0px");
            }
			$(".pageFusionPopoutDrag").hide();
        }
		else  if (typeof e.data === 'string' && e.data?.indexOf("fullscreenClosepageFusionPopout_") > -1) {
            var data = e.data.split('_');
			
			var screenWidth = window.innerWidth;
            var screenHeight = window.innerHeight;
			// var width =  Math.floor(screenWidth * 0.045);
            // var height = Math.floor(screenHeight * 0.500);
			
            // var width = 575;
            // var height = 370;

        //     var screenWidth = window.innerWidth;
        //     var screenHeight = window.innerHeight;
		// 	var width = Math.floor(screenWidth * 0.400);
        //    var height = Math.floor(screenHeight * 0.500);
            var width = 500;
            var height = 445;

			// if (setting.floating_note_width != undefined && setting.floating_note_width!="") {
			// 	width = setting.floating_note_width;
			// 	height = setting.floating_note_height;
			// }

			
            var top = "20%";

            var left = "40%";
			
			    chrome.runtime.sendMessage({ message: "get_scripts_data" }, function (response) {

              var script_data = response.scripts_data;

			if (script_data != [] && script_data[data[1]] != undefined && script_data[data[1]]['top'] != undefined) {
				top = script_data[data[1]]['top'];
				left = script_data[data[1]]['left'];

			}

       

			// if (setting.floating_note_width != undefined && setting.floating_note_width!="") {
			// 	width = setting.floating_note_width;
			// 	height = setting.floating_note_height;
			// }

            if ($("#pageFusionPopoutContainer" + data[1] + "").length > 0) {
                $("#pageFusionPopoutContainer" + data[1] + "").css("height",height);
				 $("#pageFusionPopoutContainer" + data[1] + "").css("width",width);
				  $("#pageFusionPopoutContainer" + data[1] + "").css("top",top);
				   $("#pageFusionPopoutContainer" + data[1] + "").css("left",left);
				    $("#pageFusionPopoutContainer" + data[1] + "").find("iframe").css("border-radius","8px");
            }
            else {
                $("#pageFusionPopoutContainer99999").css("height",height);
				  $("#pageFusionPopoutContainer99999").css("width",height);
				    $("#pageFusionPopoutContainer99999").css("top",top);
					  $("#pageFusionPopoutContainer99999").css("left",left);
					   $("#pageFusionPopoutContainer99999").find("iframe").css("border-radius","8px");
            }
			
				})
				
				$(".pageFusionPopoutDrag").show();
        }

    }
});

var page_title = document.title;
chrome.storage.local.set({ "page_title_full": page_title });
var host_name = getHostName(document.URL);

chrome.runtime.sendMessage({ message: "get_setting" }, function (response) {
    setting = response.setting;
    
    if (setting.sidebar_icon == true && setting.sidebar_icon_disabled_site.indexOf(host_name)==-1) {
        showCollapseIcon();
    }
})

chrome.runtime.sendMessage({ message: "get_scripts_data" }, function (response) {

    var script_data = response.scripts_data;

    if (script_data != null && script_data != undefined && script_data.length > 0) {
    
        script_data.forEach(function (item, i) {

            if (item.type == 2 && (item.pin == 1 || item.pin == 2)) {

                if (item.pin == 2) {
                    showPopoutScript(i,"p");

                }
                else {

                    if (item.pin_site == location.href) {
                        showPopoutScript(i,"p");

                    }
                }
            }
        })
    }

})
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.message === 'open_pronoto_panel') {
        $("#pageFusionFloatingBoxShowSidepanel").trigger("click");
    }
});

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.message === 'viewport_capture') {
        window._pnCaptureSource = 'panel';
        autoCloseOpenContainer();
        // Execute your desired code
        setTimeout(() => {

            let capture_screen_shot = true;
            handleScreenshot('viewport_capture', false);
        }, 500);
    }
});





chrome.runtime.onMessage.addListener(
    function (request, sender, sendResponse) {
        if (request.message === "show_prompter") {

            showPrompter(request.text, request.demo === true)

        }
		
        if (request.message === "smart_select_ai") {
             window._pnCaptureSource = 'panel';
             enable_web_capture = true;
		     web_capture_notification = true;
		      var notifyIcon = chrome.runtime.getURL("images/notify.svg");
              $("body").append("<div class='pageFusionNotification' style='position: fixed;bottom: 20px;background: #000000;border-radius: 8px;width: fit-content;left: 0;right: 0;margin-left: auto;margin-right: auto;padding: 10px;text-align: center;z-index:99999999999999999999999;color:#fff;font-size: 16px;'>Hover & Click to grab a text snippet or select manually. Press Esc to cancel.</div>")
              autoCloseOpenContainer();
             smart_select_ai = true;
        }

        if (request.message === "remove_select_ai") {

            enable_web_capture = false;
            web_capture_notification = false;
            web_capture_note = false;
            $(".pageFusionNotification").remove();
            smart_select_ai = false;
      }


        if (request.message == "ext_click") {

            showPagefusionPopup(request);


        }
        

        if (request.message == "open_extenion_popup_from_prompter") {

            $("#pageFusionPanelContainer").remove();

            showPagefusionPopup(request);
            $("#pageFusionPanelContainer").hide();
            setTimeout(function () {
                $("#pageFusionPanelContainer").show();

            }, 500);

        }

        if (request.message == "popout_script") {
            showPopoutScript(request.text,"n");

        }
        
	
    	if (request.message == "popout_script_expand") {
            showPopoutScript(request.text,"e");

        }
		
		if (request.message == "popout_script_context") {
            showPopoutScript(request.text,"c");

        }
        

    //     if(request.message == "send-page-data"){
    //         return sendResponse(document.body.innerText);
    // }
    if(request.message == "send-page-data"){
        return sendResponse(document.body.innerText.substring(0, 5000));
    }

    // sidemenu
    if(request.message == "settings-updated"){
        updateEnabledSettings();
    }

    if(request.message == "refresh-side-icon"){
        chrome.runtime.sendMessage({ message: "get_setting" }, function(response) {
            if (!response) return;
            setting = response.setting;
            var onThisSite = setting.sidebar_icon_disabled_site && setting.sidebar_icon_disabled_site.indexOf(host_name) !== -1;
            if (setting.sidebar_icon == true && !onThisSite) {
                if (window._pnBubbleMode) {
                    $("#pnBubbleContainer").show();
                } else {
                    if ($("#pageFusionFloatingBox").length === 0) showCollapseIcon();
                    else $("#pageFusionFloatingBox").show();
                }
            } else {
                $("#pageFusionFloatingBox").hide();
                $("#pnBubbleContainer").hide();
            }
        });
    }

    if(request.action == "open-side-settings-modal"){
        showSideIconSettingsModal();
    }

        sendResponse({ status: true });
    });
    
	
	function showPrompter(text, isDemo)
	{

		//$("#pageFusionPanelContainer").remove();

            // showCollapseIcon();
            $("#pageFusionPrompterContainer").remove();

            var prompterSrc = chrome.runtime.getURL("prompter.html?id=" + text + (isDemo ? "&demo=true" : ""));
            var pageFusionPrompterFrame = document.createElement("iframe");
            pageFusionPrompterFrame.setAttribute("id", "pageFusionPrompterPanel");
            pageFusionPrompterFrame.setAttribute("scrolling", "no");
            pageFusionPrompterFrame.setAttribute("src", prompterSrc);
            pageFusionPrompterFrame.setAttribute("style", "font-family: 'Helvetica Neue', Arial, sans-serif;border-radius: 12px;border: none;background: transparent; width: 100%;");


            if ($("#pageFusionPrompterContainer").length == 0) {

                $("body").append("<div  id='pageFusionPrompterContainer' style='display: flex;z-index: 99999999999999999;position:fixed;top: 10px; left: 50%; margin-left: -350px;width: 680px;height:480px;'><div  id='pageFusionPrompterDrag' style='z-index: 99999999999999999;height: 50px;position: absolute;cursor:move;left: 160px;right: 250px;margin-left: auto;margin-right: auto;'></div><div  id='pageFusionPrompterOverlay' style='z-index: 99999999999999999;width: 100%;height: 100%;position: absolute;display:none'></div></div>");

                $("body #pageFusionPrompterContainer").append(pageFusionPrompterFrame);




                $("#pageFusionPrompterContainer").draggable({
                    containment: "window",
                    handle: "#pageFusionPrompterDrag"

                });



                $("#pageFusionPrompterContainer").resizable({
                    resize: function (event, ui) {


                        if (ui.size.height < 401) {
                            $("#pageFusionPrompterContainer").css("height", 400);

                        }


                        if (ui.size.width < 551) {
                            $("#pageFusionPrompterContainer").css("width", 550);

                        }





                    },

                    start: function (event, ui) {
                        $("#pageFusionPrompterOverlay").show();
                    },

                    stop: function (event, ui) {
                        $("#pageFusionPrompterOverlay").hide();
                    }
                });

            }
	}


    

function showPagefusionPopup(request) {

    var type = request.selectedType || 2; // This line ensures type is dynamic
    var pageFusionPanelFrame = document.createElement("iframe");
    pageFusionPanelFrame.setAttribute("id", "pageFusionPanel");
    pageFusionPanelFrame.setAttribute("allow", "clipboard-read; clipboard-write; web-share");
    pageFusionPanelFrame.setAttribute("src", chrome.runtime.getURL("popup.html?type=" + type + "&add=" + request.add + "&edit=" + request.edit + "&edit_id=" + request.edit_id + "&url=" + location.href + "&selected_text=" + request.selected_text + "&page_title=" + page_title+ "&add_web_Link=" + request.add_web_Link+ "&add_web_capture=" + request.add_web_capture + "&add_image=" + (request.add_image || '')));
    if (setting.docking_style=="right"){
    pageFusionPanelFrame.setAttribute("style", "border-radius:8px 0px 0px 8px; font-family: 'Helvetica Neue', Arial, sans-serif;border: none;background: transparent; width: 100%;");
    }
    else{
        pageFusionPanelFrame.setAttribute("style", "border-radius:0px 8px 8px 0px; font-family: 'Helvetica Neue', Arial, sans-serif;border: none;background: transparent; width: 100%;");

    }

    if ($("#pageFusionPanel").length == 0) {
                // $("body").append("<div  id='pageFusionPanelContainer' style='display: flex;z-index: 99999999999999999;position:fixed;top:0px;width: 445px;height:100%;'><div  id='pageFusionPanelOverlay' style='z-index: 99999999999999999;width: 100%;height: 100%;position: absolute;display:none'></div><div  id='pageFusionPaneleExpandHandle' style='z-index: 99999999999999999;width: 10px;height: 100%;left:0;position: absolute;'></div></div>");

        if (setting.docking_style == "left") {
            $("body").append("<div  id='pageFusionPanelContainer' style='display: flex;z-index: 99999999999999999;position:fixed;top:0px;left:0px;width: 500px;height:100%;'><div  id='pageFusionPanelOverlay' style='z-index: 99999999999999999;width: 100%;height: 100%;position: absolute;display:none'></div><div  id='pageFusionPaneleExpandHandle' style='z-index: 99999999999999999;width: 10px;height: 100%;left:0;position: absolute;'></div></div>");

        }
        else if (setting.docking_style == "right") {
    
        $("body").append("<div  id='pageFusionPanelContainer' style='display: flex;z-index: 99999999999999999;position:fixed;top:0px;right:0px;width: 500px;height:100%;'><div  id='pageFusionPanelOverlay' style='z-index: 99999999999999999;width: 100%;height: 100%;position: absolute;display:none'></div><div  id='pageFusionPaneleExpandHandle' style='z-index: 99999999999999999;width: 10px;height: 100%;left:0;position: absolute;'></div></div>");
   
    }


chrome.runtime.onMessage.addListener(
    function (request, sender, sendResponse) {
        if (request.message === "update_container_position") {
            var setting = request.setting;
            if (setting.docking_style === 'right') {
                $("#pageFusionPanelContainer").css({ right: 0, left: 'auto' });
                pageFusionPanelFrame.setAttribute("style", "border-radius:8px 0px 0px 8px; font-family: 'Helvetica Neue', Arial, sans-serif;border: none;background: transparent; width: 100%;");

                
            } else if (setting.docking_style === 'left') {
                $("#pageFusionPanelContainer").css({ right: 'auto', left: 0 });
                pageFusionPanelFrame.setAttribute("style", "border-radius:0px 8px 8px 0px; font-family: 'Helvetica Neue', Arial, sans-serif;border: none;background: transparent; width: 100%;");

            }
        }
    }
);










        $("body #pageFusionPanelContainer").append(pageFusionPanelFrame);

        $("#pageFusionPanelContainer").hide();
        // setTimeout(function () {
        //     $("#pageFusionPanelContainer").show("slide", { direction: "right" }, "fast");

        // }, 500);
        setTimeout(function () {
            // var slideDirection = setting.docking_style === 'left' ? 'left' : 'right';
            // $("#pageFusionPanelContainer").show("slide", { direction: slideDirection }, "fast");

            chrome.runtime.sendMessage({ message: "get_setting" }, function (response) {
                setting = response.setting;
                if (setting.docking_style == 'left') {
                    $("#pageFusionPanelContainer").show("slide", { direction: 'left'}, "fast");
                }
                else if 
                (setting.docking_style == 'right') {
                    $("#pageFusionPanelContainer").show("slide", { direction: 'right'}, "fast");
                }
            })
        }, 500);
        
        
        

        $(document).ready(function () {
            // Default width
            var defaultWidth = 515;
        
            // Load the stored width from Chrome Storage
            chrome.storage.local.get('panelWidth', function (result) {
                var storedWidth = result.panelWidth;
        
                // Set the initial width to the stored width or the default width
                var initialWidth = storedWidth || defaultWidth;
                $("#pageFusionPanelContainer").width(initialWidth);
        
                $("#pageFusionPanelContainer").resizable({
                    handles: 'w,e',
                    

                    minWidth: 400,  // Set the minimum width to 445
                    resize: function (event, ui) {
                        if (ui.size.height < 521) {
                            $("#pageFusionPanelContainer").css("height", 520);
                        }
        
                        // Limit the maximum width to 50% of the screen width
                        var maxWidth = window.innerWidth * 0.5;
                        if (ui.size.width > maxWidth) {
                            ui.size.width = maxWidth;
                        }
        
                        $("#pageFusionPanelContainer").css("left", "unset");
                    },
        
                    start: function (event, ui) {
                        $("#pageFusionPanelOverlay").show();
                        $("#pageFusionPanelContainer").css("left", "unset");
                        $("#pageFusionPanelContainer").css("background", "#162B35");
                    },
        
                    stop: function (event, ui) {
                        $("#pageFusionPanelOverlay").hide();
                        $("#pageFusionPanelContainer").css("left", "unset");
                        $("#pageFusionPanelContainer").css("background", "transparent");
        
                        // Save the width to Chrome Storage only if it has changed from the default
                        // var currentWidth = $("#pageFusionPanelContainer").width();
                        // if (currentWidth !== defaultWidth) {
                        //     chrome.storage.local.set({ 'panelWidth': currentWidth });
                        // }
                        var currentWidth = $("#pageFusionPanelContainer").width();
                        if (currentWidth !== initialWidth) {
                        chrome.storage.local.set({ 'panelWidth': currentWidth });
                        }
                    }
                });
            });
        });
        
       
    }

    else {

        if (request.add == true) {
			if(request.selectedType==1)
			{
				
				chrome.runtime.sendMessage({ message: "add_prompter" }, function (response) {

				});
			}
			else
			{
				chrome.runtime.sendMessage({ message: "add_quick_note"  }, function (response) {

				});
			}

            // $("#pageFusionPanelContainer").show("slide", { direction: "right" }, "fast");
            chrome.runtime.sendMessage({ message: "get_setting" }, function (response) {
                setting = response.setting;
                if (setting.docking_style == 'left') {
                    $("#pageFusionPanelContainer").show("slide", { direction: 'left'}, "fast");
                }
                else if 
                (setting.docking_style == 'right') {
                    $("#pageFusionPanelContainer").show("slide", { direction: 'right'}, "fast");
                }
            })
        }
		if (request.add_web_Link == true) {
			
			chrome.runtime.sendMessage({ message: "add_web_Link"  }, function (response) {

			});
            
			

            // $("#pageFusionPanelContainer").show("slide", { direction: "right" }, "fast");
            chrome.runtime.sendMessage({ message: "get_setting" }, function (response) {
                setting = response.setting;
                if (setting.docking_style == 'left') {
                    $("#pageFusionPanelContainer").show("slide", { direction: 'left'}, "fast");
                }
                else if 
                (setting.docking_style == 'right') {
                    $("#pageFusionPanelContainer").show("slide", { direction: 'right'}, "fast");
                }
            })
            // showActivityNotification("Bookmark Added!");
        }
        if (request.edit == true) {
            chrome.runtime.sendMessage({ message: "edit_note", edit_id: request.edit_id }, function (response) {

            });

            // $("#pageFusionPanelContainer").show("slide", { direction: "right" }, "fast");
            chrome.runtime.sendMessage({ message: "get_setting" }, function (response) {
                setting = response.setting;
                if (setting.docking_style == 'left') {
                    $("#pageFusionPanelContainer").show("slide", { direction: 'left'}, "fast");
                }
                else if 
                (setting.docking_style == 'right') {
                    $("#pageFusionPanelContainer").show("slide", { direction: 'right'}, "fast");
                }
            })
        }
        else {
			
			 if (request.ask_ai == true) 
			 {
				 chrome.runtime.sendMessage({ message: "open_ask_ai"  }, function (response) {

			     });
				 
				//  $("#pageFusionPanelContainer").show("slide", { direction: "right" }, "fast");
                chrome.runtime.sendMessage({ message: "get_setting" }, function (response) {
                    setting = response.setting;
                    if (setting.docking_style == 'left') {
                        $("#pageFusionPanelContainer").show("slide", { direction: 'left'}, "fast");
                    }
                    else if 
                    (setting.docking_style == 'right') {
                        $("#pageFusionPanelContainer").show("slide", { direction: 'right'}, "fast");
                    }
                })
			 }
			 else
			 {
            //    $("#pageFusionPanelContainer").show("slide", { direction: "right" }, "fast");
            chrome.runtime.sendMessage({ message: "get_setting" }, function (response) {
                setting = response.setting;
                if (setting.docking_style == 'left') {
                    $("#pageFusionPanelContainer").show("slide", { direction: 'left'}, "fast");
                }
                else if 
                (setting.docking_style == 'right') {
                    $("#pageFusionPanelContainer").show("slide", { direction: 'right'}, "fast");
                }
            })
			 }
        }

    }
            
}


chrome.storage.local.set({
	aiPopupTriggered: false
}, function() {
});


function showPopoutScript_maximize(text, type) {
    // Start message chain
    chrome.runtime.sendMessage({ message: "get_scripts_data" }, function (response) {

        // --- CONSOLIDATED AI POPUP LOGIC ---
        if (type === 'ai') {
            // Define Maximize dimensions matching your goal (70vw, 90vh centered)
            // The container will initially be positioned for maximize, so we use empty strings for bottom/right
            // and apply centering styles later via CSS or JS (or rely on the maximize message handler).
            
            // For this function, we'll set the initial position to be large and centered
            const width = "70vw"; 
            const height = "90vh";
            const bottom = ''; // Not used for maximize
            const right = '';  // Not used for maximize
            
            // Set styles for centering (to be finalized by the 'maximize' message handler)
            const positionStyles = `
                top: 50%; 
                left: 50%; 
                transform: translate(-50%, -50%);
                bottom: ${bottom};
                right: ${right};
            `;
            
            // 1. Set the correct iframe URL for AI popup
            let iframeUrl = chrome.runtime.getURL("ai_popup_tab.html?page=floating-box-page&id=" + text);

            // 2. Hide the floating icon and set storage flags
            $("#pageFusionFloatingIcon").hide();
            chrome.storage.local.set({ hideQuickPrompts: true, aiPopupTriggered: true }, function() {});
            
            // 3. Append the main backdrop (Only once)
        $("body").append("<div id='pageFusionDisableBoxBackdrop1' style='position: fixed; top: 0; left: 0; width: 100%; height: 100%;backdrop-filter: blur(4px) brightness(0.9); background: rgba(49, 65, 88, 0.25); z-index: 99999;'></div>");
            
            // 4. Create the iframe element
            var pageFusionPopoutFrame = document.createElement("iframe");
            pageFusionPopoutFrame.setAttribute("allow", "clipboard-read; clipboard-write; web-share");
            pageFusionPopoutFrame.setAttribute("src", iframeUrl);
            pageFusionPopoutFrame.setAttribute("style", "font-family: 'Helvetica Neue', Arial, sans-serif; border-radius: 8px; border: none; background: transparent; width: 100%; opacity: 0.99; border-color: #F6B640; box-shadow: 0 0 20px rgba(246, 182, 64, 0.6);");

            // 5. Append the container (Note: `height: 522px` and `width: 806px` removed as this is the maximize function)
            $("body").append(`
                <div class='pageFusionPopoutContainer' 
                     data-id='${text}'  
                     id='pageFusionPopoutContainer${text}' 
                     style='
                         display: flex;
                         z-index: 99999999999999999;
                         position: fixed;
                         ${positionStyles}
                         width: ${width};
                         height: ${height};
                         min-width: 436PX;
                         min-height: 300px;
                         box-sizing: border-box;
                         border-radius:0.5rem;
                         overflow: hidden; /* Added from cleanup */
                         box-shadow: 0 0 20px rgba(246, 182, 64, 0.6); /* Added from cleanup */
                         transition: opacity 0.3s ease, height 0.5s ease-in-out; /* Added from cleanup */
                         opacity: 0;'>
                    <div id='pageFusionPopoutOverlay${text}' 
                         style='
                             z-index: 99999999999999999;
                             width: 100%;
                             height: 100%;
                             position: absolute;
                             display: none;'>
                    </div>
                </div>
            `);
            
            // 6. Append the iframe and set onload
            $("#pageFusionPopoutContainer" + text).append(pageFusionPopoutFrame);
            
            pageFusionPopoutFrame.onload = function() {
                // Show the container with the shadow only after the iframe is fully loaded
                $("#pageFusionPopoutContainer" + text).css({ opacity: 1 });
            };
            
            // 7. Remove the redundant keydown listener
            
        } 
    });
}


function showPopoutScript(text,type) {

if(type!="a")
{
    showCollapseIcon();
}
else
{
	type = "p";
}



    chrome.runtime.sendMessage({ message: "get_scripts_data" }, function (response) {

        var script_data = response.scripts_data;

        if ((text == undefined || text == "") && text != 0) {
            text = Math.floor((Math.random() * (100000 - 5001)) + 5001);
        }


        //$("#pageFusionPanelContainer").remove();
        $("#pageFusionPopoutContainer" + text + "").remove();

        var top = "20%";

        var left = "40%";

        if ($(".pageFusionPopoutContainer").length > 0 ) {
            top = getRandomNumber(0, 40) + "%";

            left = getRandomNumber(0, 70) + "%";

        }

        if (script_data != [] && script_data[text] != undefined && script_data[text]['top'] != undefined) {
            top = script_data[text]['top'];
            left = script_data[text]['left'];

        }

      
       var screenWidth = window.innerWidth;
var screenHeight = window.innerHeight;

// Calculate the dynamic width and height
// var width = Math.max(Math.floor(screenWidth * 0.260), 445);
// var height = Math.floor(screenHeight * 0.500);

// var screenWidth = window.innerWidth;
// var screenHeight = window.innerHeight;
// var width = Math.floor(screenWidth * 0.400);
// var height = Math.floor(screenHeight * 0.500);
var width = 380;
var height = 320;

// if (setting.floating_note_width != undefined && setting.floating_note_width!="") {
//     width = setting.floating_note_width;
//     height = setting.floating_note_height;
// }
if(type=="p")
{
	width = 240;
    height = 190;
	if (script_data != [] && script_data[text] != undefined && script_data[text]['width_compact'] != undefined) {
        width = script_data[text]['width_compact'];
        height = script_data[text]['height_compact'];
    }
	
	if(script_data[text] && script_data[text]['collapse_compact']==true)
	{
		height = 35;
	}
}

else if(type=="rm")
{

    var screenWidth = window.innerWidth;
    var screenHeight = window.innerHeight;
    var width = Math.floor(screenWidth * 0.50);  // 80% of the screen width
    var height = Math.floor(screenHeight * 0.90);  // 90% of the screen height
    
    // width = "80%";
    // height = "90%";
    var top = "5%";
    // var left = "25%";
    var left = (screenWidth - width) / 2 + "px"; // Center horizontally

    $("#pageFusionDisableBoxBackdrop1").show();

    // $("body").append("<div id='pageFusionDisableBoxBackdrop1' style='position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(34, 49, 52, 0.95); z-index: 99999;'></div>");
        $("body").append("<div id='pageFusionDisableBoxBackdrop1' style='position: fixed; top: 0; left: 0; width: 100%; height: 100%;backdrop-filter: blur(4px) brightness(0.9); background: rgba(49, 65, 88, 0.25); z-index: 99999;'></div>");



}

else{
      
       

    if (setting.floating_note_width != undefined && setting.floating_note_width!="") {
        width = setting.floating_note_width;
        height = setting.floating_note_height;
    }
}


let iframeUrl = chrome.runtime.getURL("popout_script.html?id=" + text + "&url=" + location.href + "&page_title=" + page_title + "&note_type=" + type);

if (type === 'ai') {
    $("#pageFusionFloatingIcon").hide();
    width = "436px";
    height = "85vh";
    var bottom = "30px";
    var right = "30px";
    iframeUrl = chrome.runtime.getURL("ai_popup_tab.html?page=floating-box-page&id=" + text);
            // $("body").append("<div id='pageFusionDisableBoxBackdrop' style='position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(49, 69, 76, 0.70); z-index: 99999;'></div>");

    // $("#pageFusionDisableBoxBackdrop").show();
    $("body").append("<div id='pageFusionDisableBoxBackdrop' style='position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(49, 69, 76, 0.70); z-index: 99999;'></div>");

    chrome.storage.local.set({ hideQuickPrompts: true, aiPopupTriggered: true }, function() {
    });
}

if (type == 'ai') {
var pageFusionPopoutFrame = document.createElement("iframe");
pageFusionPopoutFrame.setAttribute("allow", "clipboard-read; clipboard-write; web-share");
pageFusionPopoutFrame.setAttribute("src", iframeUrl);
pageFusionPopoutFrame.setAttribute("style", "font-family: 'Helvetica Neue', Arial, sans-serif;border-radius: 8px;border: none;background: transparent;width: 100%;");

pageFusionPopoutFrame.onload = function() {
    // Show the container with the shadow only after the iframe is fully loaded
    $("#pageFusionPopoutContainer" + text).css({ opacity: 1 });
};

$("body").append(`
    <div class='pageFusionPopoutContainer' 
         data-id='${text}'  
         id='pageFusionPopoutContainer${text}' 
         style='
             display: flex;
             z-index: 99999999999999999;
             position: fixed;
             bottom: ${bottom};
             right: ${right};
             width: ${width};
             min-width: 436PX;
             height: 522px;
             min-height: 300px;
             box-sizing: border-box;
             border-radius:0.5rem;
             opacity: 0;'>
        <div id='pageFusionPopoutOverlay${text}' 
             style='
                 z-index: 99999999999999999;
                 width: 100%;
                 height: 100%;
                 position: absolute;
                 display: none;'>
        </div>
    </div>
`);
}
else {

    var pageFusionPopoutFrame = document.createElement("iframe");
    pageFusionPopoutFrame.setAttribute("allow", "clipboard-read; clipboard-write; web-share");
    pageFusionPopoutFrame.setAttribute("src", iframeUrl);
    // pageFusionPopoutFrame.setAttribute("src", chrome.runtime.getURL("popout_script.html?id=" + text + "&url=" + location.href + "&page_title=" + page_title+ "&note_type=" + type));
    pageFusionPopoutFrame.setAttribute("style", " font-family: 'Helvetica Neue', Arial, sans-serif;border-radius: 8px;border: none;background: transparent; width: 100%;");


    $("body").append("<div class='pageFusionPopoutContainer' data-id='" + text + "'  id='pageFusionPopoutContainer" + text + "' style='display: flex;z-index: 99999999999999999;position:fixed;top:" + top + ";left:" + left + ";width: " + width + "px;height: " + height + "px;'><div class='pageFusionPopoutDrag'  id='pageFusionPopoutDrag" + text + "' style='z-index: 99999999999999999;width: calc(100% - 170px);height: 50px;position: absolute;cursor: move;'></div><div  id='pageFusionPopoutOverlay" + text + "' style='z-index: 99999999999999999;width: 100%;height: 100%;position: absolute;display:none'></div></div>");

}

if (type == 'ai') {
    $("#pageFusionPopoutContainer" + text).css({ height: "85vh", width: "436px" });

    $("#pageFusionPopoutContainer" + text).css({transition: "opacity 0.3s ease, height 0.5s ease-in-out",overflow: "hidden",boxShadow: "0 0 20px rgba(246, 182, 64, 0.6)",opacity: "0" });


    $("#pageFusionPopoutDrag" + text).css({ width: "95%", marginLeft: "0", margin: "auto" });
    pageFusionPopoutFrame.setAttribute("style", "font-family: 'Helvetica Neue', Arial, sans-serif; border-radius: 8px; border: none; background: transparent; width: 100%; opacity: 0.99; border-color: #F6B640; box-shadow: 0 0 20px rgba(246, 182, 64, 0.6);");

    document.addEventListener('keydown', function(event) {
        // Handle keys only if certain conditions are met
        if (event.key === ' ' || event.key === 'Enter') {
            // Your logic for specific keys here
            event.stopPropagation(); // Prevent the event from bubbling up if needed
        }
    });
    
    

}

$("#pageFusionPopoutContainer" + text).append(pageFusionPopoutFrame);

        // $("body #pageFusionPopoutContainer" + text + "").append(pageFusionPopoutFrame);


        $("#pageFusionPopoutContainer" + text).draggable({
            containment: "window",
            handle: ".pageFusionPopoutDrag",
            stop: function (event, ui) {

                var scriptId = $(this).attr('data-id');
				
                 savePositionSizeChanges(scriptId,type);
			 
            }
        });

      
       resizePopout(text,type);
	   
	   if(type=="p")
	   {
		   // Drag handle covers left portion only — right 70px reserved for icons
		   $("#pageFusionPopoutDrag" + text).css({ top:"0", left:"0", "margin-left":"0", width:"calc(100% - 70px)", height:"28px" });

		   // Build icon overlay in parent page (not inside iframe) so hover/clicks are never blocked by drag div
		   var imgBase = chrome.runtime.getURL("images/");
		   var $iconBar = $("<div>").attr("id","pnStickyIcons"+text).css({
			   position:"absolute", top:"0", right:"0", height:"28px", width:"70px",
			   zIndex:"99999999999999999", display:"flex", alignItems:"center",
			   justifyContent:"flex-end", gap:"8px", paddingRight:"10px",
			   opacity:"0", transition:"opacity 0.15s ease", cursor:"default"
		   });
		   var $colorIcon = $("<img>").attr("src", imgBase+"sticky-color.svg").css({ width:"13px", height:"13px", cursor:"pointer", filter:"brightness(0)" });
		   var $unpinIcon = $("<img>").attr("src", imgBase+"pin_to_this_page_selected.svg").css({ width:"13px", height:"13px", cursor:"pointer", filter:"brightness(0)" });
		   var $closeIcon = $("<img>").attr("src", imgBase+"cross-black.svg").css({ width:"11px", height:"11px", cursor:"pointer", filter:"brightness(0)" });
		   $iconBar.append($colorIcon).append($unpinIcon).append($closeIcon);
		   $("#pageFusionPopoutContainer"+text).append($iconBar);

		   // Show icons when hovering the container
		   $("#pageFusionPopoutContainer"+text).on("mouseenter.stickyIcons", function(){ $iconBar.css("opacity","1"); })
		                                        .on("mouseleave.stickyIcons", function(){ $iconBar.css("opacity","0"); });

		   // Relay icon clicks into the iframe via postMessage
		   $colorIcon.on("click", function(e){ e.stopPropagation(); var f=document.querySelector("#pageFusionPopoutContainer"+text+" iframe"); if(f) f.contentWindow.postMessage("pn_icon_colorpick","*"); });
		   $unpinIcon.on("click", function(e){ e.stopPropagation(); var f=document.querySelector("#pageFusionPopoutContainer"+text+" iframe"); if(f) f.contentWindow.postMessage("pn_icon_unpin","*"); });
		   $closeIcon.on("click", function(e){ e.stopPropagation(); var f=document.querySelector("#pageFusionPopoutContainer"+text+" iframe"); if(f) f.contentWindow.postMessage("pn_icon_close","*"); });
	   }


    })
}
function resizePopout(text, type) {

    const $container = $("#pageFusionPopoutContainer" + text);

if (type === "ai") {
    // 🔐 Check if resizable is initialized
    if ($container.data("ui-resizable")) {
        $container.resizable("destroy");
    }

    $container.css({
        "resize": "none",
        "height": "85vh"
    });
} else {
    $container.resizable({
        handles: "n, e, s, w, nw, ne, sw, se",
        resize: function (event, ui) {
            if (ui.size.height < 150) {
                $container.css("height", 150);
            }
            if (ui.size.width < 241) {
                $container.css("width", 240);
            }
        },
        start: function () {
            $("#pageFusionPopoutOverlay" + text).show();
        },
        stop: function () {
            $("#pageFusionPopoutOverlay" + text).hide();
            var scriptId = $container.attr('data-id');
            savePositionSizeChanges(scriptId, type);
        }
    });
}
    
}

window.addEventListener('message', function (e) {
    if (typeof e.data === 'string' && e.data?.indexOf("openImagePopout_") > -1) {
        // Extract the script ID and image source from the message
        var data = e.data.split('_');
        var scriptId = data[1]; // Script ID
        var imageSrc = data[2]; // Image source

        // Show the image in a popout
        showImagePopout(imageSrc, scriptId);
        showCollapseIcon();
    }
});


function showImagePopout(imageSrc, scriptId) {
    // Create a new popout container
    var popoutContainer = document.createElement('div');
    popoutContainer.id = `imagePopoutContainer_${scriptId}`;
    popoutContainer.style.position = 'fixed';
    popoutContainer.style.top = '0%';
    popoutContainer.style.left = '0%';
    popoutContainer.style.width = '100%'; // Full width
    popoutContainer.style.height = '100%'; // Full height
    popoutContainer.style.zIndex = '10000'; // Ensure it's on top
    popoutContainer.style.display = 'flex';
    popoutContainer.style.justifyContent = 'center';
    popoutContainer.style.alignItems = 'center';
    popoutContainer.style.overflow = 'hidden';
    popoutContainer.style.backgroundColor = 'rgba(40, 40, 40, 0.95)'; // Semi-transparent black overlay with subtle opacity
    popoutContainer.style.transition = 'background-color 0.3s ease'; // Smooth transition for background
    // popoutContainer.innerText = 'Loading...';

    // Apply a smooth fade-in effect on the container
    popoutContainer.style.opacity = '0';
    setTimeout(() => {
        popoutContainer.style.transition = 'opacity 0.5s ease';
        popoutContainer.style.opacity = '1';
    }, 10);

    var loadingText = document.createElement('div');
    loadingText.innerText = 'Loading...';
    loadingText.style.color = '#f0f0f0'; // White text color
    loadingText.style.fontSize = '17px'; // Font size for the text
    loadingText.style.fontWeight = '600'; // Make the text bold
    loadingText.style.position = 'absolute'; // Position it absolutely
    loadingText.style.zIndex = '2'; // Make sure it's above the image
    loadingText.style.transition = 'opacity 0.3s ease'; // Smooth opacity transition
    loadingText.style.textAlign = 'center'; // Center align the text

    // Add the loading text to the popout container
    popoutContainer.appendChild(loadingText);

    // Create the main image element
    var imageElement = document.createElement('img');
    imageElement.src = imageSrc;
    imageElement.style.maxWidth = '85%'; // Constrain image width
    imageElement.style.maxHeight = '85%'; // Constrain image height
    imageElement.style.objectFit = 'contain'; // Ensure the image fits within the container
    imageElement.style.borderRadius = '8px'; // Rounded corners for the image
    imageElement.style.zIndex = '1'; // Place it above the overlay and background image
    imageElement.style.border = '0.5px solid rgba(255, 255, 255, 0.3)'; // Light border
    imageElement.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.5)'; // Subtle drop shadow
    imageElement.style.transition = 'transform 0.3s ease-in-out'; // Add smooth scaling transition
    imageElement.onmouseover = function () {
        imageElement.style.transform = 'scale(1.05)'; // Slight zoom-in effect on hover
    };
    imageElement.onmouseout = function () {
        imageElement.style.transform = 'scale(1)'; // Reset zoom effect
    };
    imageElement.onload = function() {
        // Once the image is loaded, hide the "Loading..." text
        loadingText.style.opacity = '0';
       
            loadingText.style.display = 'none'; // Hide the "Loading..." text after it fades out

   
    };
    // Add the main image to the popout container
    setTimeout(() => {
    popoutContainer.appendChild(imageElement);
}, 300);

    // Add a close button
    var closeButton = document.createElement('button');
    closeButton.innerText = '×';
    closeButton.style.position = 'absolute';
    closeButton.style.top = '20px'; // Slightly reduced from top
    closeButton.style.right = '20px'; // Slightly reduced from the right
    closeButton.style.backgroundColor = 'transparent';
    closeButton.style.border = 'none';
    closeButton.style.color = '#fff';
    closeButton.style.fontSize = '36px';
    closeButton.style.cursor = 'pointer';
    closeButton.style.transition = 'color 0.2s ease'; // Smooth color change on hover
    closeButton.onmouseover = function () {
        closeButton.style.color = '#f39c12'; // Change color on hover
    };
    closeButton.onmouseout = function () {
        closeButton.style.color = '#fff'; // Reset color
    };
    closeButton.onclick = function () {
        document.body.removeChild(popoutContainer); // Close the popout
        autoCloseOpenContainer(); // Your custom function to handle any additional actions
    };

    // Add the close button to the popout container
    popoutContainer.appendChild(closeButton);

    // Append the popout container to the body
    document.body.appendChild(popoutContainer);
}

// function savePositionSizeChanges(scriptId,type)
// {
	
// 	if (scriptId < 5000) {
//             chrome.runtime.sendMessage({ message: "get_scripts_data" }, function (response) {

//                 var latest_scripts_data = response.scripts_data;

//                 var height = parseInt($("#pageFusionPopoutContainer" + scriptId + "").css('height').replace("px",""));
// 				var width = parseInt($("#pageFusionPopoutContainer" + scriptId + "").css('width').replace("px",""));
				
// 				var topPos = $("#pageFusionPopoutContainer" + scriptId + "").css('top');
//                 var leftPos = $("#pageFusionPopoutContainer" + scriptId + "").css('left');

              
// 			    if(height!=45 && type!="p")
// 				{
// 					latest_scripts_data[scriptId]['height'] = height;
					

// 					latest_scripts_data[scriptId]['width'] = width;
// 				}
                
             
//                 latest_scripts_data[scriptId]['top'] = topPos;
//                 latest_scripts_data[scriptId]['left'] = leftPos;

//                 chrome.storage.local.set({ 'scripts_data': latest_scripts_data }, function () {


//                 });
// 				if(height!=45 && type!="p")
// 				{
// 					setting.floating_note_width = width;
// 					setting.floating_note_height = height;

// 					chrome.runtime.sendMessage({ message: "save_setting", setting: setting }, function (response) {

// 					})
// 				}

//             })
//         }
// }

function savePositionSizeChanges(scriptId,type)
{
    if (type=="p")
    {
	
	if (scriptId < 5000) {
            chrome.runtime.sendMessage({ message: "get_scripts_data" }, function (response) {

                var latest_scripts_data = response.scripts_data;

                var height = parseInt($("#pageFusionPopoutContainer" + scriptId + "").css('height').replace("px",""));
				var width = parseInt($("#pageFusionPopoutContainer" + scriptId + "").css('width').replace("px",""));
				
				var topPos = $("#pageFusionPopoutContainer" + scriptId + "").css('top');
                var leftPos = $("#pageFusionPopoutContainer" + scriptId + "").css('left');

                if(height!=45 && type!="p")
 				{
 					// latest_scripts_data[scriptId]['height'] = height;
					

					// latest_scripts_data[scriptId]['width'] = width;

                    // setting.floating_note_width = width;
                    // 					setting.floating_note_height = height;
                    
                    // 					chrome.runtime.sendMessage({ message: "save_setting", setting: setting }, function (response) {
                    
                    // 					})
				}
				
				if(height!=45 && type=="p")
 				{
 					latest_scripts_data[scriptId]['height_compact'] = height;
					

					latest_scripts_data[scriptId]['width_compact'] = width;
				}
				
               

                latest_scripts_data[scriptId]['top'] = topPos;
                latest_scripts_data[scriptId]['left'] = leftPos;

                chrome.storage.local.set({ 'scripts_data': latest_scripts_data }, function () {


                });

            })
        }
    }

}


chrome.runtime.onMessage.addListener(function (request, sender, sendResponse) {
    if (request.message === "update_positions") {
        var setting = request.setting;
        updateFloatingBoxPosition(setting.docking_style);
    }
});


// Function to update the position of #pageFusionFloatingBox and #pageFusionFloatingIcon
// function updateFloatingBoxPosition(dockingStyle) {
//     // Update the position based on the docking style
//     var boxLeftPosition = dockingStyle === 'left' ? '0px' : '';
//     var boxRightPosition = dockingStyle === 'right' ? '0px' : '';

//     $("#pageFusionFloatingBox").css({ left: boxLeftPosition, right: boxRightPosition });
//     $("#pageFusionFloatingIcon").css({ left: boxLeftPosition, right: boxRightPosition });

//     if (dockingStyle === 'left') {
//         // $('#pageFusionFloatingIcon').css('transform', 'scaleX(-1)');
//         $("#pageFusionFloatingBox #sidebar_drag").css({
//             transform: "scaleX(-1)"
//         });
//         $("#pageFusionFloatingBox #pageFusionFloatingIcon").css({
//             transform: "scaleX(-1)"
//         });
//         $("#pageFusionFloatingBox").css({
//             borderRadius: "27px 27px 27px 0px"
//         });
        
//     } else {
//         $("#pageFusionFloatingBox #sidebar_drag").css({
//             transform: "none"
//         });
//         $("#pageFusionFloatingBox #pageFusionFloatingIcon").css({
//             transform: "none"
//         });
//         $("#pageFusionFloatingBox").css({
//             borderRadius: "27px 27px 0px 27px"
//         });
//     }
// }
function updateFloatingBoxPosition(dockingStyle) {
    const edgeMargin = "12px"; 

    // 1. Reset both sides first to prevent the box from stretching across the screen
    $("#pageFusionFloatingBox").css({ left: 'auto', right: 'auto' });

    // 2. Set the parent box position with the margin
    if (dockingStyle === 'left') {
        $("#pageFusionFloatingBox").css({ left: "0px", right: "auto" }); // Parent stays at 0 to capture hover
        $("#main_sidebar_option_sec").css({ 
            left: edgeMargin, 
            right: "auto",
            borderRadius: "14px" // Use full rounded for floating look
        });
        $("#pageFusionFloatingIcon").css({ 
            left: "5px", 
            right: "auto" 
        });
    } else {
        $("#pageFusionFloatingBox").css({ left: "auto", right: "0px" });
        $("#main_sidebar_option_sec").css({ 
            right: edgeMargin, 
            left: "auto",
            borderRadius: "14px"
        });
        $("#pageFusionFloatingIcon").css({ 
            right: "5px", 
            left: "auto" 
        });
    }

    // 3. Handle the drag handle specifically
    if (dockingStyle === 'left') {
        $("#sidebar_drag").css({ left: "5px", right: "auto" });
    } else {
        $("#sidebar_drag").css({ right: "5px", left: "auto" });
    }
}

// $("body").on("click", "#pageFusionFloatingBoxPowerOff", function () {
//     sendGoogleAnalyticEvent('side_poweroff_click');

//     // 1. Disable the side menu immediately
//     chrome.storage.local.set({ mainCheck: "disabled" });
//     chrome.runtime.sendMessage({ action: "side-menu-disabled" });

//     // 2. Hide floating UI
//     $("#floatingSettingsBtn-wrap").hide();
//     $("#pageFusionFloatingBox").hide();

//     // 3. Show toast confirmation
//     showSideMenuDisabledToast();
// });

// function getPronotoShortcut() {
//     const isMac = window.navigator.platform.indexOf("Mac") !== -1;
//     return isMac ? "⌃ A" : "Alt + A"; // assuming Alt/Control + A opens side panel
// }



// function showSideMenuDisabledToast() {
//     const shortcutText = getPronotoShortcut();

//     // Avoid creating multiple toasts
//     if ($("#sideMenuDisabledToast").length) return;

//     const toastHtml = `
//       <div id="sideMenuDisabledToast">
//         <div class="toast-content">
//           <div class="toast-title">Side Menu turned off</div>
//           <div class="toast-text">
//         You can open Pronoto anytime using the top-right extension icon or shortcut (<strong>${shortcutText}</strong>).<br>
//             Re-enable anytime from <strong>Settings → Side Actions</strong>.
//           </div>
//           <div class="toast-buttons">
//             <button id="closeSideMenuToast" class="toast-btn">Got it</button>
//           </div>
//         </div>
//       </div>
//     `;

//     $("body").append(toastHtml);

//     // Animate in
//     $("#sideMenuDisabledToast").css({ opacity: 0, transform: "translateY(20px)" })
//         .animate({ opacity: 1, translateY: 0 }, 300);
// }
// $("body").on("click", "#closeSideMenuToast", function () {
//     // Animate out
//     $("#sideMenuDisabledToast").animate({ opacity: 0, translateY: 20 }, 200, function() {
//         $(this).remove();
//     });
// });

$("body").on("click", "#pageFusionFloatingBoxPowerOff", function () {
    sendGoogleAnalyticEvent('side_poweroff_click');
    $("#main_sidebar_option_sec").hide();

    chrome.storage.local.set({ mainCheck: "disabled" });
    chrome.runtime.sendMessage({ action: "side-menu-disabled" });
    $("#floatingSettingsBtn-wrap").hide();
    $("#pageFusionFloatingBox").hide();

    const shortcutText = getPronotoShortcut();
    var toast = document.createElement("div");
    toast.style.cssText = "position:fixed;bottom:24px;left:50%;transform:translateX(-50%);background:#0d1c2e;border:1px solid #1e3048;border-radius:10px;padding:10px 16px;font-size:12px;color:#8aaac8;z-index:9999999;white-space:nowrap;box-shadow:0 4px 16px rgba(0,0,0,0.4);";
    toast.innerHTML = "Side menu hidden &nbsp;·&nbsp; Right-click any page for quick actions &nbsp;·&nbsp; Or use <strong style='color:#c8d4e0'>" + shortcutText + "</strong> to reopen";
    document.body.appendChild(toast);
    setTimeout(function() { toast.remove(); }, 5000);
});

// Shortcut helper
function getPronotoShortcut() {
    const isMac = window.navigator.platform.indexOf("Mac") !== -1;
    return isMac ? "⌃ A" : "Alt + A";
}


// sidemenu added this whole function
function updateEnabledSettings(){
        
    let optionsJson = {

        "powerOff": `
  <div id='pageFusionFloatingBoxPowerOff' class='pageFusionFloatingBoxOption fusionIcon poweroff'>
    <div class='title_pagefusion'>Turn Off Side Menu</div>
    <img src='${chrome.runtime.getURL("images/power-off.svg")}' />
  </div>
`,

        "disableForThisSite": `
          <div id='pageFusionFloatingBoxCross' class='pageFusionFloatingBoxOption fusionIcon'>
            <div class='title_pagefusion'>Side Menu Settings</div>
            <img class='none' src='${chrome.runtime.getURL("images/settings.svg")}' />
            <img class='white' style='display: none;' src='${chrome.runtime.getURL("images/setting-btn-white.svg")}' />
          </div>`,
      
      
      
        "newPrompterScript": `
          <div id='pageFusionFloatingBoxPrompterScript' class='pageFusionFloatingBoxOption fusionIcon'>
            <div class='title_pagefusion'>Quick Teleprompter</div>
            <img src='${chrome.runtime.getURL("images/teleprompter.svg")}' />
          </div>`,
      
     
      
        "webSelect": `
          <div id='pageFusionFloatingBoxSmartWebSelect' class='pageFusionFloatingBoxOption fusionIcon'>
            <div class='title_pagefusion'>Grab Web Text</div>
            <img src='${chrome.runtime.getURL("images/snippets_side.svg")}' />
          </div>`,
      
        "addScreenshot": `
          <div id='pageFusionFloatingBoxAddScreenshot' class='pageFusionFloatingBoxOption fusionIcon'>
            <div class='title_pagefusion'>Capture Selection</div>
            <img src='${chrome.runtime.getURL("images/captureselection.svg")}' />
          </div>`,
      
        "oneClickScreenshot": `
          <div id='pageFusionFloatingBoxOneClickScreenshot' class='pageFusionFloatingBoxOption fusionIcon'>
            <div class='title_pagefusion'>Capture Entire Screen</div>
            <img src='${chrome.runtime.getURL("images/fullscreenshot.svg")}' />
          </div>`,
      
        "addWebpageLink": `
          <div id='pageFusionFloatingBoxAddWebLink' class='pageFusionFloatingBoxOption fusionIcon'>
            <div class='title_pagefusion'>Bookmark This Page</div>
            <img src='${chrome.runtime.getURL("images/bookmark.svg")}' />
          </div>`,
      
        "createNote": `
          <div id='pageFusionFloatingBoxQuickNote' class='pageFusionFloatingBoxOption fusionIcon'>
            <div class='title_pagefusion'>Create Note</div>
            <img src='${chrome.runtime.getURL("images/quicknote.svg")}' />
          </div>`,

             "askAi": `
          <div id='pageFusionFloatingBoxAskAI' class='pageFusionFloatingBoxOption fusionIcon'>
            <div class='title_pagefusion'>AI Buddy Float</div>
            <img class='none' src='${chrome.runtime.getURL("images/askai.svg")}' />
            <img class='white' style='display: none;' src='${chrome.runtime.getURL("images/ai-assistant.svg")}' />
          </div>`,

          "showSidePanel": `
          <div id='pageFusionFloatingBoxShowSidepanel' class='pageFusionFloatingBoxOption fusionIcon sidepanel'>
            <div class='title_pagefusion'>Open Pronoto</div>
            <img src='${chrome.runtime.getURL("images/Pronoto_side.svg")}' />
          </div>`,
      
      };
      
    function getTitleClass(dockingStyle) {
        return dockingStyle == 'left' ? 'title_pagefusion_left' : 'title_pagefusion';
    }

    function setTitleTextAndClass(elementId, text, shortcut, dockingStyle) {
        const titleClass = getTitleClass(dockingStyle);
        if (window.navigator.platform.indexOf("Mac") === -1) {
        $(elementId).find('.title_pagefusion').text(text + " (Alt + " + shortcut + ")");
        $(elementId).find('.title_pagefusion').attr('class', titleClass);
        }
        else
        {
            // $(elementId).find('.title_pagefusion').text(text + " ( ⌘ " + shortcut + " )");
            $(elementId).find('.title_pagefusion').text(text + " ( ⌃ " + shortcut + " )");

            $(elementId).find('.title_pagefusion').attr('class', titleClass);   
        }
    }
    

    chrome.storage.local.get(["enabled", "mainCheck", "sorting"]).then(res=>{
            let enabled;
            let dockingStyle = res?.setting?.docking_style || 'right';
            if(res?.mainCheck !== "enabled"){
                    enabled = []
                    $("#floatingSettingsBtn-wrap").hide()
                    $("#pageFusionFloatingBox").hide()
            }else if(res?.enabled){
                    enabled = res.enabled;
                    $("#pageFusionFloatingBox").show()
            }else{
                    enabled = ["addScreenshot","addWebpageLink","createNote","askAi"]
                    $("#pageFusionFloatingBox").show()
            }
            // Apply saved sort order to the enabled list
            if (res.sorting && res.sorting.length) {
                enabled = res.sorting.filter(function(k) { return enabled.indexOf(k) !== -1; });
            }
            let divsData = ''
            enabled.forEach((name)=>{
                    divsData += optionsJson[name]
            })
            let sidebarDragPosition = (setting.docking_style == 'left') ? "left: 5px;" : "right: 5px;";
            let sidebarDragTransform = (setting.docking_style == 'left') ? "transform: scaleX(-1);" : "";
        
            // $("#main_sidebar_option_sec").html(optionsJson["disableForThisSite"] + divsData + optionsJson["showSidePanel"] );
$("#main_sidebar_option_sec").html(
        optionsJson["powerOff"] +
        optionsJson["disableForThisSite"] +
        divsData +
        `<div id="pf_drag_handle"></div>` +
        optionsJson["showSidePanel"]
    );
    $("#pageFusionFloatingBoxPowerOff").css("opacity", "0.8");
    $("#pageFusionFloatingBoxCross img").css("opacity", "1");
    $("#pageFusionFloatingBoxCross").css("opacity", "1");

        
            // $("#main_sidebar_option_sec").html( optionsJson["disableForThisSite"] + divsData + optionsJson["showSidePanel"] + "<img id='sidebar_drag' style='position: absolute;right: 5px;bottom: 5px;max-width:11px' src='"+chrome.runtime.getURL("images/sidebar_drag.svg")+"'/>")
            
            setTitleTextAndClass("#pageFusionFloatingBoxQuickNote", "Quick Note", "Q",setting.docking_style);
            setTitleTextAndClass("#pageFusionFloatingBoxAddWebLink", "Bookmark This Page", "1",setting.docking_style);
            setTitleTextAndClass("#pageFusionFloatingBoxAddScreenshot", "Capture Selected Portion", "2",setting.docking_style);
            setTitleTextAndClass("#pageFusionFloatingBoxSmartWebSelect", "Hover & Grab Text", "3",setting.docking_style);
            setTitleTextAndClass("#pageFusionFloatingBoxPrompterScript", "Quick Teleprompter", "P",setting.docking_style);
            setTitleTextAndClass("#pageFusionFloatingBoxOneClickScreenshot", "Capture Entire Screen", "V", setting.docking_style);
            setTitleTextAndClass("#pageFusionFloatingBoxAskAI", "Ask Noto AI", "S",setting.docking_style);
            setTitleTextAndClass("#pageFusionFloatingBoxShowSidepanel", "Open Pronoto", "A",setting.docking_style);

          
    
        })
}

function showCollapseIcon() {
   
const styleBase = `position: fixed; cursor: pointer; z-index: 999999999; width: 60px; height: 60px;`;
const sideStyle = (setting.docking_style == 'left') ? "left: 0px;" : "right: 0px;";
const borderRadius = (setting.docking_style == 'left') ? "0px 24px 24px 0px" : "24px 0px 0px 24px";
        // var slideDirection = setting.docking_style === 'left' ? 'left' : 'right';
        // // $("#pageFusionPanelContainer").show("slide", { direction: slideDirection }, "fast");
        // $("#pageFusionPanelContainer").hide("slide", { direction: slideDirection}, "fast");
    
        chrome.runtime.sendMessage({ message: "get_setting" }, function (response) {
            setting = response.setting;
            
            if (setting.docking_style == 'left') {
                $("#pageFusionPanelContainer").hide("slide", { direction: 'left' }, "fast", function () {
                    // Update the floating box position after the collapse animation is complete
                    updateFloatingBoxPosition(setting.docking_style);
                });
            } else if (setting.docking_style == 'right') {
                $("#pageFusionPanelContainer").hide("slide", { direction: 'right' }, "fast", function () {
                    // Update the floating box position after the collapse animation is complete
                    updateFloatingBoxPosition(setting.docking_style);
                });
            }
        });
    
        // Remove or adjust the following line based on your requirements
        $("#pageFusionFloatingBox").remove();
    if (setting.sidebar_icon == true) {
        var pageFusionIcon = chrome.runtime.getURL("images/pagefusionFloatStart.svg");
       


    const topPos = setting.sidebar_icon_position_top || "60%";
    const borderRadius = "12px";
const edgeMargin = "12px";


$("body").append(`
    <div id='pageFusionFloatingBox' style='${styleBase} ${sideStyle} top: ${setting.sidebar_icon_position_top || "60%"};'>
        
        <div id='main_sidebar_option_sec' style='
            display: none; 
            position: absolute;
            bottom: 0px; 
            /* Push only the menu away from the edge */
            ${setting.docking_style}: ${edgeMargin}; 
            background: #1D293D;
            border-radius: ${borderRadius};
            padding: 10px 6px;
            border: 1px solid #314158;
            flex-direction: column;
            width: 60px;
            box-shadow: 0px 8px 24px rgba(0,0,0,0.4);
        '></div>

        <img id='pageFusionFloatingIcon' src='${pageFusionIcon}' style='
            position: absolute;
            bottom: 10px; 
            /* Icon stays flush to the wall */
            ${setting.docking_style}: 0px; 
            width: 18px;
            opacity: 0;
            transition: opacity 0.3s ease;
        '/>
    </div>
`);
            updateEnabledSettings();

        // ── Edge style mode ────────────────────────────────────────────────
        chrome.storage.local.get(["icon_style"], function(r) {
            if ((r.icon_style || 'sidebar') !== 'edge') return;
            window._pnEdgeMode = true;

            var $box = $("#pageFusionFloatingBox");
            var isRight = setting.docking_style !== 'left';
            var slideOut = isRight ? "translateX(calc(100% + 2px))" : "translateX(calc(-100% - 2px))";

            $box.css({ transition: "transform 0.22s ease", transform: slideOut });

            var edgeHideTimer = null;

            function onEdgeMove(e) {
                if (!window._pnEdgeMode) { document.removeEventListener("mousemove", onEdgeMove); return; }
                var nearEdge = isRight ? e.clientX > window.innerWidth - 80 : e.clientX < 80;
                if (nearEdge) {
                    clearTimeout(edgeHideTimer);
                    edgeHideTimer = null;
                    $box.css("transform", "translateX(0)");
                }
            }
            document.addEventListener("mousemove", onEdgeMove);

            $box.on("mouseleave.pnEdge", function() {
                if (!window._pnEdgeMode) return;
                clearTimeout(edgeHideTimer);
                edgeHideTimer = setTimeout(function() {
                    $box.css("transform", slideOut);
                }, 600);
            });

            $box.on("mouseenter.pnEdge", function() {
                clearTimeout(edgeHideTimer);
                edgeHideTimer = null;
            });
        });

        // ── Bubble style mode ──────────────────────────────────────────────
        chrome.storage.local.get(["icon_style", "enabled"], function(r) {
            if ((r.icon_style || 'sidebar') !== 'bubble') return;

            window._pnBubbleMode = true;

            // Hide the sidebar box entirely — bubble is a separate element
            $("#pageFusionFloatingBox").hide();

            if ($("#pnBubbleContainer").length) return; // already exists

            var pnIcon = chrome.runtime.getURL("images/pagefusionFloatStart.svg");
            var ghostOp = GHOST_OPACITY || 0.15;

            // Build the menu items HTML from enabled list
            var enabled = r.enabled && r.enabled.length ? r.enabled : ["oneClickScreenshot","addWebpageLink","createNote","askAi"];
            var menuItemsHtml = '';
            var iconMap = {
                askAi:             { id: 'pageFusionFloatingBoxAskAI',            img: 'askai.svg',              label: 'Ask Noto AI' },
                createNote:        { id: 'pageFusionFloatingBoxQuickNote',         img: 'quicknote.svg',          label: 'Quick Note' },
                addWebpageLink:    { id: 'pageFusionFloatingBoxAddWebLink',        img: 'bookmark.svg',           label: 'Bookmark Page' },
                addScreenshot:     { id: 'pageFusionFloatingBoxAddScreenshot',     img: 'captureselection.svg',   label: 'Capture Selection' },
                oneClickScreenshot:{ id: 'pageFusionFloatingBoxOneClickScreenshot',img: 'fullscreenshot.svg',     label: 'Capture Screen' },
                webSelect:         { id: 'pageFusionFloatingBoxSmartWebSelect',    img: 'snippets_side.svg',      label: 'Grab Web Text' },
                newPrompterScript: { id: 'pageFusionFloatingBoxPrompterScript',    img: 'teleprompter.svg',       label: 'Teleprompter' }
            };
            enabled.forEach(function(name) {
                if (!iconMap[name]) return;
                var m = iconMap[name];
                menuItemsHtml += "<div id='" + m.id + "' class='pageFusionFloatingBoxOption fusionIcon pn-bubble-item'>" +
                    "<div class='title_pagefusion'>" + m.label + "</div>" +
                    "<img src='" + chrome.runtime.getURL("images/" + m.img) + "' />" +
                    "</div>";
            });
            // Always add settings + sidepanel
            menuItemsHtml += "<div id='pageFusionFloatingBoxCross' class='pageFusionFloatingBoxOption fusionIcon pn-bubble-item'>" +
                "<div class='title_pagefusion'>Settings</div>" +
                "<img src='" + chrome.runtime.getURL("images/settings.svg") + "' /></div>";
            menuItemsHtml += "<div id='pageFusionFloatingBoxShowSidepanel' class='pageFusionFloatingBoxOption fusionIcon sidepanel pn-bubble-item'>" +
                "<div class='title_pagefusion'>Open Pronoto</div>" +
                "<img src='" + chrome.runtime.getURL("images/Pronoto_side.svg") + "' /></div>";

            var bubbleHtml = "<div id='pnBubbleContainer' style='position:fixed;bottom:22px;right:22px;z-index:999999999;display:flex;flex-direction:column;align-items:flex-end;gap:6px;'>" +
                "<div id='pnBubbleMenu' style='display:none;flex-direction:column;align-items:center;gap:4px;background:#1D293D;border:1px solid #314158;border-radius:12px;padding:8px 6px;box-shadow:0 8px 28px rgba(0,0,0,0.5);'>" +
                menuItemsHtml +
                "</div>" +
                "<div id='pnBubbleBtn' style='width:44px;height:44px;border-radius:50%;background:#1D293D;border:1.5px solid #314158;box-shadow:0 4px 20px rgba(0,0,0,0.45);display:flex;align-items:center;justify-content:center;cursor:pointer;opacity:" + ghostOp + ";transition:opacity 0.25s ease;flex-shrink:0;'>" +
                "<img src='" + pnIcon + "' style='width:20px;height:20px;pointer-events:none;' />" +
                "</div>" +
                "</div>";

            $("body").append(bubbleHtml);

            // Hover: reveal
            $(document).on("mouseenter.pnBubble", "#pnBubbleBtn", function() {
                $(this).css("opacity", 1);
            }).on("mouseleave.pnBubble", "#pnBubbleBtn", function() {
                if (!$("#pnBubbleMenu").is(":visible")) $(this).css("opacity", ghostOp);
            });

            // Click bubble → toggle menu
            $(document).on("click.pnBubble", "#pnBubbleBtn", function(e) {
                e.stopPropagation();
                var $menu = $("#pnBubbleMenu");
                $menu.toggle();
                if ($menu.is(":visible")) {
                    $menu.css("display", "flex");
                    $("#pnBubbleBtn").css("opacity", 1);
                } else {
                    $("#pnBubbleBtn").css("opacity", ghostOp);
                }
            });

            // Close on outside click
            $(document).on("click.pnBubbleClose", function(e) {
                if (!$(e.target).closest("#pnBubbleContainer").length) {
                    $("#pnBubbleMenu").hide();
                    $("#pnBubbleBtn").css("opacity", ghostOp);
                }
            });
        });

        $("#floatingSettingsBtn").click(()=>{
            showSideIconSettingsModal();
    })

        // Show onboarding callout after first sidepanel use — but not when teleprompter collapses it
        if (window._pnSidepanelOpened && !window._pnPrompterCollapse) {
            window._pnSidepanelOpened = false; // reset so it only fires once per collapse
            setTimeout(function() {
                initSidebarOnboarding();
            }, 600); // small delay so icon settles before callout appears
        }
        if (window._pnPrompterCollapse) {
            window._pnPrompterCollapse = false; // reset flag
        }



// Function to remove the sidebar popup and save the setting locally
// Install tour removed — onboarding handled on pronoto.ai website




let inactivityTimer;
let edgeHoverTimer;

const FLOAT_MIN_PERCENT = 50; // highest allowed (center)
const FLOAT_MAX_PERCENT = 90; // lowest allowed


let GHOST_OPACITY  = 0.10;  // default / fallback
const AWARE_OPACITY   = 0.75;   // ↑ increased slightly — better visibility when "aware"
const ACTIVE_OPACITY  = 1.0;
const FADE_DELAY      = 800;    // ↑ from 600 → gives more time before fade (less jumpy)
const EDGE_HOVER_DELAY = 150;
function $icon() { return $("#pageFusionFloatingIcon"); }

chrome.storage.local.get("ghostOpacity", (res) => {
    if (typeof res.ghostOpacity === "number") {
        GHOST_OPACITY = res.ghostOpacity;
        // Apply immediately if icon already exists
        if ($icon().length) {
            $icon().css("opacity", GHOST_OPACITY);
        }
    }
});

chrome.runtime.onMessage.addListener((message) => {
    if (message?.message === "update-ghost-opacity" && typeof message.opacity === "number") {
        GHOST_OPACITY = message.opacity;
        const currentOpacity = parseFloat($icon().css("opacity") || "0");
        if (currentOpacity < 0.9) {
            $icon().css("opacity", GHOST_OPACITY);
        }
    }
});

// Also listen via storage change — more reliable when settings is open as side panel
chrome.storage.onChanged.addListener((changes) => {
    if (changes.ghostOpacity && typeof changes.ghostOpacity.newValue === "number") {
        GHOST_OPACITY = changes.ghostOpacity.newValue;
        const currentOpacity = parseFloat($icon().css("opacity") || "0");
        if (currentOpacity < 0.9) {
            $icon().css("opacity", GHOST_OPACITY);
        }
    }
});




// Reset icon to ghost mode (sidebar style only)
function resetFadeTimer() {
    if (window._pnBubbleMode || window._pnEdgeMode) return;
    clearTimeout(inactivityTimer);
    inactivityTimer = setTimeout(() => {
        $icon().css({
            opacity: GHOST_OPACITY,
        });
    }, FADE_DELAY);
}

/* ==============================
   1️⃣ Direct icon hover = full intent
   ============================== */
$(document).on("mouseenter", "#pageFusionFloatingIcon", () => {
    clearTimeout(inactivityTimer);
    $icon().css({
        opacity: ACTIVE_OPACITY,
        // transform: "translateY(-50%) scale(1)"
    });
});

$(document).on("mouseleave", "#pageFusionFloatingIcon", () => {
    resetFadeTimer();
});

/* ==============================
   2️⃣ Proximity awareness (hover near edge → show icon)
   ============================== */
chrome.runtime.sendMessage({ message: "get_setting" }, function (response) {
    const setting = response.setting;
    const docking = setting.docking_style || "right"; // default right

    // Initial position
    if (docking === "left") {
        $icon().css({ left: "5px", right: "auto" });
    } else {
        $icon().css({ right: "5px", left: "auto" });
    }

    let currentAwarenessState = "ghost";

$(document).on("mousemove", (e) => {
    const windowWidth = window.innerWidth;
    const edgeThresholdX = 60; // Slightly wider for better "awareness"

    let isNearDockingSide = (docking === "left")
        ? e.clientX < edgeThresholdX
        : (windowWidth - e.clientX) < edgeThresholdX;

    // Check vertical proximity to the icon specifically (e.g., within 100px of the icon)
    const $i = $icon();
    const iconTop = $i.offset() ? $i.offset().top : -9999;
    const isNearIconVertically = Math.abs(e.clientY - iconTop) < 150;

    if (isNearDockingSide && isNearIconVertically && !$i.is(":hover")) {
        if (currentAwarenessState !== "aware") {
            clearTimeout(edgeHoverTimer);
            edgeHoverTimer = setTimeout(() => {
                $icon().css("opacity", AWARE_OPACITY);
                currentAwarenessState = "aware";
                clearTimeout(inactivityTimer);
            }, EDGE_HOVER_DELAY);
        }
    } else {
        clearTimeout(edgeHoverTimer);
        edgeHoverTimer = null;
        if (currentAwarenessState !== "ghost" && !$i.get(0).matches(":hover")) {
            currentAwarenessState = "ghost";
            resetFadeTimer();
        }
    }
});
});

// Start in ghost mode
resetFadeTimer();


/* ==============================
   Floating box vertical drag
   ============================== */

let isDragging = false;
let startY = 0;
let startTopPercent = 70;

const $floatingBox = $("#pageFusionFloatingBox");

function getTopPercent($el) {
    return ($el.offset().top / window.innerHeight) * 100;
}

$("body").on("mousedown", "#pf_drag_handle", function (e) {

    if (!$("#main_sidebar_option_sec").is(":visible")) return;

    isDragging = true;
    startY = e.clientY;
    startTopPercent = getTopPercent($floatingBox);

    $("body").addClass("pf-dragging");

    e.preventDefault();
    e.stopPropagation();
});

let lastTop = startTopPercent;

$(document).on("mousemove", function (e) {
    if (!isDragging) return;

    const deltaY = e.clientY - startY;
    const deltaPercent = (deltaY / window.innerHeight) * 100;

    let newTop = startTopPercent + deltaPercent;

    // Clamp
    newTop = Math.max(FLOAT_MIN_PERCENT, Math.min(FLOAT_MAX_PERCENT, newTop));

    $floatingBox.css("top", newTop + "%");

    // Store latest
    lastTop = newTop;
});

$(document).on("mouseup", function () {
    if (!isDragging) return;

    isDragging = false;
    $("body").removeClass("pf-dragging");

    const finalTop = lastTop.toFixed(2) + "%";

    chrome.storage.local.set({ sidebar_icon_position_top: finalTop });
    setting.sidebar_icon_position_top = finalTop;
});

let hoverTimeout; 
let leaveTimeout;
let safetyCheckInterval;

function startSafetyCheck() {
    // Check every 1 second if the mouse has "escaped" without triggering mouseleave
    clearInterval(safetyCheckInterval);
    safetyCheckInterval = setInterval(() => {
        if ($("#main_sidebar_option_sec").is(":visible")) {
            // If mouse is NOT over the sidebar and NOT over the floating box
            if (!$("#pageFusionFloatingBox").is(":hover")) {
                forceCloseSidebar();
            }
        } else {
            clearInterval(safetyCheckInterval);
        }
    }, 1000); 
}

function forceCloseSidebar() {
    clearTimeout(hoverTimeout);
    clearTimeout(leaveTimeout);
    
    $("#main_sidebar_option_sec").hide("slide", { 
        direction: (setting.docking_style === 'left') ? 'left' : 'right' 
    }, "fast", function() {
        $("#pageFusionFloatingIcon").fadeIn(100);
        clearInterval(safetyCheckInterval);
    });
}

$(document).on("mouseenter", "#pageFusionFloatingBox", function () {
    // Dismiss onboard callout when user hovers the side menu
    var callout = document.getElementById("pnOnboardCallout");
    if (callout) {
        callout.classList.remove("pn-ob-visible");
        setTimeout(function() { callout.remove(); }, 220);
        chrome.storage.local.set({ sidebar_style_chosen: true });
        window._pnOnboardingDone = true;
    }

    // 1. Clear any existing timer to avoid double-triggers
    clearTimeout(hoverTimeout);
    clearTimeout(leaveTimeout);
    startSafetyCheck();

    // 2. Set a "Dwell Timer" (250ms is the sweet spot for intent)
    hoverTimeout = setTimeout(() => {
        $("#pageFusionFloatingIcon").hide();
        mouseDown = true;

        chrome.runtime.sendMessage({ message: "get_setting" }, function (response) {
            setting = response.setting;
            let slideDir = (setting.docking_style == 'left') ? 'left' : 'right';

            $("#main_sidebar_option_sec").stop(true, true).show("slide", { direction: slideDir }, "fast", function() {
                $(this).css("display", "flex");
                mouseDown = false;
            });
        });
    }, 250); // 250ms delay



            //  $("#closesidebar_icon_info_v12").click();
			 
			  var notes_recent_img = chrome.runtime.getURL("images/notes_recent.svg");
		var prompter_recent_img = chrome.runtime.getURL("images/prompter_recent.svg");
 
 	chrome.runtime.sendMessage({ message: "get_scripts_data" }, function (response) {

				var latest_scripts_data = response.scripts_data;
				
				latest_scripts_data.forEach(function(item,i){
						
						item.index = i;
				})
				
                latest_scripts_data = latest_scripts_data.filter(function (el,i) {
                
                    return el.trash != 1;
             
             });

				 latest_scripts_data.sort(function (a, b) {
						 if(a.updated_date==undefined)
						 {
							 a.updated_date = "Jan 1, 2000 00:00:00 pm";
						 }
						 
						 if(b.updated_date==undefined)
						 {
							 b.updated_date = "Jan 1, 2000 00:00:00 pm";
						 }
						 
					     var date_a = moment(a.updated_date).unix();
						 var date_b = moment(b.updated_date).unix();
						
                        return date_b - date_a;
                    });
				    var recent_items = "";
				
					latest_scripts_data.slice(0,5).forEach(function(item){
					
						
							// recent_items+="<div class='pageFusionRecentBoxItem' data-type='"+item.type+"' data-index='"+item.index+"' style='padding: 10px 20px 10px 20px;font-size: 13px;font-weight: 500;text-align: left;border-bottom: 1px #4F7586 solid;'><img src='"+(item.type==1 ? prompter_recent_img : notes_recent_img)+"' style='vertical-align: middle; margin-right: 10px;width: 16px;'/> "+item.title+"</div>"
					        recent_items += "<div class='pageFusionRecentBoxItem' data-type='" + item.type + "' data-index='" + item.index + "' style='padding: 10px 20px 10px 20px;font-size: 13px;font-weight: 500;text-align: left;border-bottom: 1px #4F7586 solid;'><img src='" + (item.type == 1 ? prompter_recent_img : notes_recent_img) + "' style='vertical-align: middle; margin-right: 10px;width: 16px;'/> " + (item.title === '' ? 'Untitled' : item.title) + "</div>";

						
						
					})
					
                $("#pageFusionFloatingBoxRecentScript .recentContent").html("<div id='pageFusionRecentBox'><div style='border-radius: 6px;border: 1px #729FB4 solid;background: #23353D;margin-right:10px'><div style='padding: 7px 20px 7px 20px;font-size: 14px;font-weight: 700;text-align: center;border-bottom: 1px #4F7586 solid;'>Recents</div>"+recent_items+"</div></div>");

  
                if (setting.docking_style == 'left') {
                 
                    $("#pageFusionRecentBox").css({
                       
                        "right": "0px",
                        "margin-right": "-250px"
                    });
                    
                    
                } else {
               
                    $("#pageFusionRecentBox").css({
                        "left": "0",
                        // "right": "auto",
                        "margin-left": "-250px"
                    });
                    
                }
                
                

                
            })

    //           clearTimeout(iconTimeout);
    // $icon.css("opacity", 1);
    // fadeIcon();
            
        });

$(document).on("mouseleave", "#pageFusionFloatingBox", function () {
    clearTimeout(hoverTimeout);

    // Grace period before closing
    leaveTimeout = setTimeout(() => {
        if (!mouseDown) {
            forceCloseSidebar();
        }
    }, 400);
});


function manageChatGPTAddFeature() {
    chrome.storage.local.get(['chatGPTAddEnabled'], (data) => {
        const enabled = data.chatGPTAddEnabled;

        // Remove existing icons first if feature is disabled
        if (!enabled) {
            document.querySelectorAll('.custom-icon').forEach(icon => icon.remove());
            if (window.proNotoObserver) {
                window.proNotoObserver.disconnect();
                window.proNotoObserver = null;
            }
            return;
        }

        // Feature is enabled
        appendIconToChatGPTAnswers();

        // Set up observer if not already running
        if (!window.proNotoObserver) {
            const observer = new MutationObserver(() => {
                appendIconToChatGPTAnswers();
            });
            observer.observe(document.body, { childList: true, subtree: true });
            window.proNotoObserver = observer;
        }
    });
}
// Utility function to check if an element is visible
function isElementVisible(el) {
    const rect = el.getBoundingClientRect();
    return rect.width > 0 && rect.height > 0;
}


function appendIconToChatGPTAnswers() {
    const answers = document.querySelectorAll('.markdown.prose.w-full.break-words');

    answers.forEach(answer => {
        // Skip if icon already exists
        if (answer.querySelector('.custom-icon')) return;

        // Ensure container is relative
        if (getComputedStyle(answer).position === 'static') {
            answer.style.position = 'relative';
        }

        // --- Remove placeholder images if present ---
        const placeholderImg = answer.querySelector('img[alt="Add to Pronoto"]');
        if (placeholderImg) placeholderImg.remove();

        // --- Create Pronoto icon ---
        const icon = document.createElement('img');
        icon.src = chrome.runtime.getURL('images/Pronoto-plus-add.svg');
        icon.alt = 'Add to Pronoto';
        icon.className = 'custom-icon';
        icon.style.position = 'absolute';
        icon.style.top = '3px';
        icon.style.right = '5px';
        icon.style.width = '24px';
        icon.style.height = '24px';
        icon.style.cursor = 'pointer';
        icon.style.zIndex = 1000; // high enough to be clickable but not block other UI;
        icon.style.marginRight = '-35px'; // high enough to be clickable but not block other UI;
        icon.style.marginTop = '0px'; // high enough to be clickable but not block other UI;
        // --- Create tooltip ---
        const tooltip = document.createElement('div');
        tooltip.className = 'pronoto-tooltip';
        tooltip.textContent = 'Add this to Pronoto';
        tooltip.style.position = 'absolute';
        tooltip.style.bottom = '100%';
        tooltip.style.right = '0';
        tooltip.style.padding = '4px 6px';
        tooltip.style.backgroundColor = 'rgba(0,0,0,0.8)';
        tooltip.style.color = 'white';
        tooltip.style.borderRadius = '4px';
        tooltip.style.fontSize = '12px';
        tooltip.style.whiteSpace = 'nowrap';
        tooltip.style.visibility = 'hidden';
        tooltip.style.opacity = '0';
        tooltip.style.transition = 'opacity 0.2s ease';

        icon.appendChild(tooltip);
        answer.appendChild(icon);

        // --- Hover tooltip ---
        icon.addEventListener('mouseenter', () => {
            tooltip.style.visibility = 'visible';
            tooltip.style.opacity = '1';
        });
        icon.addEventListener('mouseleave', () => {
            tooltip.style.visibility = 'hidden';
            tooltip.style.opacity = '0';
        });

        // --- Click to add content ---
        icon.addEventListener('click', () => {
            const clone = answer.cloneNode(true);
            const internalTooltip = clone.querySelector('.pronoto-tooltip');
            if (internalTooltip) internalTooltip.remove();

            const selectedHTML = clone.innerHTML;
            const cleanedHTML = cleanSelectedHTML(selectedHTML);
            addSelectedTextToPageFusion(cleanedHTML, "selected");
        });
    });
}




// --- Clean the HTML for Pronoto ---
function cleanSelectedHTML(text) {
    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = text;

    // Remove icons and tooltips
    const unwantedImgs = tempDiv.querySelectorAll('img[alt="Text Note Icon"], img[alt="Add to Pronoto"]');
    unwantedImgs.forEach(img => img.remove());

    const tooltips = tempDiv.querySelectorAll('.tooltip, .pronoto-tooltip');
    tooltips.forEach(t => t.remove());

    // Remove empty paragraphs
    tempDiv.querySelectorAll('p').forEach(p => {
        if (p.innerHTML.trim() === '') p.remove();
    });

    return tempDiv.innerHTML;
}


// Initial check and setup
manageChatGPTAddFeature();

// Listen for changes to the feature state in storage (e.g., feature toggle)
chrome.storage.onChanged.addListener((changes) => {
    if (changes.chatGPTAddEnabled) {
        manageChatGPTAddFeature();
    }
});


        // $("#pageFusionFloatingBox").draggable({
            
        //     containment: "window",
        //     handle: "#sidebar_drag",
        //     axis: "y",
        //     start: function (event, ui) {
                

        //         $("#pageFusionFloatingBox").css("left", "unset");
        //     },
        //     stop: function (event, ui) {
               
        //         $("#pageFusionFloatingBox").css("left", "unset");

        //         setting.sidebar_icon_position_top = $(this).css("top");

        //         chrome.runtime.sendMessage({ message: "save_setting", setting: setting }, function (response) {

        //         })



        //     }
        // });

   

    }
}





$("body").on("mouseenter", "#pageFusionFloatingBoxCross", function () {
    $(this).css("opacity", "1");
}).on("mouseleave", "#pageFusionFloatingBoxCross", function () {
    $(this).css("opacity", "1");
});

$("body").on("click", "#pageFusionFloatingBoxCross", function () {
    sendGoogleAnalyticEvent('side_Settings_click');
    $("#main_sidebar_option_sec").hide();
    showSideIconSettingsModal();
})



$(document).mouseup(function (e) {
    var container = $("#pageFusionDisableBox");

    if (!container.is(e.target) && container.has(e.target).length === 0) {
        $("#pageFusionDisableBox").hide();
        $("#pageFusionDisableBoxBackdrop").hide();
        
    }
});



chrome.runtime.onMessage.addListener(function (request, sender, sendResponse) {
    if (request.action === 'bookmark_this_page') {
        sendGoogleAnalyticEvent('side_web_link_click');
        var bmDate = pnFormatDate();
        var bmDomain = '';
        try { bmDomain = new URL(location.href).hostname.replace(/^www\./, ''); } catch(e) { bmDomain = location.href; }
        var linkDetails = "<p><strong>" + page_title + "</strong></p>" +
            "<p>🔗 <a href='" + location.href + "' target='_blank'>" + location.href + "</a></p>" +
            "<p>🌐 " + bmDomain + "</p>" +
            "<p style='font-size:11px;color:#888;'>Saved on " + bmDate + "</p>";
        chrome.runtime.sendMessage({
            message: 'save_capture_silent',
            note: {
                id: crypto.randomUUID(),
                type: 2,
                title: page_title,
                description: linkDetails,
                updated_date: bmDate,
                updated_at: Date.now(),
                note_type: 2,
                web_link: location.href
            },
            toastMsg: 'Bookmark saved!'
        });
    } else if (request.action === 'show_capture_toast') {
        _pronotoShowImageToast(request.message);
    } else if (request.action === 'show_space_card') {
        _pronotoShowSpaceCard(request.noteId, request.folders || [], request.activeSpace || null, request.captureType || 'Saved!');
    } else if (request.action === 'text_image_capture') {
        window._pnCaptureSource = 'contextmenu';
        enable_web_capture = true;
        web_capture_notification = true;
        web_capture_note = true;
        var notifyIcon = chrome.runtime.getURL("images/notify.svg");
        $("body").append("<div class='pageFusionNotification' style='position: fixed;bottom: 20px;background: #000000;border-radius: 8px;width: fit-content;left: 0;right: 0;margin-left: auto;margin-right: auto;padding: 10px;text-align: center;z-index:99999999999999999999999;color:#fff;font-size: 16px;'>Hover & Click to grab a text snippet or select manually. Press Esc to cancel.</div>")
                    
        e.stopPropagation();
    } else if (request.action === 'ai_buddy_float') {
        chrome.storage.local.set({ aiPopupTriggered: true }, function() {
        });
        
        // Show the AI popup
        // showPopoutScript(undefined, "ai");

            chrome.storage.local.get(['aiIsMaximized'], function(result) {
        const isMaximizedState = result.aiIsMaximized; 

        if (isMaximizedState === true) {
            // Full Screen Mode
            showPopoutScript_maximize(undefined, "ai");
            
        } else {
            // Sidebar/Default Mode
            showPopoutScript(undefined, "ai");
        }
        
        sendGoogleAnalyticEvent('Noto_Pulse_Side_Click');
    });

        // $("#pageFusionDisableBoxBackdrop").show();
    } else if (request.action === 'take_screenshot') {
        window._pnCaptureSource = 'contextmenu';
    }
    else if (request.action === 'take_screenshot_fullscreen') {
        window._pnCaptureSource = 'contextmenu';
    }
});



$("body").on("click", "#pageFusionFloatingBoxQuickNote", function () {
	showPopoutScript(undefined,"n");
    sendGoogleAnalyticEvent('side_quick_note_button_click');
})

$("body").on("click", "#pageFusionFloatingBoxAskAI", function () {
    chrome.storage.local.set({ aiPopupTriggered: true }, function() {});

    chrome.storage.local.get(['aiIsMaximized'], function(result) {
        const isMaximizedState = result.aiIsMaximized; 

        if (isMaximizedState === true) {
            // Full Screen Mode
            showPopoutScript_maximize(undefined, "ai");
            
        } else {
            // Sidebar/Default Mode
            showPopoutScript(undefined, "ai");
        }
        
        sendGoogleAnalyticEvent('Noto_Pulse_Side_Click');
    });
});
const MSP_109 = 50; // Monthly screenshot limit for free users

// Function to show notification
function showNotification(message, duration = 6000) {
    const notification = $(`
        <div class="notification_session">
            ${message}
        </div>
    `).appendTo("body");

    setTimeout(() => {
        notification.fadeOut(() => {
            notification.remove();
        });
    }, duration);
}

// Function to handle screenshot capture
function handleScreenshotCapture() {
    chrome.storage.local.get(['memnav_1008', 'screenshot_count_1', 'last_screenshot_reset_date'], function (result) {
        const memnav_908 = result.memnav_1008 || 'FLP_108';
        const lastResetDate = result.last_screenshot_reset_date || new Date(0).toLocaleString('default', { month: 'long', year: 'numeric' });
        const currentMonth = new Date().toLocaleString('default', { month: 'long', year: 'numeric' });
        let screenshotCount = result.screenshot_count_1 || 0;

        // Reset screenshot count if the month has changed
        if (currentMonth !== lastResetDate) {
            screenshotCount = 0; // Reset count
            chrome.storage.local.set({ 
                'screenshot_count_1': screenshotCount,
                'last_screenshot_reset_date': currentMonth 
            });
        }

        if ((memnav_908 === 'FLP_108' || memnav_908 === 'ptp_520') && screenshotCount >= MSP_109) {
            showNotification(`You've reached your monthly limit of ${MSP_109} screenshots. Upgrade now for unlimited screenshots!`);
            return;
        }

        // Increment screenshot count and store it
        screenshotCount++;
        chrome.storage.local.set({ 'screenshot_count_1': screenshotCount });

        // Your screenshot capture logic
        chrome.runtime.sendMessage({ message: 'start_capture' }, (res) => {});
        setTimeout(function () {
            // $("body").append("<div class='pageFusionNotification' style='position: fixed;bottom: 20px;background: #000000;border-radius: 8px;width: fit-content;left: 0;right: 0;margin-left: auto;margin-right: auto;padding: 10px;text-align: center;z-index:99999999999999999999999;color:#fff;font-size: 16px;'>Capture Selected Portion or Press <u>Enter</u> to Capture Entire Screen. Esc to cancel.</div>");
        }, 500);
    });
}

// // Utility function to handle screenshot logic
// function handleScreenshot(requestAction, showNotificationMessage) {
//     const currentMonth = new Date().toLocaleString('default', { month: 'long', year: 'numeric' });

//     chrome.storage.local.get(['memnav_1008', 'last_screenshot_reset_date', 'screenshot_count_1'], function(result) {
//         const memnav_908 = result.memnav_1008 || 'FLP_108';
//         const lastResetDate = result.last_screenshot_reset_date || new Date(0).toLocaleString('default', { month: 'long', year: 'numeric' });
//         let screenshotCount = result.screenshot_count_1 || 0;

//         if (currentMonth !== lastResetDate) {
//             screenshotCount = 0; // Reset count
//             chrome.storage.local.set({
//                 'last_screenshot_reset_date': currentMonth,
//                 'screenshot_count_1': screenshotCount
//             });
//         }

//         if (memnav_908 === 'FLP_108' && screenshotCount >= MSP_109) {
//             showNotification(`You have reached your monthly limit of ${MSP_109} screenshots. Your screenshots will reset at the start of next month.`);
//             return;
//         }

//         chrome.runtime.sendMessage({ message: requestAction }, () => {});

//         setTimeout(() => {
//             capture_screen_shot = true;

//             if (showNotificationMessage) {
//                 $("body").append("<div class='pageFusionNotification' style='position: fixed;bottom: 20px;background: #000000;border-radius: 8px;width: fit-content;left: 0;right: 0;margin-left: auto;margin-right: auto;padding: 10px;text-align: center;z-index:99999999999999999999999;color:#fff;font-size: 16px;'>Capture Selected Portion or Press <u>Enter</u> to Capture Entire Screen. Esc to cancel.</div>");
//             }

//             screenshotCount++;
//             chrome.storage.local.set({ 'screenshot_count_1': screenshotCount });

//             if (memnav_908 === 'FLP_108') {
//                 if (screenshotCount === MSP_109 - 1) {
//                     showNotification(`You have 1 more free screenshot for this month.`);
//                 } else if (screenshotCount === MSP_109) {
//                     showNotification(`You've reached your monthly limit of ${MSP_109} screenshots.`);
//                 }
//             }
//         }, 500);
//     });
// }

// // Listener for chrome.runtime messages
// chrome.runtime.onMessage.addListener(function (request, sender, sendResponse) {
//     if (request.action === 'take_screenshot_fullscreen') {
//         handleScreenshot('viewport_capture', false);
//     } else if (request.action === 'take_screenshot') {
//         handleScreenshot('start_capture', true);
//     }
// });

// Utility function to handle screenshot logic
function handleScreenshot(requestAction, showNotificationMessage) {
    const currentMonth = new Date().toLocaleString('default', { month: 'long', year: 'numeric' });
     $("#main_sidebar_option_sec").hide();
				  $("#pageFusionFloatingIcon").hide();

    chrome.storage.local.get(['memnav_1008', 'last_screenshot_reset_date', 'screenshot_count_1'], function(result) {
        const memnav_908 = result.memnav_1008 || 'FLP_108';
        const lastResetDate = result.last_screenshot_reset_date || new Date(0).toLocaleString('default', { month: 'long', year: 'numeric' });
        let screenshotCount = result.screenshot_count_1 || 0;

        if (currentMonth !== lastResetDate) {
            screenshotCount = 0; // Reset count
            chrome.storage.local.set({
                'last_screenshot_reset_date': currentMonth,
                'screenshot_count_1': screenshotCount
            });
        }

        if ((memnav_908 === 'FLP_108' || memnav_908 === 'ptp_520') && screenshotCount >= MSP_109) {
            showNotification(`You have reached your monthly limit of ${MSP_109} screenshots. Your screenshots will reset at the start of next month.`);
            return;
        }

        // Introduce a delay for viewport capture
        const delay = requestAction === 'viewport_capture' ? 100 : 0;

        setTimeout(() => {
            chrome.runtime.sendMessage({ message: requestAction }, () => {});

            capture_screen_shot = true;

            if (showNotificationMessage) {
                // $("body").append("<div class='pageFusionNotification' style='position: fixed;bottom: 20px;background: #000000;border-radius: 8px;width: fit-content;left: 0;right: 0;margin-left: auto;margin-right: auto;padding: 10px;text-align: center;z-index:99999999999999999999999;color:#fff;font-size: 16px;'>Capture Selected Portion or Press <u>Enter</u> to Capture Entire Screen. Esc to cancel.</div>");
            }

            screenshotCount++;
            chrome.storage.local.set({ 'screenshot_count_1': screenshotCount });

            if (memnav_908 === 'FLP_108' || memnav_908 === 'ptp_520') {
                if (screenshotCount === MSP_109 - 2) {
                    showNotification(`You have 2 more free screenshot for this month.`);
                } else if (screenshotCount === MSP_109) {
                    showNotification(`You've reached your monthly limit of ${MSP_109} screenshots.`);
                }
            }

            setTimeout(() => {
                $("#pageFusionFloatingIcon").show();
                // $("#main_sidebar_option_sec").show(); // Optional: Show the options bar if it was hidden
                // Note: The options bar might need to be hidden again if it's not supposed to be visible by default.
            }, 2000);

        }, delay);
    });
 
				
}

// Listener for chrome.runtime messages
chrome.runtime.onMessage.addListener(function (request, sender, sendResponse) {
    if (request.action === 'take_screenshot_fullscreen') {
        handleScreenshot('viewport_capture', false);
       
    } else if (request.action === 'take_screenshot') {
        handleScreenshot('start_capture', true);
       
    }
    
				
});




// Listener for button click
// Listener for button click
$("body").on("click", "#pageFusionFloatingBoxOneClickScreenshot", function () {
    window._pnCaptureSource = 'icon';
    // HIDE ELEMENTS HERE
    $("#main_sidebar_option_sec").hide();
    $("#pageFusionFloatingIcon").hide();

    setTimeout(() => {
        handleScreenshot('viewport_capture', false);
    }, 200);

    // --- FIX: Ensure a fallback restore if the handleScreenshot path fails ---
    // If the icon is hidden in handleScreenshot, this is redundant but harmless 
    // and helps ensure the icon reappears if the handleScreenshot function is revised.
    setTimeout(() => {
         $("#pageFusionFloatingIcon").show();
    }, 2000);
    // ------------------------------------------------------------------------
});

$("body").on("click", "#pageFusionFloatingBoxAddScreenshot", function () {
    window._pnCaptureSource = 'icon';
    handleScreenshot('start_capture', true);
});


$("body").on("click", "#pageFusionFloatingBoxPrompterScript", function () {
    sendGoogleAnalyticEvent('side_prompter_click');
	  var request = { selectedType: 1 };
       
	  request.add = true;

      showPagefusionPopup(request);
})

// // $("body").on$("#pageFusionFloatingBoxAskAI").click(() => {
//     $("body").on("click", "#pageFusionFloatingBoxAskAI", function () {
//         sendGoogleAnalyticEvent('side_ask_ai_click');
//     // Set the flag indicating that the popup is opened by the AI button
//     chrome.storage.local.set({ aiPopupTriggered: true }, function() {
//     });
//     $("#pageFusionDisableBoxBackdrop").show();
//     // Show the AI popup
//     showPopoutScript(undefined, "ai");
// });


$("body").on("click", "#pageFusionFloatingBoxAddWebLink", function () {
    sendGoogleAnalyticEvent('side_web_link_click');
    var bmDate = pnFormatDate();
    var bmDomain = '';
    try { bmDomain = new URL(location.href).hostname.replace(/^www\./, ''); } catch(e) { bmDomain = location.href; }
    var linkDetails = "<p><strong>" + page_title + "</strong></p>" +
        "<p>🔗 <a href='" + location.href + "' target='_blank'>" + location.href + "</a></p>" +
        "<p>🌐 " + bmDomain + "</p>" +
        "<p style='font-size:11px;color:#888;'>Saved on " + bmDate + "</p>";
    chrome.runtime.sendMessage({
        message: 'save_capture_silent',
        note: { id: crypto.randomUUID(), type: 2, title: page_title, description: linkDetails, updated_date: bmDate, updated_at: Date.now(), note_type: 2, web_link: location.href },
        toastMsg: 'Bookmark saved!'
    });
})

$("body").on("click", "#pageFusionFloatingBoxSmartWebSelect", function (e) {
	e.preventDefault();
	window._pnCaptureSource = 'icon';
	enable_web_capture = true;
	web_capture_notification = true;
	web_capture_note = true;
	var notifyIcon = chrome.runtime.getURL("images/notify.svg");
    $("body").append("<div class='pageFusionNotification' style='position: fixed;bottom: 20px;background: #000000;border-radius: 8px;width: fit-content;left: 0;right: 0;margin-left: auto;margin-right: auto;padding: 10px;text-align: center;z-index:99999999999999999999999;color:#fff;font-size: 16px;'>Hover & Click to grab a text snippet or select manually. Press Esc to cancel.</div>")
				
	e.stopPropagation();
})

$("body").on("click", "#pageFusionFloatingBoxShowSidepanel", function () {
    window._pnSidepanelOpened = true;

    if ($("#pageFusionPanelContainer").length > 0) {
        // $("#pageFusionPanelContainer").show("slide", { direction: "right" }, "fast");

        chrome.runtime.sendMessage({ message: "get_setting" }, function (response) {
            setting = response.setting;
            if (setting.docking_style == 'left') {
                $("#pageFusionPanelContainer").show("slide", { direction: 'left'}, "fast");
            }
            else if 
            (setting.docking_style == 'right') {
                $("#pageFusionPanelContainer").show("slide", { direction: 'right'}, "fast");
            }
        })

    }
    else {

        var request = { selectedType: 2 };
        if (setting.edit_script_id != "" && setting.edit_script_id != undefined) {
            request.edit = true;
            request.edit_id = setting.edit_script_id;
            request.selectedType = setting.selected_type;

        }

        showPagefusionPopup(request);
        $("#pageFusionPanelContainer").hide();
        setTimeout(function () {
            // $("#pageFusionPanelContainer").show("slide", { direction: "right" }, "fast");
            chrome.runtime.sendMessage({ message: "get_setting" }, function (response) {
                setting = response.setting;
                if (setting.docking_style == 'left') {
                    $("#pageFusionPanelContainer").show("slide", { direction: 'left'}, "fast");
                }
                else if 
                (setting.docking_style == 'right') {
                    $("#pageFusionPanelContainer").show("slide", { direction: 'right'}, "fast");
                }
            })

        }, 500);

    }
    $("#pageFusionFloatingBox").remove();

})

// $("body").on("click", "#closesidebar_icon_info_v12", function () {
// 	$("#sidebar_icon_info_v12").remove();
	
// 	setting.sidebar_icon_info_v12 = true;

// 		chrome.runtime.sendMessage({ message: "save_setting", setting: setting }, function (response) {

// 	})
// })


document.onkeydown = function (e) {
    switch (e.which) {
        case 38: // up
            chrome.runtime.sendMessage({ message: "prompter_speed_control", type: '1' }, function (response) {

            });
            break;


        case 40: // down
            chrome.runtime.sendMessage({ message: "prompter_speed_control", type: '2' }, function (response) {

            });
            break;

        default: return; // exit this handler for other keys
    }
    e.preventDefault(); // prevent the default action (scroll / move caret)
};




var storedSelectedText = "";
document.addEventListener("mouseup", function (event) {
    setTimeout(() => {
        var selection = window.getSelection();
        var selectedText = selection.toString().trim();
        var selectedHTML = "";
        let fusionIcon = document.getElementById("pageFusionSelectonIcon");
        let languageMenu = document.getElementById("languageSelect");

        
        if (selection.rangeCount > 0) {
            var range = selection.getRangeAt(0);
            var clonedRange = range.cloneContents();
            var div = document.createElement("div");
            div.appendChild(clonedRange);
            selectedHTML = div.innerHTML;
        }

        storedSelectedText = selectedText;

        var selectedWords = selectedText.split(" ");
        if (setting.smart_selection === true && enable_web_capture === false) {
            if (selectedText.length > 0) {
                if (selectedText.length < 5000 && selectedWords.length >= 10 && selectedText.length >= 20) {

                    
                    if (!document.getElementById("pageFusionSelectonIcon")) {
                        var selectonCopyIcon = chrome.runtime.getURL("images/web_copy.svg");
                        var selectonNoteIcon = chrome.runtime.getURL("images/web_note.svg");
                        var selectonAIIcon_summary = chrome.runtime.getURL("images/web_summary.svg");
                        var selectonAIIcon_rewrite = chrome.runtime.getURL("images/web_rewrite.svg");
                        var selectonAIIcon_explain = chrome.runtime.getURL("images/web_explain.svg");
                        var selectonAIIcon_deepdive = chrome.runtime.getURL("images/web_deepdive.svg");
var selectonAIIcon_translate = chrome.runtime.getURL("images/web_translate.svg");
var selectonAIIcon_chat = chrome.runtime.getURL("images/web_chat.svg");
                        var selectonAIIcon = chrome.runtime.getURL("images/web_summary.svg");
                        var arrowIcon = chrome.runtime.getURL("images/web_arrow.svg"); // Changed to up arrow for pop-up
                        var arrowIcon_1 = chrome.runtime.getURL("images/arrow-down.svg"); // Not used

                        var closeIcon = chrome.runtime.getURL("images/web_cross.svg");

                        var icon = document.createElement("div");
                        icon.id = "pageFusionSelectonIcon";
                           const selection = window.getSelection();
    const range = selection.getRangeAt(0);
    const rect = range.getBoundingClientRect();
const bottomOffset = 20; // Distance from the bottom of the screen
                        const rightOffset = 30; // Distance from the right of the screen


                        icon.innerHTML = `
                            <style>
                                                    #pageFusionSelectonIcon {
                                position: fixed; /* Keep it fixed to the screen */
                                
                                /* Keep these for bottom-right corner positioning (based on your previous request) */
                                bottom: ${bottomOffset}px; 
                                right: ${rightOffset}px; 
                                top: auto; 
                                left: auto; 
                                
                                cursor: pointer;
                                background: #1d293d; /* Dark background color (Black/Dark Blue) */
                                padding: 13px;
                                padding-left:15px;
                                border-radius: 12px;
                                display: flex;
                                align-items: center;
                                gap: 8px; 
                                z-index: 10000;
                            
                                /* --- ENHANCED DESIGN CHANGES BELOW --- */
                                
                                /* 1. Enhanced Box Shadow for modern "lift" */
                                box-shadow: 
                                    rgba(29, 41, 61, 0.3) 0px 20px 40px, /* Large, soft main shadow */
                                    rgba(255, 255, 255, 0.1) 0px 0px 0px 1px; /* Subtle white border/ring */
                                
                                /* 2. Remove the old border property as the box-shadow now handles the edge */
                                border: none; /* Removed: border: 1px solid #e4e4e7; */

                            }
                                .pageFusionSelectonItem {
                                    /* Added position: relative for language dropdown anchoring */
                                    position: relative; 
                                    display: flex;
                                    align-items: center;
                                    padding: 5px 8px;
                                    border-radius: 6px;
                                    transition: background 0.2s;
                                    cursor: pointer;
                                
                                }

                                .custom-tooltip {
    /* Tooltip styling */
    position: absolute;
    bottom: calc(100% + 20px); /* Position it above the button */
    left: 50%;
    transform: translateX(-50%); /* Center horizontally */
    
    background-color: #333;
    color: #fff;
    padding: 4px 8px;
    border-radius: 3px;
    font-size: 13px;
    white-space: nowrap;
    z-index: 10002; /* Ensure it's on top of everything */
    pointer-events: none; /* Allows clicks to pass through to the element below */
    
    /* Hidden by default */
    display: none; 
}

                                .pageFusionSelectonItem:hover {
                                    background: #ccc;
                                }
                                .selection-icon {
                                    width: 19px;
                                    height: 19px;
                                    margin-bottom:0rem !important;
                                }
                                .title_pagefusion_select {
                                    font-size: 13px;
                                    margin-left: 6px;
                                    color: #09090B; /* Changed to dark for visibility on white bar */
                                      font-family: "Inter", system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Noto Sans", Ubuntu, Cantarell, "Helvetica Neue", Oxygen, "Open Sans", sans-serif;

                                }
                                /* REMOVED: dropdown-container, dropdown-trigger, dropdown-menu styles */
                                
                                .ai-dropdown-item {
                                 /* Removed padding/styles as these are now applied to the .pageFusionSelectonItem parent */
                                 /* Kept for linking JS events */
                                    cursor: pointer;
                                }
                                
                                
                                /* --- TRANSLATE SPECIFIC STYLES --- */
                                /* Language dropdown is hidden by default */
                                .language-select {
                                    display: none;
                                    position: absolute;
                                    /* Positioning to pop up above the Translate item */
                                    bottom: 100%; /* Position above the parent item */
                                    right: 0; /* Align to the right of the parent item */
                                    
                                    background: #fff;
                                    border-radius: 6px;
                                    padding: 5px;
                                    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.5);
                                    z-index: 10001; /* Must be higher than bar's z-index */
                                    width: 120px !important;
                                    max-height: calc(215px - 20px) !important;
                                    overflow-y: auto;
                                    padding-bottom: 10px;
                                }
                                
                                /* Show language-select instantly on hover of the parent item */
                                .pageFusionSelectonItem.translate-item:hover .language-select {
                                    display: block; 
                                }

                                /* Style for the up arrow */
                                .translate-arrow {
                                    width: 10px;
                                    height: 10px;
                                    margin-left: 5px;
                                    transition: transform 0.2s;
                                }
                                /* Rotate arrow on hover */
                                .pageFusionSelectonItem.translate-item:hover .translate-arrow {
                                    transform: rotate(180deg); 
                                }
                                
                                .language-option {
                                    padding: 8px 10px;
                                    cursor: pointer;
                                    color: #09090B;
                                    font-size: 13px;
                                    transition: background 0.2s;
                                }
                                .language-option:hover {
                                    background: #ccc;
                                }

                                .close-icon {
                                    width: 17px !important; 
                                    height: 17px !important; 
                                    margin-bottom:0rem !important;
                                      cursor: pointer;
                                      transition: background 0.2s;
                                }
                                .close-icon:hover {
                                    background: #ff4d4d;
                                }
                            </style>
                            
                       
                            <div class='pageFusionSelectonItem' data-action='Note' title='Add to Note'>
                                <img src='${selectonNoteIcon}' id='pageFusionSelectonNoteIcon' class='selection-icon' />
                            </div>
                            
                            <div class='pageFusionSelectonItem ai-dropdown-item' data-action='Summarize' title='Quick Summary'>
                                <img src='${selectonAIIcon_summary}' id='pageFusionSelectonAIIcon_Summarize' class='selection-icon' />
                            </div>

                            <div class='pageFusionSelectonItem ai-dropdown-item' data-action='Rewrite' title='Rephrase for Clarity'>
                                <img src='${selectonAIIcon_rewrite}' id='pageFusionSelectonAIIcon_Rewrite' class='selection-icon' />
                            </div>

                            <div class='pageFusionSelectonItem ai-dropdown-item' data-action='Explain' title="Explain Like I'm 10">                                
                            <img src='${selectonAIIcon_explain}' id='pageFusionSelectonAIIcon_Explain' class='selection-icon' />
                                                        
                                                        </div>

                                                           <div class='pageFusionSelectonItem ai-dropdown-item' data-action='Deep Dive' title='Deep Dive'>
                                <img src='${selectonAIIcon_deepdive}' id='pageFusionSelectonAIIcon_DeepDive' class='selection-icon' />
                            </div>
                                   
                            <div class='pageFusionSelectonItem ai-dropdown-item' data-action='Ask Anything' title='Chat with AI'>
                                <img src='${selectonAIIcon_chat}' id='pageFusionSelectonAIIcon_Ask' class='selection-icon' />
                            </div>
              
                         
                            <div class='pageFusionSelectonItem' data-action='Close' title='Disable Web Actions'>
                                <img src='${closeIcon}' id='pageFusionCloseIcon' class='close-icon' />
                            </div>
                        `;


                        

                        document.body.appendChild(icon);

                        document.querySelectorAll(".pageFusionSelectonItem").forEach(item => {
    // Read the text from the title attribute
    const tooltipText = item.getAttribute('title');
    if (!tooltipText) return; // Skip if no title/tooltip text exists

    let tooltip;

    item.addEventListener("mouseover", function() {
        // Create tooltip element instantly
        tooltip = document.createElement("div");
        tooltip.className = "custom-tooltip";
        tooltip.textContent = tooltipText;
        this.appendChild(tooltip);
        
        // Show instantly
        tooltip.style.display = 'block'; 
    });

    item.addEventListener("mouseout", function() {
        // Remove tooltip instantly
        if (tooltip) {
            tooltip.remove();
            tooltip = null;
        }
    });

    // Prevent default browser tooltip from showing up
    item.setAttribute('title', ''); 
});
             
                        // --- UPDATED JAVASCRIPT LOGIC ---
                        
                        // NOTE: Removed all old listeners (translateArrow, aiDropdownTrigger, etc.)
                        
                        // 1. Language Select Click Handler (Retained for functionality)
                   

                    }
                }
            } else {
                // ... (Existing removal logic remains the same) ...
                if (fusionIcon) {
                    if (!fusionIcon.contains(event.target)) {
                        fusionIcon.style.display = "none";  
                        
                        setTimeout(() => {
                            fusionIcon?.remove();
                        }, 100);
                    }
                }
            }
        }
    }, 50);
});

document.addEventListener("mouseup", function () {
    let selectedText = window.getSelection().toString().trim();

    if (selectedText.length > 0) {
        localStorage.setItem("storedSelectedText", selectedText);
    }
});
$("body").on("click", "#pageFusionSelectonAIIcon, #pageFusionSelectonAIArrow", function (event) {
    event.stopPropagation(); // Prevents document click from closing it immediately
    $("#aiDropdownMenu").toggle();
});



$("body").on("mousedown", ".ai-dropdown-item", async function (event) {
    if ($(event.target).closest("#translateArrow,#languageSelect").length) return; // Prevents language dropdown issues
    
    // sendGoogleAnalyticEvent('smart_selection_AI');
    event.stopPropagation(); // Prevent closing dropdown immediately

    let action = $(this).data("action");
    let selectedText = localStorage.getItem("storedSelectedText") || window.getSelection().toString().trim();


    if (action === "Translate") {
        // Fetch selected language for Translate action asynchronously
        selectedText = await new Promise((resolve) => {
            chrome.storage.local.get(["selectedLanguage"], function (result) {
                resolve(`Translate to ${result.selectedLanguage || "en"} : ${selectedText}`);
            });
        });
    } else if (action !== "Ask Anything") {
        selectedText = action + " : " + selectedText;
    }

    // Hide dropdown immediately
    $("#aiDropdownMenu").hide();
    $("#pageFusionSelectonIcon").remove();

    if (!selectedText) return; // Exit if no valid text selected

    if ($("#pageFusionPanelContainer").length === 0) {
        let request = { selectedType: 3, add: false, ask_ai: true, action, selected_text: selectedText };

        showPagefusionPopup(request);
        window.getSelection().empty();

        setTimeout(() => {
            chrome.runtime.sendMessage({ message: "smart_select_ai_note", action, selectedText });
        }, 1500);
    } else {
        chrome.runtime.sendMessage({ message: "open_ask_ai" });

        setTimeout(() => {
            chrome.runtime.sendMessage({ message: "smart_select_ai_note", action, selectedText });
        }, 1500);

        window.getSelection().empty();

        // Retrieve settings & adjust panel positioning
        chrome.runtime.sendMessage({ message: "get_setting" }, function (response) {
            if (response.setting?.docking_style === "left") {
                $("#pageFusionPanelContainer").show("slide", { direction: "left" }, "fast");
            } else {
                $("#pageFusionPanelContainer").show("slide", { direction: "right" }, "fast");
            }
        });
    }
});



// $("body").on("click", "#pageFusionCloseIcon", function (event) {
//     sendGoogleAnalyticEvent('smart_selection_close');
//     event.stopPropagation();

//     // Disable smart selection setting
//     setting.smart_selection = false;

//     chrome.runtime.sendMessage({ message: "save_setting", setting: setting });

//     // Save the updated state in local storage
//     // chrome.storage.local.set({ smartSelectionEnabled: false });

//     // Send message to popup and background to update UI
//     // chrome.runtime.sendMessage({ action: "disable_smart_selection" });

//     // Show the disable message
//     var modalHtml = `
//         <div id="quickActionDisabledMessage" class="modal-container_1">
//             <div class="modal-content_1">
//                 <span class="modal-text_1">Quick actions have been disabled. Enable anytime in settings.</span>
//                 <button id="closeMessageBtn" class="close-btn">Close</button>
//             </div>
//         </div>
//     `;
//     $("body").append(modalHtml);

//     $("body").on("click", "#closeMessageBtn", function () {
//         $("#quickActionDisabledMessage").hide();
//     });

//     $("#pageFusionSelectonIcon").remove();
// });
$("body").on("click", "#pageFusionCloseIcon", function (event) {
    event.stopPropagation();

    // 1. Hide the main selection icon immediately (UX cleanup)
    $("#pageFusionSelectonIcon").remove();

    // 2. Define the modal HTML with Confirm and Cancel buttons
    var modalHtml = `
        <div id="confirmCancelModal" class="modal-container_1">
            <div class="modal-content_1">
                <span class="modal-text_1">Are you sure you want to disable Web Actions?</span>
                <div class="button-group">
                    <button id="cancelDisableBtn" class="cancel-btn">Cancel</button>
                    <button id="confirmDisableBtn" class="confirm-btn">Confirm</button>
                </div>
            </div>
        </div>
    `;
    $("body").append(modalHtml);

    const $modal = $("#confirmCancelModal");

    // --- BUTTON HANDLERS ---

    // 3. Cancel Button Handler: Just hide the message.
    $("body").on("click", "#cancelDisableBtn", function () {
        $modal.remove(); // Hide and remove the modal from the DOM
        // NOTE: The main icon is already removed, this just hides the message.
    });

    // 4. Confirm Button Handler: Proceed with disabling the feature.
    $("body").on("click", "#confirmDisableBtn", function () {
        // Log Analytic Event
        sendGoogleAnalyticEvent('smart_selection_close');

        // Disable smart selection setting (The original action)
        setting.smart_selection = false;
        chrome.runtime.sendMessage({ message: "save_setting", setting: setting });

        // Change the modal content to the "Disabled" confirmation message
        $modal.find('.modal-text_1').text('Web actions have been disabled. Enable anytime in settings.');
        
        // Replace Confirm/Cancel buttons with a single Close button
        $modal.find('.button-group').html('<button id="closeMessageBtn" class="close-btn">Close</button>');
        
        // Re-attach listener for the new Close button
        $("body").on("click", "#closeMessageBtn", function () {
            $modal.remove();
        });
        
        // Since $("#pageFusionSelectonIcon").remove(); ran at the start, no need to remove it again.
        $("#pageFusionSelectonIcon").remove();
    });
});


$("body").on("click","img", function (event) {
	if(enable_web_capture==true){
		
		var src = event.target.src;
		
		var imgData = encodeURI('<img src="'+src+'" style="max-width:350px"/>');
        addSelectedTextToPageFusion(imgData,"smart");
        enable_web_capture = false;
		web_capture_note = false;
		$(".pageFusionNotification").remove();
	}
})

// document.addEventListener("selectionchange", () => {
//     $("#pageFusionSelectonIcon").remove();
// });



// })

// Handle click event for the "Add to Pronoto" option
chrome.runtime.onMessage.addListener(function (request, sender, sendResponse) {
    if (request.action === 'addToProNoto') {
        window._pnCaptureSource = 'contextmenu';
        // Remove the Pronoto shortcuts
        $("#pageFusionSelectonIcon").remove();

        // Add selected text to Pronoto
        const selectedText = window.getSelection().toString().trim();
        const selection = window.getSelection();
        if (selection.rangeCount > 0) {
            const range = selection.getRangeAt(0);
            const clonedRange = range.cloneContents();
            const div = document.createElement('div');
            div.appendChild(clonedRange);
            const selectedHTML = div.innerHTML;
            // addSelectedTextToPageFusion(selectedText, "selected");
            addSelectedTextToPageFusion(selectedHTML, "selected");

        }
    }

    if (request.action === 'addImageToProNoto') {
        var imgSrc = request.src;
        if (!imgSrc) return;

        var iframe = document.getElementById('pageFusionPanel');
        if (iframe) {
            // Panel already loaded — postMessage silently; popup.js handles the nudge
            iframe.contentWindow.postMessage({ type: 'pronoto_image_silent', src: imgSrc }, '*');
        } else {
            // Panel not loaded — route through background.js (handles save + sync + space card)
            chrome.runtime.sendMessage({
                message: 'save_capture_silent',
                note: {
                    type: 2,
                    title: document.title || 'Untitled',
                    description: '<p><img src="' + imgSrc + '" style="max-width:100%;border-radius:4px;"></p>',
                    updated_at: Date.now(),
                    note_type: 4,
                    web_link: location.href || ''
                },
                toastMsg: 'Image saved!'
            });
        }
    }
});

function _pronotoShowImageToast(msg) {
    var existing = document.getElementById('_pronotoImgToast');
    if (existing) existing.remove();
    var el = document.createElement('div');
    el.id = '_pronotoImgToast';
    el.textContent = msg;
    el.style.cssText = 'position:fixed;bottom:28px;left:50%;transform:translateX(-50%);background:#1a1a2e;color:#fff;padding:10px 22px;border-radius:8px;font-size:14px;font-family:sans-serif;z-index:2147483647;box-shadow:0 4px 14px rgba(0,0,0,0.35);pointer-events:none;transition:opacity 0.35s;';
    document.body.appendChild(el);
    setTimeout(function () { el.style.opacity = '0'; setTimeout(function () { el.remove(); }, 400); }, 2500);
}


function _pronotoShowSpaceCard(noteId, folders, activeSpace, captureType) {
    var existing = document.getElementById('_pnSpaceCard');
    if (existing) existing.remove();
    var card = document.createElement('div');
    card.id = '_pnSpaceCard';
    card.style.cssText = 'position:fixed;bottom:24px;right:20px;background:#1a1a2e;color:#fff;padding:16px 18px;border-radius:14px;font-size:13px;font-family:sans-serif;z-index:2147483647;box-shadow:0 6px 28px rgba(0,0,0,0.5);min-width:240px;max-width:300px;transition:opacity 0.35s;border:1px solid rgba(255,255,255,0.07);';
    var autoDismiss;
    function dismiss() { clearTimeout(autoDismiss); card.style.opacity='0'; setTimeout(function(){card.remove();},400); }
    function renderState1() {
        clearTimeout(autoDismiss);
        card.innerHTML = '';
        var topRow = document.createElement('div');
        topRow.style.cssText = 'display:flex;align-items:center;justify-content:space-between;margin-bottom:10px;';
        var header = document.createElement('div');
        header.style.cssText = 'font-weight:700;font-size:14px;';
        header.textContent = captureType;
        var closeBtn = document.createElement('button');
        closeBtn.textContent = '✕';
        closeBtn.style.cssText = 'background:none;border:none;color:#888;font-size:13px;cursor:pointer;padding:0;line-height:1;';
        closeBtn.onmouseover = function(){ closeBtn.style.color='#fff'; };
        closeBtn.onmouseout = function(){ closeBtn.style.color='#888'; };
        closeBtn.onclick = function(){ dismiss(); };
        topRow.appendChild(header);
        topRow.appendChild(closeBtn);
        card.appendChild(topRow);
        var label = document.createElement('div');
        label.style.cssText = 'font-size:11px;color:#aaa;margin-bottom:8px;';
        label.style.cssText = 'font-size:12px;color:#aaa;margin-bottom:10px;';
        label.textContent = 'Save to a Space?';
        card.appendChild(label);
        var select = document.createElement('select');
        select.style.cssText = 'width:100%;box-sizing:border-box;background:#2d2d4e;color:#fff;border:1px solid #444;border-radius:8px;padding:8px 10px;font-size:13px;cursor:pointer;outline:none;margin-bottom:10px;';
        var placeholder = document.createElement('option');
        placeholder.value = '';
        placeholder.textContent = 'Select a space...';
        placeholder.disabled = true;
        placeholder.selected = true;
        select.appendChild(placeholder);
        folders.forEach(function(f) {
            var opt = document.createElement('option');
            opt.value = f.id;
            opt.textContent = f.name;
            select.appendChild(opt);
        });
        select.onchange = function() {
            var chosen = folders.find(function(f) { return String(f.id) === select.value; });
            if (!chosen) return;
            chrome.runtime.sendMessage({ message: 'move_note_to_space', noteId: noteId, spaceId: chosen.id });
            chrome.runtime.sendMessage({ message: 'set_active_space', space: { id: chosen.id, name: chosen.name } });
            activeSpace = { id: chosen.id, name: chosen.name };
            renderState2();
        };
        card.appendChild(select);
        var newBtn = document.createElement('button');
        newBtn.textContent = '+ New Space';
        newBtn.style.cssText = 'background:transparent;color:#7b7bff;border:1px solid #7b7bff;border-radius:8px;padding:7px 10px;font-size:12px;cursor:pointer;width:100%;margin-bottom:10px;';
        newBtn.onmouseover = function(){newBtn.style.background='#7b7bff22';};
        newBtn.onmouseout = function(){newBtn.style.background='transparent';};
        newBtn.onclick = function() { renderNewSpace(); };
        card.appendChild(newBtn);
        var keepRoot = document.createElement('div');
        keepRoot.textContent = 'No Space';
        keepRoot.style.cssText = 'font-size:12px;color:#888;text-align:center;cursor:pointer;padding-top:12px;border-top:1px solid rgba(255,255,255,0.08);';
        keepRoot.onmouseover = function(){keepRoot.style.color='#bbb';};
        keepRoot.onmouseout = function(){keepRoot.style.color='#888';};
        keepRoot.onclick = function() { dismiss(); };
        card.appendChild(keepRoot);
        autoDismiss = setTimeout(function(){ dismiss(); }, 6000);
    }
    var leaveTimer;
    card.addEventListener('mouseenter', function() { clearTimeout(autoDismiss); clearTimeout(leaveTimer); });
    card.addEventListener('mouseleave', function() { leaveTimer = setTimeout(function() { dismiss(); }, 1500); });
    function renderState2() {
        clearTimeout(autoDismiss);
        card.innerHTML = '';
        var row = document.createElement('div');
        row.style.cssText = 'display:flex;align-items:center;justify-content:space-between;gap:12px;';
        var left = document.createElement('div');
        left.style.cssText = 'font-size:13px;';
        left.innerHTML = '<span style="color:#aaa">' + captureType + '</span> <span style="color:#7b7bff;font-weight:600;">\u2192 ' + activeSpace.name + '</span>';
        var changeBtn = document.createElement('span');
        changeBtn.textContent = 'Change';
        changeBtn.style.cssText = 'font-size:11px;color:#7b7bff;cursor:pointer;white-space:nowrap;';
        changeBtn.onmouseover = function(){changeBtn.style.textDecoration='underline';};
        changeBtn.onmouseout = function(){changeBtn.style.textDecoration='none';};
        changeBtn.onclick = function() { renderState1(); };
        row.appendChild(left);
        row.appendChild(changeBtn);
        card.appendChild(row);
        var webLink = document.createElement('a');
        webLink.href = 'https://pronoto.ai/notes?space=' + encodeURIComponent(activeSpace.id);
        webLink.target = '_blank';
        webLink.textContent = 'Open space on pronoto web \u2192';
        webLink.style.cssText = 'display:block;margin-top:8px;font-size:11px;color:#7b7bff;text-decoration:none;text-align:right;';
        webLink.onmouseover = function(){ webLink.style.textDecoration='underline'; };
        webLink.onmouseout = function(){ webLink.style.textDecoration='none'; };
        card.appendChild(webLink);
        autoDismiss = setTimeout(function(){ dismiss(); }, 5000);
    }
    function renderNewSpace() {
        clearTimeout(autoDismiss);
        card.innerHTML = '';
        var label = document.createElement('div');
        label.style.cssText = 'font-size:11px;color:#aaa;margin-bottom:8px;';
        label.textContent = 'New Space name:';
        card.appendChild(label);
        var inp = document.createElement('input');
        inp.type = 'text';
        inp.placeholder = 'e.g. Machine Learning';
        inp.style.cssText = 'width:100%;box-sizing:border-box;background:#2d2d4e;color:#fff;border:1px solid #555;border-radius:6px;padding:6px 8px;font-size:12px;outline:none;margin-bottom:8px;';
        card.appendChild(inp);
        var row = document.createElement('div');
        row.style.cssText = 'display:flex;gap:6px;justify-content:flex-end;';
        var cancelBtn = document.createElement('button');
        cancelBtn.textContent = 'Cancel';
        cancelBtn.style.cssText = 'background:transparent;color:#aaa;border:none;font-size:11px;cursor:pointer;';
        cancelBtn.onclick = function() { renderState1(); };
        var createBtn = document.createElement('button');
        createBtn.textContent = 'Create & Save';
        createBtn.style.cssText = 'background:#7b7bff;color:#fff;border:none;border-radius:6px;padding:5px 10px;font-size:11px;cursor:pointer;';
        createBtn.onclick = function() {
            var name = inp.value.trim();
            if (!name) return;
            chrome.runtime.sendMessage({ message: 'create_space_silent', name: name, noteId: noteId }, function(resp) {
                if (resp && resp.space) {
                    activeSpace = resp.space;
                    folders.push(resp.space);
                    renderState2();
                }
            });
        };
        row.appendChild(cancelBtn);
        row.appendChild(createBtn);
        card.appendChild(row);
        inp.focus();
        inp.addEventListener('keydown', function(e){ if(e.key==='Enter') createBtn.click(); if(e.key==='Escape') renderState1(); });
    }
    if (activeSpace) { renderState2(); } else { renderState1(); }
    document.body.appendChild(card);
}

$("body").on("click", "#pageFusionSelectonNoteIcon", function () {
    sendGoogleAnalyticEvent('smart_selection_note');

    $("#pageFusionSelectonIcon").remove();
      const selectedText = window.getSelection().toString().trim();
      const selection = window.getSelection();
	
		if (selection.rangeCount > 0) {
		const range = selection.getRangeAt(0);
		const clonedRange = range.cloneContents();
		const div = document.createElement('div');
		div.appendChild(clonedRange);
		const selectedHTML = div.innerHTML;

		 addSelectedTextToPageFusion(selectedHTML,"selected");
	}


   

})

$("body").on("click", "#pageFusionSelectonCopyIcon", function () {
    sendGoogleAnalyticEvent('smart_selection_copy');

      $("#pageFusionSelectonIcon").remove();
      var selectedText = window.getSelection().toString().trim();
      var selection = window.getSelection();
	
		if (selection.rangeCount > 0) {
		
		  navigator.clipboard.writeText(selectedText);
		  window.getSelection().empty();
	   }

})

function addSelectedTextToPageFusion(selectedText, type) {
    if (!selectedText || selectedText.trim() === "") return;
    var fromPanel = (window._pnCaptureSource === 'panel');
    if (!fromPanel || $("#pageFusionPanelContainer").length == 0) {
        // From side icon / context menu, or panel not loaded — save silently
        chrome.runtime.sendMessage({
            message: 'save_snippet_silent',
            selectedText: selectedText,
            pageTitle: page_title,
            pageUrl: location.href
        });
    } else {
        // From panel — send to popup.js so it shows in the panel
        if (smart_select_ai === true) {
            chrome.runtime.sendMessage({ message: "smart_select_ai_note", selectedText: selectedText });
            smart_select_ai = false;
        } else {
            const message = type === "smart" ? "add_content_from_page" : "add_to_notebook";
            chrome.runtime.sendMessage({ message: message, selectedText: selectedText });
        }
    }

    window.getSelection().empty();
    chrome.runtime.sendMessage({ message: "hide_paste_button_on_add_screen" });
    window._pnCaptureSource = null;
}

// function addSelectedTextToPageFusion(selectedText, type) {


//     // Check if the selected text is null or empty
//     if (!selectedText || selectedText.trim() === "") {
//         return; // Exit the function early if there's no valid text
//     }

//     if ($("#pageFusionPanelContainer").length == 0) {
//         var request = { selectedType: 2 };

//         request.add = true;
//         request.selected_text = selectedText;

//         showPagefusionPopup(request);
//         $("#pageFusionPanelContainer").hide();
//         setTimeout(function () {
//             chrome.runtime.sendMessage({ message: "get_setting" }, function (response) {
//                 var setting = response.setting;
//                 if (setting.docking_style == 'left') {
//                     $("#pageFusionPanelContainer").show("slide", { direction: 'left' }, "fast");
//                 } else if (setting.docking_style == 'right') {
//                     $("#pageFusionPanelContainer").show("slide", { direction: 'right' }, "fast");
//                 }
//             });

//             // Log the selectedText and type before sending to add_to_notebook
//             setTimeout(function () {
//                 if (type == "smart") {
//                     chrome.runtime.sendMessage({ message: "add_content_from_page", selectedText: selectedText }, function (response) {
//                         // Handle the response if needed
//                     });
//                 } else {
//                     chrome.runtime.sendMessage({ message: "add_to_notebook", selectedText: selectedText }, function (response) {
//                         // Handle the response if needed
//                     });
//                 }
//             }, 2000);
//         }, 500);
//     }


//     else {
		
// 		if(smart_select_ai==true)
// 		{
// 			chrome.runtime.sendMessage({ message: "smart_select_ai_note", selectedText: selectedText }, function (response) {

// 						});
						
// 						smart_select_ai = false;
// 		}
// 		else
// 		{
			
			
// 			 if(type=="smart")
// 				 {
// 					   chrome.runtime.sendMessage({ message: "add_content_from_page", selectedText: selectedText }, function (response) {
                       

// 					  });
// 				 }
// 				 else
// 				 {
// 					 chrome.runtime.sendMessage({ message: "add_to_notebook", selectedText: selectedText }, function (response) {
                          

// 					  });
// 				 }
		
// 		}
//         // $("#pageFusionPanelContainer").show("slide", { direction: "right" }, "fast");
//         chrome.runtime.sendMessage({ message: "get_setting" }, function (response) {
//             setting = response.setting;
//             if (setting.docking_style == 'left') {
//                 $("#pageFusionPanelContainer").show("slide", { direction: 'left'}, "fast");
//             }
//             else if 
//             (setting.docking_style == 'right') {
//                 $("#pageFusionPanelContainer").show("slide", { direction: 'right'}, "fast");
//             }
//         })
//     }

//     window.getSelection().empty();

//     chrome.runtime.sendMessage({ message: "hide_paste_button_on_add_screen" }, function (response) {

//     });
// }



function getRandomNumber(min, max) {
    min = Math.ceil(min);
    max = Math.floor(max);
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function getHostName(url) {
    var l = document.createElement("a");
    l.href = url;
    return l.hostname;
};



function getRandomNumber(min, max) {
    min = Math.ceil(min);
    max = Math.floor(max);
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function getHostName(url) {
    var l = document.createElement("a");
    l.href = url;
    return l.hostname;
};



document.addEventListener("mouseover", p);

document.addEventListener("click", m);

document.addEventListener("mouseout", u);


 function u(t) {
        (t.target.innerText || t.target.tagName=="IMG") && s()
    }
	
	
	 function s() {
        var e = document.querySelector(".etc-border");
        e && document.body.removeChild(e);
       
    }
	
	function m(t){
		  
		if(enable_web_capture==true)
		{
			t.preventDefault();
			t.stopImmediatePropagation();

			var _src = window._pnCaptureSource;

			if (_src === 'panel') {
				if ($("#pageFusionPanelContainer").length == 0) {
					var req = { selectedType: 2, add: false, add_web_capture: true, selected_text: web_capture_text };
					showPagefusionPopup(req);
					$("#pageFusionPanelContainer").hide();
					setTimeout(function () {
						chrome.runtime.sendMessage({ message: "get_setting" }, function (response) {
							setting = response.setting;
							if (setting.docking_style == 'left') $("#pageFusionPanelContainer").show("slide", { direction: 'left' }, "fast");
							else if (setting.docking_style == 'right') $("#pageFusionPanelContainer").show("slide", { direction: 'right' }, "fast");
						});
					}, 500);
				} else {
					chrome.runtime.sendMessage({ message: "get_setting" }, function (response) {
						setting = response.setting;
						if (setting.docking_style == 'left') $("#pageFusionPanelContainer").show("slide", { direction: 'left' }, "fast");
						else if (setting.docking_style == 'right') $("#pageFusionPanelContainer").show("slide", { direction: 'right' }, "fast");
					});
					if (smart_select_ai) {
						chrome.runtime.sendMessage({ message: "smart_select_ai_note", selectedText: web_capture_text });
					} else if (web_capture_note) {
						chrome.runtime.sendMessage({ message: "add_web_capture_note", selectedText: web_capture_text });
					} else {
						chrome.runtime.sendMessage({ message: "add_content_from_page", selectedText: web_capture_text });
					}
				}
			} else {
				if (smart_select_ai) {
					chrome.runtime.sendMessage({ message: "smart_select_ai_note", selectedText: web_capture_text });
				} else {
					chrome.runtime.sendMessage({ message: "save_snippet_silent", selectedText: web_capture_text, pageTitle: page_title, pageUrl: location.href });
				}
			}

			enable_web_capture = false;
			web_capture_note = false;
			smart_select_ai = false;
			window._pnCaptureSource = null;
			$(".pageFusionNotification").remove();
					
		}
	}
	
function p(t) {
	if(enable_web_capture==true)
	{
        var n = t.target;

        if (n.innerText || n.tagName=="IMG") {
            var a = n.getBoundingClientRect(),
            u = document.createElement("div");
            u.className = "etc-border", u.style.position = "absolute", u.style.top = a.top + window.scrollY + "px", u.style.left = a.left + window.scrollX + "px", u.style.width = a.width + "px", u.style.height = a.height + "px", u.style.borderRadius = "3px", u.style.zIndex = "999", u.style.pointerEvents = "none", document.body.appendChild(u);
            web_capture_text = n.innerText;
			if(n.tagName=="IMG")
			{
				web_capture_text = "<img src='"+n.src+"' style='max-width:100px'/>";
			}
			
			
            var notifyIcon = chrome.runtime.getURL("images/notify.svg");
            $("body").append("<div class='pageFusionNotification' style='position: fixed;bottom: 20px;background: #000000;border-radius: 8px;width: fit-content;left: 0;right: 0;margin-left: auto;margin-right: auto;padding: 10px;text-align: center;z-index:99999999999999999999999;color:#fff;font-size: 16px;'>Hover & Click to grab a text snippet or select manually. Press Esc to cancel.</div>")
				
				
				
        }
			
	}
}

function add_web_Link(){
	

	       chrome.runtime.sendMessage({ message: "add_link", page_link: document.URL }, function (response) {

			});
	

}



// Listen for messages from the background or popup script
chrome.runtime.onMessage.addListener(function(request, sender, sendResponse) {

    if (request.message === 'triggerAIClick') {

        // Execute the necessary functions
        showCollapseIcon();

            chrome.storage.local.get(['aiIsMaximized'], function(result) {
        const isMaximizedState = result.aiIsMaximized; 

        if (isMaximizedState === true) {
            // Full Screen Mode
            showPopoutScript_maximize(undefined, "ai");
            
        } else {
            // Sidebar/Default Mode
            showPopoutScript(undefined, "ai");
        }
        
        sendGoogleAnalyticEvent('Noto_Pulse_Side_Click');
    });


        // showPopoutScript(undefined, "ai");

        // Send a response back to ai.js
        sendResponse({ status: 'success' });
    }
});

// Listen for messages from the background or popup script
chrome.runtime.onMessage.addListener(function(request, sender, sendResponse) {

    if (request.message === 'adjustHeight') {
        const container = document.querySelector('.pageFusionPopoutContainer');
        if (container) {
            // Completely disable any transitions
            container.style.transition = 'none';
            
            // Immediately set the new height
            container.style.height = '85vh';
            container.style.maxHeight = '85vh';
            
            // Force synchronous layout update
            void container.offsetHeight;
        }
        sendResponse({ status: 'success' });
    }
});

chrome.runtime.onMessage.addListener(function(request, sender, sendResponse) {
    const container = document.querySelector('.pageFusionPopoutContainer');

    if (!container) return;

if (request.message === 'maximize') {
       

    const container = document.querySelector('.pageFusionPopoutContainer');
    if (!container) return;

    container.style.transition = 'none';
    container.style.maxHeight = ''; // clear previous max-height

    // Remove conflicting positions
    container.style.bottom = '';
    container.style.right = '';

    // Center the container
    container.style.top = '50%';
    container.style.left = '50%';
    container.style.transform = 'translate(-50%, -50%)';

    // Correct inline values — note: use exact pixel or % values in JS
    container.style.width =  '70vw';
    container.style.height =  '90vh';

    void container.offsetHeight; // force layout reflow
    //   $("#pageFusionDisableBoxBackdrop1").show();

    $("body").append("<div id='pageFusionDisableBoxBackdrop1' style='position: fixed; top: 0; left: 0; width: 100%; height: 100%;backdrop-filter: blur(4px) brightness(0.9); background: rgba(49, 65, 88, 0.25); z-index: 99999;'></div>");



    sendResponse({ status: 'success' });
}


    if (request.message === 'minimize') {
           $("#pageFusionDisableBoxBackdrop1").remove();
        container.style.transition = 'none';
        container.style.maxHeight = ''; // clear previous max-height
    container.style.top = ''; // clear previous max-height
       container.style.left = ''; // clear previous max-height
        container.style.transform = ''; // clear previous max-height
          container.style.bottom = "30px";
           container.style.right = "30px";
 
        container.style.height = '85vh';
        container.style.width = '436px';
        void container.offsetHeight;
        sendResponse({ status: 'success' });
    }
});




document.onkeydown = function (e) {
    var evtobj = window.event ? event : e;
    var isMac = navigator.platform.toUpperCase().indexOf('MAC') >= 0;

    chrome.storage.local.get("shortcutsEnabled", function (res) {
        // Do not process keyboard shortcuts if disabled
        if (res.shortcutsEnabled === "disabled") {
            return;
        }
    if ((e.keyCode == 65 && (isMac ? e.ctrlKey : e.altKey))) {
      autoCloseOpenContainer();
    }
  
    // if (e.keyCode == 81 && (e.altKey || (e.key === 'Alt'))) {
    if ((e.keyCode == 81 && (isMac ? e.ctrlKey : e.altKey))) {

      showPopoutScript(undefined, "n");
    }

    let isPopupVisible = false;

    
    if ((e.keyCode == 83 && (isMac ? e.ctrlKey : e.altKey))) {
      // Execute the first block of code
  
showCollapseIcon();    //   var request = { selectedType: 3 };
    //   request.add = false;
    //   request.ask_ai = true;
    // $("#pageFusionFloatingBoxAskAI").click();
    //   showPopoutScript(undefined, "ai");

          chrome.storage.local.get(['aiIsMaximized'], function(result) {
        const isMaximizedState = result.aiIsMaximized; 

        if (isMaximizedState === true) {
            // Full Screen Mode
            showPopoutScript_maximize(undefined, "ai");
            
        } else {
            // Sidebar/Default Mode
            showPopoutScript(undefined, "ai");
        }
        
        sendGoogleAnalyticEvent('Noto_Pulse_Side_Click');
    });

      sendGoogleAnalyticEvent('Noto_Pulse_shortcut_click');
    }
  
    if ((e.keyCode == 49 && (isMac ? e.ctrlKey : e.altKey))) {
      // Execute the second block of code for taking a screenshot
      sendGoogleAnalyticEvent('side_web_link_click');
      var request = { selectedType: 2 };
      request.add = false;
      request.add_web_Link = true;
      showPagefusionPopup(request);
    }
  
    if ((e.keyCode == 50 && (isMac ? e.ctrlKey : e.altKey))) {
      // Execute the third block of code
      chrome.runtime.sendMessage({
        message: 'start_capture'
      }, (res) => {});
      setTimeout(function () {
        capture_screen_shot = true;
        var notifyIcon = chrome.runtime.getURL("images/notify.svg");
        // $("body").append("<div class='pageFusionNotification' style='position: fixed;bottom: 20px;background: #000000;border-radius: 8px;width: fit-content;left: 0;right: 0;margin-left: auto;margin-right: auto;padding: 10px;text-align: center;z-index:99999999999999999999999;color:#fff;font-size: 16px;'>Capture Selected Portion or Press <u>Enter</u> to Capture Entire Screen. Esc to cancel.</div>");
    }, 500);
    }
  
    if ((e.keyCode == 86 && (isMac ? e.ctrlKey : e.altKey))) {
        // Execute the third block of code
        chrome.runtime.sendMessage({
          message: 'viewport_capture'
        }, (res) => {});
        setTimeout(function () {
          capture_screen_shot = true;
           }, 500);
      }

    if ((e.keyCode == 51 && (isMac ? e.ctrlKey : e.altKey))) {
      // Execute the fourth block of code
      e.preventDefault();
      enable_web_capture = true;
      web_capture_notification = true;
      web_capture_note = true;
      var notifyIcon = chrome.runtime.getURL("images/notify.svg");
      $("body").append("<div class='pageFusionNotification' style='position: fixed;bottom: 20px;background: #000000;border-radius: 8px;width: fit-content;left: 0;right: 0;margin-left: auto;margin-right: auto;padding: 10px;text-align: center;z-index:99999999999999999999999;color:#fff;font-size: 16px;'>Hover & Click to grab a text snippet or select manually. Press Esc to cancel.</div>")
      e.stopPropagation();
    }
  
    if ((e.keyCode == 80 && (isMac ? e.ctrlKey : e.altKey))) {
      // Execute the fifth block of code
      sendGoogleAnalyticEvent('side_prompter_click');
      var request = { selectedType: 1 };
      request.add = true;
      showPagefusionPopup(request);
    }
});
};


function autoCloseOpenContainer(){
	
	if ($("#pageFusionPanelContainer").is(":visible")==true) 
		   {
	
			     showCollapseIcon();
		   }
		   else
		   {
				if ($("#pageFusionPanelContainer").length > 0) {
					// $("#pageFusionPanelContainer").show("slide", { direction: "right" }, "fast");
                    chrome.runtime.sendMessage({ message: "get_setting" }, function (response) {
                        setting = response.setting;
                        if (setting.docking_style == 'left') {
                            $("#pageFusionPanelContainer").show("slide", { direction: 'left'}, "fast");
                        }
                        else if 
                        (setting.docking_style == 'right') {
                            $("#pageFusionPanelContainer").show("slide", { direction: 'right'}, "fast");
                        }
                    })
				}
				else {

					var request = { selectedType: 2 };
					if (setting.edit_script_id != "" && setting.edit_script_id != undefined) {
					request.edit = true;
					request.edit_id = setting.edit_script_id;
					request.selectedType = setting.selected_type;

				}

				showPagefusionPopup(request);
				
				$("#pageFusionPanelContainer").hide();
				
				setTimeout(function () {
					// $("#pageFusionPanelContainer").show("slide", { direction: "right" }, "fast");
                    chrome.runtime.sendMessage({ message: "get_setting" }, function (response) {
                        setting = response.setting;
                        if (setting.docking_style == 'left') {
                            $("#pageFusionPanelContainer").show("slide", { direction: 'left'}, "fast");
                        }
                        else if 
                        (setting.docking_style == 'right') {
                            $("#pageFusionPanelContainer").show("slide", { direction: 'right'}, "fast");
                        }
                    })

				}, 500);

				}
				$("#pageFusionFloatingBox").remove();
		   }
}



function autoCloseContainer(){
	
	if ($("#pageFusionPanelContainer").is(":visible")==true) 
		   {
	
			     showCollapseIcon();
		   }
		 
}

// $(document).keyup(function(e) {
//      if (e.key === "Escape") { // escape key maps to keycode `27`
//        enable_web_capture = false;
// 		web_capture_notification = false;
// 		web_capture_note = false;
//         // smart_select_ai = false;
// 			$(".pageFusionNotification").remove();
//     }
// });


$(document).keyup(function(e) {
    if (e.key === "Escape") { // escape key maps to keycode `27`
        enable_web_capture = false;
        web_capture_notification = false;
        web_capture_note = false;
        $(".pageFusionNotification").remove();
        capture_screen_shot = false;
        $('.jcrop-holder').hide();
         
   }
    //  if (e.key === "Enter") {
       
    // if(capture_screen_shot==true)
    //      {
    //          capture_screen_shot = false;
    //           chrome.runtime.sendMessage({
    //      message: 'viewport_capture' }, (res) => { })
    //      }
    //  }
});




const result =  chrome.storage.local.get('clientId');
let clientId = result.clientId;
if (!clientId) {
  // Generate a unique client ID, the actual value is not relevant
  clientId = self.crypto.randomUUID();
  chrome.storage.local.set({clientId});
}

function sendGoogleAnalyticEvent(buttonID){
	
	const GA_ENDPOINT = 'https://www.google-analytics.com/mp/collect';
	const MEASUREMENT_ID = 'G-VFBCWBQ5FM';
	const API_SECRET = 'PFhzsv1wQnSvq5y_YPrguA';

    fetch(
        `${GA_ENDPOINT}?measurement_id=${MEASUREMENT_ID}&api_secret=${API_SECRET}`,
        {
            method: 'POST',
            body: JSON.stringify({
                client_id: clientId,
                events: [
                    {
                        name: buttonID,
                        params: {
                            id: buttonID,
                        },
                    },
                ],
            }),
        }
    );
}




// ── Drag image from page → drop into extension panel ─────────────────────────
(function () {
    var _draggedImgSrc = null;

    // Capture image src the moment drag starts (main page context = full access)
    document.addEventListener('dragstart', function (e) {
        var el = e.target;
        if (el.tagName === 'IMG' && el.src) {
            _draggedImgSrc = el.currentSrc || el.src;
            _showPronotoDropOverlay();
        }
    }, true);

    document.addEventListener('dragend', function () {
        _draggedImgSrc = null;
        _hidePronotoDropOverlay();
    }, true);

    function _showPronotoDropOverlay() {
        var panel = document.getElementById('pageFusionPanelContainer');
        if (!panel) return;

        var overlay = document.getElementById('pronoto_img_drop_ol');
        if (!overlay) {
            overlay = document.createElement('div');
            overlay.id = 'pronoto_img_drop_ol';
            overlay.style.cssText = [
                'position:absolute', 'inset:0', 'z-index:9999999999',
                'background:rgba(30,30,60,0.72)', 'display:none',
                'flex-direction:column', 'align-items:center', 'justify-content:center',
                'gap:10px', 'pointer-events:all', 'border-radius:inherit', 'cursor:copy'
            ].join(';');
            overlay.innerHTML =
                '<svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">' +
                '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/></svg>' +
                '<span style="color:#fff;font-size:13px;font-weight:600;text-align:center;">Drop image to create note</span>';
            panel.appendChild(overlay);

            overlay.addEventListener('dragover', function (e) { e.preventDefault(); });

            overlay.addEventListener('drop', function (e) {
                e.preventDefault();
                _hidePronotoDropOverlay();

                var src = _draggedImgSrc;

                // Fallback: try dataTransfer if src wasn't captured (e.g. drag from address bar)
                if (!src && e.dataTransfer) {
                    var uriList = e.dataTransfer.getData('text/uri-list');
                    if (uriList) src = uriList.split(/\r?\n/).find(function(u) { return u && !u.startsWith('#'); });
                    if (!src) {
                        var html = e.dataTransfer.getData('text/html');
                        var m = html && html.match(/<img[^>]+src=["']([^"']+)/i);
                        if (m) src = m[1];
                    }
                }

                if (!src) return;

                var iframe = document.getElementById('pageFusionPanel');
                if (iframe && iframe.contentWindow) {
                    iframe.contentWindow.postMessage({ type: 'pronoto_image_drop', src: src }, '*');
                }
            });

            overlay.addEventListener('dragleave', function (e) {
                if (!overlay.contains(e.relatedTarget)) {
                    _hidePronotoDropOverlay();
                }
            });
        }
        overlay.style.display = 'flex';
    }

    function _hidePronotoDropOverlay() {
        var overlay = document.getElementById('pronoto_img_drop_ol');
        if (overlay) overlay.style.display = 'none';
    }
})();

// $(document).ready(function () {
//     setTimeout(() => {
//         sideIconOpacity();
//     }, 500);
// });

// ── First-run sidebar style onboarding ────────────────────────────────────
// Callout appears attached to the sidebar on first hover, so users see exactly
// what they're configuring before being asked.
function initSidebarOnboarding() {
    if (window._pnOnboardingDone) return;
    if (document.getElementById("pnOnboardCallout")) return;
    chrome.storage.local.get(["sidebar_style_chosen", "mainCheck"], function(res) {
        if (res.sidebar_style_chosen) return;
        if (window._pnOnboardingDone) return;
        if (document.getElementById("pnOnboardCallout")) return;
        if (res.mainCheck === "disabled") return;

        if (!document.getElementById("pnOnboardStyle")) {
            var style = document.createElement("style");
            style.id = "pnOnboardStyle";
            style.textContent =
                // Callout box — anchored to right edge, appears beside the sidebar
                "#pnOnboardCallout{position:fixed;z-index:2147483647;pointer-events:auto;" +
                "background:#131E2E;border:1px solid #253650;border-radius:14px;" +
                "padding:16px 18px;width:230px;" +
                "box-shadow:0 10px 36px rgba(0,0,0,0.6);" +
                "font-family:'Inter','Helvetica Neue',Arial,sans-serif;" +
                "opacity:0;transform:translateX(8px);transition:opacity 0.2s ease,transform 0.2s ease;}" +
                "#pnOnboardCallout.pn-ob-visible{opacity:1;transform:translateX(0);}" +
                // Arrow pointing right toward the sidebar
                "#pnOnboardCallout::after{content:'';position:absolute;right:-7px;top:50%;transform:translateY(-50%);" +
                "border:7px solid transparent;border-right:none;border-left-color:#253650;}" +
                "#pnOnboardCallout::before{content:'';position:absolute;right:-6px;top:50%;transform:translateY(-50%);" +
                "border:6px solid transparent;border-right:none;border-left-color:#131E2E;z-index:1;}" +
                "#pnOnboardCallout .pn-ob-title{font-size:14px;font-weight:700;color:#fff;margin-bottom:5px;}" +
                "#pnOnboardCallout .pn-ob-sub{font-size:11.5px;color:#7A9ABE;line-height:1.45;margin-bottom:14px;}" +
                "#pnOnboardCallout .pn-ob-btns{display:flex;flex-direction:column;gap:7px;}" +
                "#pnOnboardCallout .pn-ob-btn{padding:9px 12px;border-radius:9px;font-size:12px;font-weight:600;" +
                "font-family:inherit;cursor:pointer;border:1px solid #253650;background:#1A2B42;color:#C4D4E8;" +
                "text-align:left;transition:background 0.15s;}" +
                "#pnOnboardCallout .pn-ob-btn:hover{background:#253650;color:#E8EDF5;}" +
                "#pnOnboardCallout .pn-ob-btn.pn-ob-primary{background:rgba(246,182,64,0.1);border-color:rgba(246,182,64,0.28);color:#F6B640;}" +
                "#pnOnboardCallout .pn-ob-btn.pn-ob-primary:hover{background:rgba(246,182,64,0.18);}" +
                "#pnOnboardCallout .pn-ob-btn.pn-ob-turnoff{color:#8a9eb8;border-color:#1e3048;background:transparent;font-size:11.5px;}" +
                "#pnOnboardCallout .pn-ob-btn.pn-ob-turnoff:hover{color:#c8d4e0;}" +
                "#pnOnboardCallout .pn-ob-footer{margin-top:10px;text-align:center;}" +
                "#pnOnboardCallout .pn-ob-skip{background:none;border:none;color:#3D5A7A;font-size:11px;" +
                "font-family:inherit;cursor:pointer;padding:0;transition:color 0.15s;}" +
                "#pnOnboardCallout .pn-ob-skip:hover{color:#7A9ABE;}";
            document.head.appendChild(style);
        }

        // Mark as shown immediately — prevents any re-entrant call from creating a second callout
        window._pnOnboardingDone = true;

        var callout = document.createElement("div");
        callout.id = "pnOnboardCallout";
        callout.innerHTML =
            '<div class="pn-ob-title">Pronoto lives here</div>' +
            '<div class="pn-ob-sub">Hover this edge anytime to reopen.</div>' +
            '<div class="pn-ob-btns">' +
                '<button class="pn-ob-btn pn-ob-primary" data-choice="gotit">Got it \u2192</button>' +
                '<button class="pn-ob-btn pn-ob-turnoff" data-choice="turnoff">Turn off side menu</button>' +
            '</div>';
        document.body.appendChild(callout);

        // Position callout vertically aligned with the sidebar box
        function positionCallout() {
            var ch = callout.offsetHeight || 160;
            var box = document.getElementById("pageFusionFloatingBox");
            var topPos;
            if (box) {
                var r = box.getBoundingClientRect();
                // Center callout on the floating box; clamp so it stays on screen
                topPos = Math.max(8, Math.min(window.innerHeight - ch - 8, r.top + r.height / 2 - ch / 2));
                // Position callout just to the left of the box, with 8px gap
                callout.style.right = (window.innerWidth - r.left + 8) + "px";
            } else {
                topPos = Math.min(window.innerHeight * 0.6, window.innerHeight - ch - 16);
            }
            callout.style.top = topPos + "px";
        }

        function dismiss() {
            window._pnOnboardingDone = true;
            callout.classList.remove("pn-ob-visible");
            setTimeout(function() { callout.remove(); }, 220);
            chrome.storage.local.set({ sidebar_style_chosen: true });
            $(document).off("mouseenter.pnOnboard");
        }

        callout.querySelectorAll(".pn-ob-btn").forEach(function(btn) {
            btn.addEventListener("click", function() {
                var choice = btn.getAttribute("data-choice");
                dismiss();
                if (choice === "turnoff") {
                    chrome.storage.local.set({ mainCheck: "disabled" });
                    chrome.runtime.sendMessage({ action: "side-menu-disabled" });
                    $("#floatingSettingsBtn-wrap").hide();
                    $("#pageFusionFloatingBox").hide();
                    // Show right-click tip toast
                    var toast = document.createElement("div");
                    toast.style.cssText = "position:fixed;bottom:24px;left:50%;transform:translateX(-50%);background:#0d1c2e;border:1px solid #1e3048;border-radius:10px;padding:10px 16px;font-size:12px;color:#8aaac8;z-index:9999999;white-space:nowrap;box-shadow:0 4px 16px rgba(0,0,0,0.4);";
                    toast.textContent = "💡 Right-click any page to capture • Click the Pronoto icon to reopen";
                    document.body.appendChild(toast);
                    setTimeout(function() { toast.remove(); }, 4000);
                }
            });
        });

        // Show callout immediately — timing is already right (called after first sidepanel collapse)
        positionCallout();
        requestAnimationFrame(function() {
            callout.classList.add("pn-ob-visible");
        });
    });
}
// initSidebarOnboarding() is called from showCollapseIcon() after first sidepanel use
