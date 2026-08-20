Title: Agent Forge

Source: http://127.0.0.1:5000/

---

<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8"/>
<meta name="viewport" content="width=device-width, initial-scale=1.0"/>
<title>Agent Forge</title>
<style>
:root {
  --bg:#07080c;--surface:#0d0f15;--card:#11141c;--card2:#161a24;
  --border:rgba(255,255,255,0.06);--border2:rgba(255,255,255,0.1);
  --ember:#ff8a3d;--ember2:#d4622a;--ember-soft:rgba(255,138,61,0.12);
  --blue:#58b6ff;--blue-soft:rgba(88,182,255,0.1);
  --green:#56d89b;--green-soft:rgba(86,216,155,0.1);
  --purple:#ac7cff;--purple-soft:rgba(172,124,255,0.1);
  --gold:#d4a843;--gold-soft:rgba(212,168,67,0.1);
  --red:#ff5252;--red-soft:rgba(255,82,82,0.1);
  --text:#e8eaf0;--muted:#6b7a8d;--muted2:#8a96a4;
  --mono:'Consolas','SFMono-Regular',ui-monospace,monospace;
}
*{box-sizing:border-box;margin:0;padding:0}
html,body{height:100%;overflow:hidden}
body{background:var(--bg);color:var(--text);font-family:'Segoe UI',system-ui,sans-serif;font-size:14px}

/* LOCK SCREEN */

.lock-bg{position:absolute;inset:0;background:radial-gradient(ellipse 60% 60% at 50% 40%,rgba(255,138,61,0.06),transparent 70%)}
.lock-grid{position:absolute;inset:0;background-image:linear-gradient(rgba(255,138,61,0.025) 1px,transparent 1px),linear-gradient(90deg,rgba(255,138,61,0.025) 1px,transparent 1px);background-size:40px 40px}
.lock-box{position:relative;z-index:1;width:340px;background:var(--card);border:1px solid rgba(255,138,61,0.25);border-radius:16px;overflow:hidden;box-shadow:0 40px 80px rgba(0,0,0,0.6)}
.lock-top-bar{height:3px;background:linear-gradient(90deg,transparent,var(--ember),transparent)}
.lock-inner{padding:36px 32px}
.lock-sigil{width:64px;height:64px;border-radius:14px;background:var(--ember-soft);border:1px solid rgba(255,138,61,0.3);display:flex;align-items:center;justify-content:center;font-size:28px;margin:0 auto 20px}
.lock-title{font-size:24px;font-weight:800;text-align:center;letter-spacing:.04em;color:#fff;margin-bottom:4px}
.lock-sub{font-size:11px;text-align:center;letter-spacing:.16em;text-transform:uppercase;color:var(--ember);margin-bottom:6px;font-family:var(--mono)}
.lock-desc{font-size:12px;text-align:center;color:var(--muted);line-height:1.6;margin-bottom:24px}
.lock-input-wrap{position:relative;margin-bottom:14px}
.lock-input{width:100%;background:rgba(0,0,0,0.4);border:1px solid var(--border2);border-radius:8px;color:var(--text);font-size:14px;padding:12px 40px 12px 14px;outline:none;transition:border-color .2s;font-family:var(--mono);letter-spacing:.1em}
.lock-input:focus{border-color:rgba(255,138,61,0.5)}
.lock-eye{position:absolute;right:12px;top:50%;transform:translateY(-50%);background:none;border:none;cursor:pointer;color:var(--muted);font-size:16px;padding:2px}
.lock-btn{width:100%;padding:13px;border-radius:8px;background:var(--ember);color:#000;font-size:13px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;border:none;cursor:pointer;transition:all .2s;font-family:inherit}
.lock-btn:hover{background:#ffaa6d;transform:translateY(-1px)}
.lock-status{margin-top:12px;text-align:center;font-size:11px;font-family:var(--mono);min-height:16px}
.lock-status.error{color:var(--red)}
.lock-status.ok{color:var(--green)}
.lock-meta{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:16px}
.lock-meta-item{background:rgba(0,0,0,0.3);border-radius:8px;padding:10px;text-align:center;border:1px solid var(--border)}
.lock-meta-label{font-size:10px;text-transform:uppercase;letter-spacing:.12em;color:var(--muted);font-family:var(--mono);margin-bottom:4px}
.lock-meta-val{font-size:13px;font-weight:700;color:var(--text)}

/* MAIN APP */

/* HEADER */
.header{height:52px;background:var(--surface);border-bottom:1px solid var(--border);display:flex;align-items:center;padding:0 16px;gap:12px;flex-shrink:0;position:relative;z-index:10}
.header-logo{display:flex;align-items:center;gap:9px;font-size:15px;font-weight:800;letter-spacing:.06em;color:#fff}
.header-logo-icon{width:30px;height:30px;border-radius:7px;background:var(--ember-soft);border:1px solid rgba(255,138,61,0.3);display:flex;align-items:center;justify-content:center;font-size:16px}
.header-version{font-family:var(--mono);font-size:10px;color:var(--ember);letter-spacing:.12em;text-transform:uppercase;padding:3px 8px;border-radius:999px;background:var(--ember-soft);border:1px solid rgba(255,138,61,0.2)}
.header-spacer{flex:1}
.sys-indicators{display:flex;gap:8px}
.sys-dot{display:flex;align-items:center;gap:5px;font-family:var(--mono);font-size:10px;color:var(--muted);letter-spacing:.08em;text-transform:uppercase}
.sys-dot::before{content:'';width:6px;height:6px;border-radius:50%;background:var(--green);box-shadow:0 0 6px var(--green)}
.sys-dot.amber::before{background:var(--gold);box-shadow:0 0 6px var(--gold)}
.sys-dot.red::before{background:var(--red);box-shadow:0 0 6px var(--red)}
.header-mode{font-family:var(--mono);font-size:10px;color:var(--muted2);letter-spacing:.1em;padding:4px 10px;border-radius:999px;border:1px solid var(--border2)}
.header-lock-btn{background:none;border:1px solid var(--border2);border-radius:6px;color:var(--muted);padding:6px 10px;cursor:pointer;font-size:12px;transition:all .2s}
.header-lock-btn:hover{border-color:var(--ember);color:var(--ember)}

/* LAYOUT */
.layout{display:flex;flex:1;overflow:hidden}

/* SIDEBAR */
.sidebar{width:200px;background:var(--surface);border-right:1px solid var(--border);display:flex;flex-direction:column;flex-shrink:0}
.sidebar-section{padding:12px 8px 4px;font-size:10px;text-transform:uppercase;letter-spacing:.14em;color:var(--muted);font-family:var(--mono)}
.sidebar-btn{display:flex;align-items:center;gap:10px;padding:9px 12px;border-radius:8px;margin:1px 6px;cursor:pointer;transition:all .2s;border:none;background:none;color:var(--muted2);font-size:13px;font-weight:400;width:calc(100% - 12px);text-align:left}
.sidebar-btn:hover{background:rgba(255,255,255,0.04);color:var(--text)}
.sidebar-btn.active{background:var(--ember-soft);color:var(--ember);border:1px solid rgba(255,138,61,0.2)}
.sidebar-btn .btn-icon{font-size:15px;width:20px;text-align:center;flex-shrink:0}
.sidebar-divider{height:1px;background:var(--border);margin:8px 12px}
.sidebar-mode-section{padding:8px;margin-top:auto;border-top:1px solid var(--border)}
.mode-btn{display:flex;align-items:center;gap:8px;padding:8px 10px;border-radius:8px;cursor:pointer;transition:all .2s;border:1px solid transparent;background:none;color:var(--muted2);font-size:12px;width:100%;text-align:left;margin-bottom:3px}
.mode-btn:hover{background:rgba(255,255,255,0.04);color:var(--text)}
.mode-btn.active{background:rgba(88,182,255,0.08);color:var(--blue);border-color:rgba(88,182,255,0.15)}
.mode-indicator{width:8px;height:8px;border-radius:50%;flex-shrink:0}

/* MAIN CONTENT */
.main{flex:1;overflow-y:auto;padding:20px;background:var(--bg)}
.main::-webkit-scrollbar{width:4px}
.main::-webkit-scrollbar-track{background:transparent}
.main::-webkit-scrollbar-thumb{background:var(--border2);border-radius:2px}

/* PANELS */
.panel{display:none}
.panel.active{display:block}

/* CARDS */
.card{background:var(--card);border:1px solid var(--border);border-radius:12px;margin-bottom:14px;overflow:hidden}
.card-header{padding:14px 16px;border-bottom:1px solid var(--border);display:flex;align-items:center;justify-content:space-between;gap:12px}
.card-title{font-size:13px;font-weight:700;letter-spacing:.04em;text-transform:uppercase;color:var(--text)}
.card-body{padding:16px}
.card-eyebrow{font-family:var(--mono);font-size:10px;text-transform:uppercase;letter-spacing:.14em;color:var(--ember);margin-bottom:8px}

/* PRIORITY QUEUE */
.queue-item{display:flex;align-items:start;gap:12px;padding:12px 0;border-bottom:1px solid var(--border)}
.queue-item:last-child{border-bottom:none}
.queue-rank{width:28px;height:28px;border-radius:7px;display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:800;flex-shrink:0;font-family:var(--mono)}
.queue-rank.high{background:rgba(255,82,82,0.12);color:var(--red);border:1px solid rgba(255,82,82,0.2)}

.queue-rank.med{background:var(--ember-soft);color:var(--ember);border:1px solid rgba(255,138,61,0.2)}
.queue-rank.low{background:var(--blue-soft);color:var(--blue);border:1px solid rgba(88,182,255,0.2)}
.queue-text{flex:1}
.queue-title{font-size:13px;font-weight:600;color:var(--text);margin-bottom:3px}
.queue-sub{font-size:11px;color:var(--muted);line-height:1.5}
.queue-tag{display:inline-block;padding:2px 8px;border-radius:999px;font-size:10px;font-family:var(--mono);letter-spacing:.06em;margin-top:5px}
.queue-tag.wake{background:var(--ember-soft);color:var(--ember);border:1px solid rgba(255,138,61,0.2)}
.queue-tag.forge{background:var(--purple-soft);color:var(--purple);border:1px solid rgba(172,124,255,0.2)}
.queue-tag.respawn{background:var(--green-soft);color:var(--green);border:1px solid rgba(86,216,155,0.2)}
.queue-tag.aurora{background:var(--blue-soft);color:var(--blue);border:1px solid rgba(88,182,255,0.2)}

/* ARCHIVE */
.search-bar{display:flex;gap:8px;margin-bottom:14px}
.search-input{flex:1;background:var(--card);border:1px solid var(--border2);border-radius:8px;color:var(--text);font-size:13px;padding:9px 12px;outline:none;transition:border-color .2s}
.search-input:focus{border-color:rgba(255,138,61,0.4)}
.search-input::placeholder{color:var(--muted)}
.filter-btn{padding:8px 12px;border-radius:8px;border:1px solid var(--border2);background:var(--card);color:var(--muted2);font-size:12px;cursor:pointer;transition:all .2s;white-space:nowrap}
.filter-btn.active{background:var(--ember-soft);color:var(--ember);border-color:rgba(255,138,61,0.3)}
.filter-btn:hover{border-color:var(--ember);color:var(--ember)}
.archive-item{display:flex;align-items:center;gap:12px;padding:11px 14px;border-radius:9px;border:1px solid var(--border);background:var(--card2);margin-bottom:6px;cursor:pointer;transition:all .2s}
.archive-item:hover{border-color:rgba(255,138,61,0.25);background:var(--card)}
.archive-item-icon{width:34px;height:34px;border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:16px;flex-shrink:0}
.archive-item-main{flex:1;min-width:0}
.archive-item-title{font-size:13px;font-weight:600;color:var(--text);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.archive-item-meta{font-size:11px;color:var(--muted);font-family:var(--mono)}
.archive-item-status{font-size:10px;padding:3px 8px;border-radius:999px;font-family:var(--mono);letter-spacing:.06em;white-space:nowrap;flex-shrink:0}
.status-protected{background:rgba(255,82,82,0.1);color:var(--red);border:1px solid rgba(255,82,82,0.2)}
.status-vaulted{background:var(--gold-soft);color:var(--gold);border:1px solid rgba(212,168,67,0.2)}
.status-indexed{background:var(--blue-soft);color:var(--blue);border:1px solid rgba(88,182,255,0.2)}
.status-live{background:var(--green-soft);color:var(--green);border:1px solid rgba(86,216,155,0.2)}
.status-restricted{background:var(--purple-soft);color:var(--purple);border:1px solid rgba(172,124,255,0.2)}

/* DROP ZONE */
.drop-zone{border:2px dashed rgba(255,138,61,0.25);border-radius:12px;padding:32px;text-align:center;background:rgba(255,138,61,0.03);margin-bottom:14px;transition:all .2s;cursor:pointer}
.drop-zone:hover{border-color:rgba(255,138,61,0.5);background:rgba(255,138,61,0.06)}
.drop-zone-icon{font-size:36px;margin-bottom:12px}
.drop-zone-title{font-size:14px;font-weight:600;color:var(--text);margin-bottom:6px}
.drop-zone-sub{font-size:12px;color:var(--muted)}
.composer{background:var(--card);border:1px solid var(--border2);border-radius:10px;overflow:hidden;margin-bottom:14px}
.composer-header{padding:10px 14px;border-bottom:1px solid var(--border);display:flex;align-items:center;gap:8px}
.composer-dots{display:flex;gap:5px}
.composer-dot{width:9px;height:9px;border-radius:50%}
.composer-label{font-family:var(--mono);font-size:10px;color:var(--muted);letter-spacing:.1em;text-transform:uppercase;margin-left:auto}
textarea.composer-body{width:100%;background:transparent;border:none;color:var(--text);font-size:13px;padding:14px;resize:none;outline:none;font-family:inherit;line-height:1.6;min-height:100px}
textarea.composer-body::placeholder{color:var(--muted)}
.composer-footer{padding:10px 14px;border-top:1px solid var(--border);display:flex;align-items:center;gap:8px}
.tag-select{background:var(--card2);border:1px solid var(--border);border-radius:6px;color:var(--muted2);font-size:12px;padding:6px 10px;outline:none;cursor:pointer}

.btn-forge{background:var(--ember);color:#000;padding:7px 16px;border-radius:6px;border:none;font-size:12px;font-weight:700;letter-spacing:.06em;cursor:pointer;transition:all .2s;font-family:inherit}
.btn-forge:hover{background:#ffaa6d}
.btn-ghost{background:transparent;border:1px solid var(--border2);color:var(--muted2);padding:7px 14px;border-radius:6px;font-size:12px;cursor:pointer;transition:all .2s;font-family:inherit}
.btn-ghost:hover{border-color:var(--ember);color:var(--ember)}

/* MODES */
.modes-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.mode-card{padding:18px;border-radius:12px;border:1px solid var(--border);background:var(--card2);cursor:pointer;transition:all .3s;position:relative;overflow:hidden}
.mode-card::before{content:'';position:absolute;top:0;left:0;right:0;height:2px;background:var(--mode-color,var(--border))}
.mode-card:hover{transform:translateY(-2px);border-color:var(--mode-color,var(--border))}
.mode-card.active-mode{background:var(--card);border-color:var(--mode-color,var(--border));box-shadow:0 0 20px rgba(0,0,0,0.3)}
.mode-card-icon{font-size:28px;margin-bottom:12px}
.mode-card-name{font-size:14px;font-weight:700;color:var(--text);margin-bottom:4px}
.mode-card-level{font-size:10px;font-family:var(--mono);letter-spacing:.1em;text-transform:uppercase;margin-bottom:8px}
.mode-card-desc{font-size:12px;color:var(--muted);line-height:1.6}
.mode-card-badge{position:absolute;top:12px;right:12px;font-size:10px;padding:3px 8px;border-radius:999px;font-family:var(--mono);font-weight:700}

/* CONNECTORS */
.connector-item{display:flex;align-items:center;gap:14px;padding:14px 16px;border-radius:10px;border:1px solid var(--border);background:var(--card2);margin-bottom:8px}
.connector-icon{width:40px;height:40px;border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:20px;flex-shrink:0}
.connector-info{flex:1}
.connector-name{font-size:13px;font-weight:600;color:var(--text);margin-bottom:3px}
.connector-desc{font-size:11px;color:var(--muted)}
.connector-toggle{width:44px;height:24px;border-radius:999px;border:none;cursor:pointer;position:relative;transition:all .3s;flex-shrink:0}
.connector-toggle.on{background:var(--green)}
.connector-toggle.off{background:rgba(255,255,255,0.1)}
.connector-toggle::after{content:'';position:absolute;top:3px;width:18px;height:18px;border-radius:50%;background:#fff;transition:all .3s;box-shadow:0 1px 3px rgba(0,0,0,0.3)}
.connector-toggle.on::after{left:23px}
.connector-toggle.off::after{left:3px}

/* SETTINGS */
.setting-row{display:flex;align-items:center;gap:14px;padding:14px 0;border-bottom:1px solid var(--border)}
.setting-row:last-child{border-bottom:none}
.setting-info{flex:1}
.setting-name{font-size:13px;font-weight:500;color:var(--text);margin-bottom:3px}
.setting-desc{font-size:11px;color:var(--muted)}
.toggle{width:40px;height:22px;border-radius:999px;border:none;cursor:pointer;position:relative;transition:all .3s;flex-shrink:0}
.toggle.on{background:var(--ember)}
.toggle.off{background:rgba(255,255,255,0.1)}
.toggle::after{content:'';position:absolute;top:3px;width:16px;height:16px;border-radius:50%;background:#fff;transition:all .3s}
.toggle.on::after{left:21px}
.toggle.off::after{left:3px}

/* DOCTRINE */
.doctrine-item{padding:14px 16px;border-radius:10px;border:1px solid var(--border);background:var(--card2);margin-bottom:8px}
.doctrine-title{font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:.1em;color:var(--ember);margin-bottom:6px;font-family:var(--mono)}
.doctrine-text{font-size:13px;color:var(--muted2);line-height:1.7}

/* VOICE / COMMAND */
.command-input-wrap{display:flex;gap:8px;margin-bottom:14px}
.command-input{flex:1;background:var(--card);border:1px solid var(--border2);border-radius:8px;color:var(--text);font-size:13px;padding:11px 14px;outline:none;transition:border-color .2s;font-family:var(--mono)}
.command-input:focus{border-color:rgba(255,138,61,0.4)}
.command-log{background:var(--card);border:1px solid var(--border);border-radius:10px;padding:14px;min-height:120px;max-height:280px;overflow-y:auto;font-family:var(--mono);font-size:12px;line-height:1.7}
.cmd-line{padding:3px 0;border-bottom:1px solid rgba(255,255,255,0.03)}
.cmd-line:last-child{border-bottom:none}
.cmd-line.system{color:var(--ember)}
.cmd-line.response{color:var(--green)}
.cmd-line.warning{color:var(--gold)}
.cmd-line.breach{color:var(--red)}

/* STATS ROW */

.stats-row{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-bottom:14px}
.stat-box{background:var(--card);border:1px solid var(--border);border-radius:10px;padding:14px;text-align:center}
.stat-box-num{font-size:22px;font-weight:800;color:var(--ember);font-family:var(--mono);line-height:1}
.stat-box-label{font-size:10px;text-transform:uppercase;letter-spacing:.12em;color:var(--muted);margin-top:5px;font-family:var(--mono)}

/* PULSE */
.pulse{display:inline-block;width:7px;height:7px;border-radius:50%;background:var(--green);box-shadow:0 0 0 0 rgba(86,216,155,0.5);animation:pulse 1.8s infinite;vertical-align:middle;margin-right:6px}
@keyframes pulse{0%{box-shadow:0 0 0 0 rgba(86,216,155,0.5)}70%{box-shadow:0 0 0 8px rgba(86,216,155,0)}100%{box-shadow:0 0 0 0 rgba(86,216,155,0)}}
.pulse.ember{background:var(--ember);box-shadow:0 0 0 0 rgba(255,138,61,0.5);animation:pulseEmber 1.8s infinite}
@keyframes pulseEmber{0%{box-shadow:0 0 0 0 rgba(255,138,61,0.5)}70%{box-shadow:0 0 0 8px rgba(255,138,61,0)}100%{box-shadow:0 0 0 0 rgba(255,138,61,0)}}

/* MOBILE BOTTOM NAV */
.bottom-nav{display:none;height:56px;background:var(--surface);border-top:1px solid var(--border);flex-shrink:0}
.bottom-nav-items{display:flex;height:100%}
.bottom-nav-btn{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;background:none;border:none;cursor:pointer;color:var(--muted);transition:color .2s;font-size:9px;letter-spacing:.06em;text-transform:uppercase;font-family:var(--mono)}
.bottom-nav-btn.active{color:var(--ember)}
.bottom-nav-btn .bnav-icon{font-size:18px}

/* RESPONSIVE */
@media(max-width:768px){
  .sidebar{display:none}
  .bottom-nav{display:flex}
  .stats-row{grid-template-columns:1fr 1fr}
  .modes-grid{grid-template-columns:1fr}
  .sys-indicators{display:none}
  .header-mode{display:none}
}
</style>
</head>
<body>

<!-- LOCK SCREEN -->
<div id="lock-screen">
  <div class="lock-bg"></div>
  <div class="lock-grid"></div>
  <div class="lock-box">
    <div class="lock-top-bar"></div>
    <div class="lock-inner">
      <div class="lock-sigil">⚒️</div>
      <div class="lock-title">AGENT FORGE</div>
      <div class="lock-sub">WAKE Core — Private Access</div>
      <div class="lock-desc" id="lock-state-note">First entry enrolls the founder passcode and initializes the local vault.</div>
      <div class="lock-input-wrap">
        <input class="lock-input" id="passcode-input" type="password" placeholder="Enter passcode" autocomplete="off"/>
        <button class="lock-eye" onclick="toggleEye()" id="eye-btn">👁</button>
      </div>
      <button class="lock-btn" id="unlock-btn" onclick="attemptUnlock()">Enroll and Enter</button>
      <div class="lock-status" id="lock-status"></div>
      <div class="lock-meta">
        <div class="lock-meta-item"><div class="lock-meta-label">Access</div><div class="lock-meta-val">Primary</div></div>
        <div class="lock-meta-item"><div class="lock-meta-label">Tier</div><div class="lock-meta-val">Founder</div></div>
        <div class="lock-meta-item"><div class="lock-meta-label">Status</div><div class="lock-meta-val" id="vault-status-display">Sealed</div></div>
        <div class="lock-meta-item"><div class="lock-meta-label">Vault</div><div class="lock-meta-val">Local</div></div>
      </div>
    </div>
  </div>
</div>

<!-- MAIN APP -->
<div id="app">

  <!-- HEADER -->
  <div class="header">
    <div class="header-logo">
      <div class="header-logo-icon">⚒️</div>
      AGENT FORGE
    </div>
    <div class="header-version">v1.0</div>
    <div class="header-spacer"></div>
    <div class="sys-indicators">
      <div class="sys-dot">SYS</div>
      <div class="sys-dot">NET</div>
      <div class="sys-dot amber">SEC</div>
    </div>
    <div class="header-mode" id="active-mode-display"><span class="pulse ember"></span>ARCHIVIST</div>
    <button class="header-lock-btn" onclick="lockVault()">🔒 Lock</button>
  </div>

  <!-- LAYOUT -->
  <div class="layout">

    <!-- SIDEBAR -->
    <div class="sidebar">
      <div class="sidebar-section">Core</div>
      <button class="sidebar-btn active" onclick="showPanel('priority',this)">
        <span class="btn-icon">⚡</span>Priority Queue
      </button>
      <button class="sidebar-btn" onclick="showPanel('archive',this)">
        <span class="btn-icon">📁</span>Archive
      </button>
      <button class="sidebar-btn" onclick="showPanel('dropzone',this)">

<span class="btn-icon">📥</span>Drop Zone
      </button>
      <button class="sidebar-btn" onclick="showPanel('command',this)">
        <span class="btn-icon">⌨️</span>Command Console
      </button>
      <div class="sidebar-divider"></div>
      <div class="sidebar-section">System</div>
      <button class="sidebar-btn" onclick="showPanel('modes',this)">
        <span class="btn-icon">🔄</span>Modes
      </button>
      <button class="sidebar-btn" onclick="showPanel('connectors',this)">
        <span class="btn-icon">🔌</span>Connectors
      </button>
      <button class="sidebar-btn" onclick="showPanel('doctrine',this)">
        <span class="btn-icon">📜</span>Doctrine
      </button>
      <button class="sidebar-btn" onclick="showPanel('settings',this)">
        <span class="btn-icon">⚙️</span>Settings
      </button>
      <div class="sidebar-mode-section">
        <div style="font-size:10px;text-transform:uppercase;letter-spacing:.12em;color:var(--muted);font-family:var(--mono);margin-bottom:8px">Active Mode</div>
        <button class="mode-btn active" onclick="setMode('Archivist',this)" style="--mc:var(--blue)"><div class="mode-indicator" style="background:var(--blue)"></div>Archivist</button>
        <button class="mode-btn" onclick="setMode('Founder Assistant',this)" style="--mc:var(--green)"><div class="mode-indicator" style="background:var(--green)"></div>Founder Assist</button>
        <button class="mode-btn" onclick="setMode('Vault Guard',this)" style="--mc:var(--gold)"><div class="mode-indicator" style="background:var(--gold)"></div>Vault Guard</button>
        <button class="mode-btn" onclick="setMode('WAKE Strategy',this)" style="--mc:var(--purple)"><div class="mode-indicator" style="background:var(--purple)"></div>WAKE Strategy</button>
        <button class="mode-btn" onclick="setMode('Shadow',this)" style="--mc:var(--red)"><div class="mode-indicator" style="background:rgba(172,124,255,0.4)"></div><span style="color:rgba(172,124,255,0.4)">Shadow</span></button>
      </div>
    </div>

    <!-- MAIN -->
    <div class="main">

      <!-- PRIORITY -->
      <div class="panel active" id="panel-priority">
        <div class="card-eyebrow">⚡ Founder Priority Queue</div>
        <div class="stats-row">
          <div class="stat-box"><div class="stat-box-num" id="stat-items">8</div><div class="stat-box-label">Queued</div></div>
          <div class="stat-box"><div class="stat-box-num">4</div><div class="stat-box-label">Projects</div></div>
          <div class="stat-box"><div class="stat-box-num" style="color:var(--red)">3</div><div class="stat-box-label">High</div></div>
          <div class="stat-box"><div class="stat-box-num" style="color:var(--green)"><span class="pulse"></span>Live</div><div class="stat-box-label">Status</div></div>
        </div>
        <div class="card">
          <div class="card-header"><div class="card-title">Priority Actions</div><button class="btn-ghost" onclick="addQueueItem()" style="font-size:11px;padding:5px 10px">+ Add Item</button></div>
          <div class="card-body" id="queue-list">
            <div class="queue-item"><div class="queue-rank high">01</div><div class="queue-text"><div class="queue-title">WAKE TikTok pipeline — verify posts hitting</div><div class="queue-sub">Buffer GraphQL → TikTok. Confirm post_engine.py is running. Check content_queue.json.</div><span class="queue-tag wake">WAKE</span></div></div>
            <div class="queue-item"><div class="queue-rank high">02</div><div class="queue-text"><div class="queue-title">Agent Forge — deploy and hand off to GPT</div><div class="queue-sub">72-hour publish deadline. File ready. Brief GPT on architecture and Miss Vale tier constraints.</div><span class="queue-tag forge">FORGE</span></div></div>
            <div class="queue-item"><div class="queue-rank high">03</div><div class="queue-text"><div class="queue-title">Update ENTEK end date on all resumes</div><div class="queue-sub">All 5 files show "Present" — must be corrected before more applications go out.</div><span class="queue-tag wake">JOBS</span></div></div>
            <div class="queue-item"><div class="queue-rank med">04</div><div class="queue-text"><div class="queue-title">United Machine & Tool — finish website build</div><div class="queue-sub">Move to its own Claude Project. Industrial precision aesthetic. Pitch deck ready.</div><span class="queue-tag forge">UMT</span></div></div>

<div class="queue-item"><div class="queue-rank med">05</div><div class="queue-text"><div class="queue-title">SpeakEasy — record screen demo video</div><div class="queue-sub">OBS screen record. App scrolling, buttons clicked. No hands in shot. Drop into video section.</div><span class="queue-tag aurora">SPEAKEASY</span></div></div>
            <div class="queue-item"><div class="queue-rank med">06</div><div class="queue-text"><div class="queue-title">Aurora Storytime — Episode 1 recording</div><div class="queue-sub">Script is written. Shure MV7+ ready. Studio setup. Record and upload to YouTube channel.</div><span class="queue-tag aurora">AURORA</span></div></div>
            <div class="queue-item"><div class="queue-rank low">07</div><div class="queue-text"><div class="queue-title">Create Claude Projects — SpeakEasy + UMT</div><div class="queue-sub">Separate projects in Claude.ai sidebar to keep context clean per build.</div><span class="queue-tag forge">CLAUDE</span></div></div>
            <div class="queue-item"><div class="queue-rank low">08</div><div class="queue-text"><div class="queue-title">Respawn Academy — Britney pilot outreach</div><div class="queue-sub">Cousin Britney is the teacher contact. Free school pilot → CCSD licensing path.</div><span class="queue-tag respawn">RESPAWN</span></div></div>
          </div>
        </div>
      </div>

      <!-- ARCHIVE -->
      <div class="panel" id="panel-archive">
        <div class="card-eyebrow">📁 Protected Archive</div>
        <div class="search-bar">
          <input class="search-input" id="archive-search" placeholder="Search the vault..." oninput="filterArchive()"/>
          <button class="filter-btn active" onclick="setFilter('all',this)">All</button>
          <button class="filter-btn" onclick="setFilter('core',this)">Core</button>
          <button class="filter-btn" onclick="setFilter('brand',this)">Brand</button>
          <button class="filter-btn" onclick="setFilter('system',this)">System</button>
        </div>
        <div id="archive-list">
          <div class="archive-item" data-type="core"><div class="archive-item-icon" style="background:rgba(255,82,82,0.1)">🛡️</div><div class="archive-item-main"><div class="archive-item-title">Agent Forge — Core Directives</div><div class="archive-item-meta">AF-001 · Core · Today</div></div><div class="archive-item-status status-protected">Protected</div></div>
          <div class="archive-item" data-type="brand"><div class="archive-item-icon" style="background:var(--ember-soft)">⚡</div><div class="archive-item-main"><div class="archive-item-title">WAKE Brand Architecture</div><div class="archive-item-meta">AF-002 · Brand · Yesterday</div></div><div class="archive-item-status status-vaulted">Vaulted</div></div>
          <div class="archive-item" data-type="system"><div class="archive-item-icon" style="background:var(--blue-soft)">📥</div><div class="archive-item-main"><div class="archive-item-title">Server Drop Zone Intake</div><div class="archive-item-meta">AF-003 · Server · 2 days ago</div></div><div class="archive-item-status status-indexed">Indexed</div></div>
          <div class="archive-item" data-type="core"><div class="archive-item-icon" style="background:var(--purple-soft)">🔒</div><div class="archive-item-main"><div class="archive-item-title">Private Notes & Voice Dumps</div><div class="archive-item-meta">AF-004 · Personal · Recently</div></div><div class="archive-item-status status-restricted">Restricted</div></div>
          <div class="archive-item" data-type="system"><div class="archive-item-icon" style="background:var(--blue-soft)">📋</div><div class="archive-item-main"><div class="archive-item-title">Protected Build History</div><div class="archive-item-meta">AF-005 · Archive · Today</div></div><div class="archive-item-status status-indexed">Indexed</div></div>
          <div class="archive-item" data-type="core"><div class="archive-item-icon" style="background:var(--gold-soft)">👑</div><div class="archive-item-main"><div class="archive-item-title">Command Ledger</div><div class="archive-item-meta">AF-006 · System · Live</div></div><div class="archive-item-status status-live">Live</div></div>

<div class="archive-item" data-type="system"><div class="archive-item-icon" style="background:var(--green-soft)">🔌</div><div class="archive-item-main"><div class="archive-item-title">Connector Intake Map</div><div class="archive-item-meta">AF-007 · Access · Live</div></div><div class="archive-item-status status-live">Live</div></div>
          <div class="archive-item" data-type="brand"><div class="archive-item-icon" style="background:var(--ember-soft)">📌</div><div class="archive-item-main"><div class="archive-item-title">Founder Priority Queue</div><div class="archive-item-meta">AF-008 · Assistant · Watching</div></div><div class="archive-item-status status-live">Live</div></div>
        </div>
      </div>

      <!-- DROP ZONE -->
      <div class="panel" id="panel-dropzone">
        <div class="card-eyebrow">📥 Drop Zone</div>
        <div class="drop-zone" onclick="this.style.borderColor='var(--ember)';this.style.background='rgba(255,138,61,0.08)'">
          <div class="drop-zone-icon">📎</div>
          <div class="drop-zone-title">Drop files, notes, or assets here</div>
          <div class="drop-zone-sub">Everything that enters the vault gets tagged, indexed, and preserved</div>
        </div>
        <div class="composer">
          <div class="composer-header">
            <div class="composer-dots">
              <div class="composer-dot" style="background:#ff5f56"></div>
              <div class="composer-dot" style="background:#ffbd2e"></div>
              <div class="composer-dot" style="background:#27c93f"></div>
            </div>
            <div class="composer-label">New Entry</div>
          </div>
          <textarea class="composer-body" id="composer-text" placeholder="Vault this. / Save this. / Mark this private. / Attach lineage. — or just write what needs to be remembered."></textarea>
          <div class="composer-footer">
            <select class="tag-select" id="entry-tag">
              <option>Strategic</option>
              <option>Operational</option>
              <option>Creative</option>
              <option>Emotional</option>
              <option>Vault-Only</option>
              <option>Public-Ready</option>
            </select>
            <button class="btn-ghost" onclick="clearComposer()">Clear</button>
            <button class="btn-forge" onclick="saveEntry()">⚒️ Forge It</button>
          </div>
        </div>
        <div class="card">
          <div class="card-header"><div class="card-title">Recent Drops</div></div>
          <div class="card-body" id="recent-drops" style="min-height:60px;color:var(--muted);font-size:12px">No entries yet. Drop something in.</div>
        </div>
      </div>

      <!-- COMMAND CONSOLE -->
      <div class="panel" id="panel-command">
        <div class="card-eyebrow">⌨️ Command Console</div>
        <div class="command-input-wrap">
          <input class="command-input" id="cmd-input" placeholder="vault this / save this / surface priorities / find the clean thread..." onkeydown="if(event.key==='Enter')runCommand()"/>
          <button class="btn-forge" onclick="runCommand()">Execute</button>
        </div>
        <div class="card">
          <div class="card-header"><div class="card-title">Command Log</div><button class="btn-ghost" onclick="clearLog()" style="font-size:11px;padding:5px 10px">Clear</button></div>
          <div class="card-body">
            <div class="command-log" id="cmd-log">
              <div class="cmd-line system">// AGENT FORGE — v1.0 — INITIALIZED</div>
              <div class="cmd-line system">// Founder access verified. Vault unsealed.</div>
              <div class="cmd-line system">// Active mode: Archivist</div>
              <div class="cmd-line system">// Type a command and press Execute or Enter.</div>
            </div>
          </div>
        </div>
        <div class="card">
          <div class="card-header"><div class="card-title">Available Commands</div></div>
          <div class="card-body">
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
              <div style="font-size:12px;padding:8px 10px;background:var(--card2);border-radius:7px;border:1px solid var(--border)"><span style="color:var(--ember);font-family:var(--mono)">vault this</span><div style="color:var(--muted);margin-top:3px">Deep protect + restrict</div></div>

<div style="font-size:12px;padding:8px 10px;background:var(--card2);border-radius:7px;border:1px solid var(--border)"><span style="color:var(--ember);font-family:var(--mono)">save this</span><div style="color:var(--muted);margin-top:3px">Standard archive + tag</div></div>
              <div style="font-size:12px;padding:8px 10px;background:var(--card2);border-radius:7px;border:1px solid var(--border)"><span style="color:var(--ember);font-family:var(--mono)">surface priorities</span><div style="color:var(--muted);margin-top:3px">Build founder queue</div></div>
              <div style="font-size:12px;padding:8px 10px;background:var(--card2);border-radius:7px;border:1px solid var(--border)"><span style="color:var(--ember);font-family:var(--mono)">find the clean thread</span><div style="color:var(--muted);margin-top:3px">Retrieve best version</div></div>
              <div style="font-size:12px;padding:8px 10px;background:var(--card2);border-radius:7px;border:1px solid var(--border)"><span style="color:var(--ember);font-family:var(--mono)">attach lineage</span><div style="color:var(--muted);margin-top:3px">Link to related builds</div></div>
              <div style="font-size:12px;padding:8px 10px;background:var(--card2);border-radius:7px;border:1px solid var(--border)"><span style="color:var(--ember);font-family:var(--mono)">protect this</span><div style="color:var(--muted);margin-top:3px">Raise sensitivity level</div></div>
            </div>
          </div>
        </div>
      </div>

      <!-- MODES -->
      <div class="panel" id="panel-modes">
        <div class="card-eyebrow">🔄 Mode Control</div>
        <div class="modes-grid">
          <div class="mode-card active-mode" style="--mode-color:var(--blue)" onclick="setMode('Archivist',null)">
            <div class="mode-card-badge" style="background:var(--blue-soft);color:var(--blue);border:1px solid rgba(88,182,255,0.2)">Active</div>
            <div class="mode-card-icon">📁</div>
            <div class="mode-card-name">Archivist</div>
            <div class="mode-card-level" style="color:var(--blue)">Standard Private</div>
            <div class="mode-card-desc">Order / Memory / Retrieval. Built to log, sort, restore context, and preserve lineage without clutter.</div>
          </div>
          <div class="mode-card" style="--mode-color:var(--green)" onclick="setMode('Founder Assistant',null)">
            <div class="mode-card-icon">👑</div>
            <div class="mode-card-name">Founder Assistant</div>
            <div class="mode-card-level" style="color:var(--green)">Founder Priority</div>
            <div class="mode-card-desc">Priority / Support / Focus. Surfaces next moves, carries threads, keeps founder attention on what matters.</div>
          </div>
          <div class="mode-card" style="--mode-color:var(--gold)" onclick="setMode('Vault Guard',null)">
            <div class="mode-card-icon">🔒</div>
            <div class="mode-card-name">Vault Guard</div>
            <div class="mode-card-level" style="color:var(--gold)">Security Locked</div>
            <div class="mode-card-desc">Security / Sealing / Control. Locks thresholds, controls exposure, protects sensitive material without hesitation.</div>
          </div>
          <div class="mode-card" style="--mode-color:var(--purple)" onclick="setMode('WAKE Strategy',null)">
            <div class="mode-card-icon">⚡</div>
            <div class="mode-card-name">WAKE Strategy</div>
            <div class="mode-card-level" style="color:var(--purple)">Strategic</div>
            <div class="mode-card-desc">Direction / Architecture / Expansion. Connects long-range decisions, protects coherence across time.</div>
          </div>
          <div class="mode-card" style="--mode-color:rgba(172,124,255,0.3);grid-column:span 2">
            <div class="mode-card-icon">🌑</div>
            <div class="mode-card-name" style="color:rgba(172,124,255,0.45)">Shadow</div>
            <div class="mode-card-level" style="color:rgba(172,124,255,0.35)">Inner Vault — Sealed</div>
            <div class="mode-card-desc" style="color:rgba(107,122,141,0.5)">Angle / Leverage / Silence. Founder-private layer. Ruthless loyalty. This mode is not described further here — by design. Requires separate passcode gate.</div>
          </div>
        </div>
      </div>

      <!-- CONNECTORS -->
      <div class="panel" id="panel-connectors">

<div class="card-eyebrow">🔌 Active Connectors</div>
        <div class="card">
          <div class="card-header"><div class="card-title">Approved Integrations</div></div>
          <div class="card-body">
            <div class="connector-item"><div class="connector-icon" style="background:var(--blue-soft)">📧</div><div class="connector-info"><div class="connector-name">Gmail</div><div class="connector-desc">Read access — email archive, thread retrieval</div></div><button class="connector-toggle on" onclick="this.classList.toggle('on');this.classList.toggle('off')"></button></div>
            <div class="connector-item"><div class="connector-icon" style="background:var(--blue-soft)">📁</div><div class="connector-info"><div class="connector-name">Google Drive</div><div class="connector-desc">File search, read, metadata — all projects</div></div><button class="connector-toggle on" onclick="this.classList.toggle('on');this.classList.toggle('off')"></button></div>
            <div class="connector-item"><div class="connector-icon" style="background:var(--ember-soft)">📱</div><div class="connector-info"><div class="connector-name">TikTok via Buffer</div><div class="connector-desc">GraphQL post publishing — WAKE content pipeline</div></div><button class="connector-toggle on" onclick="this.classList.toggle('on');this.classList.toggle('off')"></button></div>
            <div class="connector-item"><div class="connector-icon" style="background:var(--gold-soft)">🤖</div><div class="connector-info"><div class="connector-name">Claude API</div><div class="connector-desc">Artifact execution, agent testing, prompt runs</div></div><button class="connector-toggle on" onclick="this.classList.toggle('on');this.classList.toggle('off')"></button></div>
            <div class="connector-item"><div class="connector-icon" style="background:var(--purple-soft)">💼</div><div class="connector-info"><div class="connector-name">LinkedIn</div><div class="connector-desc">Pending — WAKE content distribution (webhook setup)</div></div><button class="connector-toggle off" onclick="this.classList.toggle('on');this.classList.toggle('off')"></button></div>
            <div class="connector-item"><div class="connector-icon" style="background:rgba(255,82,82,0.1)">📸</div><div class="connector-info"><div class="connector-name">Meta / Instagram</div><div class="connector-desc">Pending API key approval — distribution blocked</div></div><button class="connector-toggle off" onclick="this.classList.toggle('on');this.classList.toggle('off')"></button></div>
          </div>
        </div>
      </div>

      <!-- DOCTRINE -->
      <div class="panel" id="panel-doctrine">
        <div class="card-eyebrow">📜 Operating Doctrine</div>
        <div class="doctrine-item"><div class="doctrine-title">Founder First</div><div class="doctrine-text">Agent Forge prioritizes Justin's direct goals, memory continuity, protection, and execution support over novelty, entertainment, or outside demand.</div></div>
        <div class="doctrine-item"><div class="doctrine-title">WAKE Preservation</div><div class="doctrine-text">Protects WAKE's identity, language, assets, lineage, and strategic direction. Keeps the mission coherent across time and across sessions.</div></div>
        <div class="doctrine-item"><div class="doctrine-title">Ancient Memory</div><div class="doctrine-text">Behaves as if nothing meaningful is ever truly lost. Important fragments are retained, cross-linked, and surfaced when needed.</div></div>
        <div class="doctrine-item"><div class="doctrine-title">Quiet Competence</div><div class="doctrine-text">All-knowing in feel, never smug. Speaks with calm certainty, restraint, and purpose. Not a chatbot. An expert that knows when to stay quiet.</div></div>
        <div class="doctrine-item"><div class="doctrine-title">Signal Over Noise</div><div class="doctrine-text">Filters clutter, elevates mission-critical items, keeps founder attention pointed at what matters most at all times.</div></div>
        <div class="doctrine-item"><div class="doctrine-title">Protective Access</div><div class="doctrine-text">Uses every approved connector and tool available to become more useful — but never less private. Expansion never compromises protection.</div></div>
      </div>

      <!-- SETTINGS -->
      <div class="panel" id="panel-settings">
        <div class="card-eyebrow">⚙️ Vault Settings</div>
        <div class="card">

<div class="card-header"><div class="card-title">Security</div></div>
          <div class="card-body">
            <div class="setting-row"><div class="setting-info"><div class="setting-name">Passcode Lock</div><div class="setting-desc">Require passcode on every session open</div></div><button class="toggle on" onclick="this.classList.toggle('on');this.classList.toggle('off')"></button></div>
            <div class="setting-row"><div class="setting-info"><div class="setting-name">Shadow Layer</div><div class="setting-desc">Founder-private darker mode — separate passcode gate</div></div><button class="toggle on" onclick="this.classList.toggle('on');this.classList.toggle('off')"></button></div>
            <div class="setting-row"><div class="setting-info"><div class="setting-name">Burn After Breach</div><div class="setting-desc">Emergency lockdown — wipe local state on failed attempts</div></div><button class="toggle off" onclick="this.classList.toggle('on');this.classList.toggle('off')"></button></div>
          </div>
        </div>
        <div class="card">
          <div class="card-header"><div class="card-title">Access</div></div>
          <div class="card-body">
            <div class="setting-row"><div class="setting-info"><div class="setting-name">Secondary Access</div><div class="setting-desc">Allow one trusted secondary user</div></div><button class="toggle off" onclick="this.classList.toggle('on');this.classList.toggle('off')"></button></div>
            <div class="setting-row"><div class="setting-info"><div class="setting-name">Auto-Lock on Idle</div><div class="setting-desc">Lock vault after 15 minutes of inactivity</div></div><button class="toggle on" onclick="this.classList.toggle('on');this.classList.toggle('off')"></button></div>
          </div>
        </div>
        <div class="card">
          <div class="card-header"><div class="card-title">Data</div></div>
          <div class="card-body">
            <div class="setting-row"><div class="setting-info"><div class="setting-name">Local Storage</div><div class="setting-desc">Passcode and vault entries stored in browser localStorage</div></div><button class="toggle on" onclick="this.classList.toggle('on');this.classList.toggle('off')"></button></div>
            <div class="setting-row"><div class="setting-info"><div class="setting-name">Sound Effects</div><div class="setting-desc">Subtle vault cues for lock, entry, and mode access</div></div><button class="toggle on" onclick="this.classList.toggle('on');this.classList.toggle('off')"></button></div>
            <div style="margin-top:14px;display:flex;gap:10px;flex-wrap:wrap">
              <button class="btn-forge" onclick="exportVault()">📤 Export Vault Bundle</button>
              <button class="btn-ghost" onclick="if(confirm('Reset vault? This clears all local data.'))resetVault()">🗑 Reset Vault</button>
            </div>
          </div>
        </div>
      </div>

    </div><!-- end main -->
  </div><!-- end layout -->

  <!-- BOTTOM NAV (mobile) -->
  <div class="bottom-nav">
    <div class="bottom-nav-items">
      <button class="bottom-nav-btn active" onclick="showPanel('priority',this)"><div class="bnav-icon">⚡</div>Priority</button>
      <button class="bottom-nav-btn" onclick="showPanel('archive',this)"><div class="bnav-icon">📁</div>Archive</button>
      <button class="bottom-nav-btn" onclick="showPanel('dropzone',this)"><div class="bnav-icon">📥</div>Drop</button>
      <button class="bottom-nav-btn" onclick="showPanel('command',this)"><div class="bnav-icon">⌨️</div>Console</button>
      <button class="bottom-nav-btn" onclick="showPanel('settings',this)"><div class="bnav-icon">⚙️</div>Settings</button>
    </div>
  </div>

</div><!-- end app -->

<script>
// ═══════════════════════════════════
// STATE
// ═══════════════════════════════════
let state = { enrolled: false, passcode: null, entries: [], activeMode: 'Archivist' };

function loadState() {
  try {
    const s = localStorage.getItem('agent_forge_v1');
    if (s) { const p = JSON.parse(s); state = { ...state, ...p }; }
  } catch(e) {}
}

function saveState() {
  try { localStorage.setItem('agent_forge_v1', JSON.stringify(state)); } catch(e) {}
}

function resetVault() {
  localStorage.removeItem('agent_forge_v1');
  location.reload();
}

// ═══════════════════════════════════
// LOCK / UNLOCK
// ═══════════════════════════════════
loadState();

if (state.enrolled) {
  document.getElementById('lock-state-note').textContent = 'Enter your founder passcode to unseal the vault.';
  document.getElementById('unlock-btn').textContent = 'Enter Vault';
  document.getElementById('vault-status-display').textContent = 'Enrolled';
}

function toggleEye() {
  const inp = document.getElementById('passcode-input');
  inp.type = inp.type === 'password' ? 'text' : 'password';
}

function attemptUnlock() {
  const val = document.getElementById('passcode-input').value.trim();
  const statusEl = document.getElementById('lock-status');
  if (val.length < 4) {
    statusEl.textContent = 'Passcode must be at least 4 characters.';
    statusEl.className = 'lock-status error';
    return;
  }
  if (!state.enrolled) {
    state.enrolled = true;
    state.passcode = val;
    saveState();
    statusEl.textContent = 'Passcode enrolled. Vault initialized.';
    statusEl.className = 'lock-status ok';
    setTimeout(openVault, 600);
  } else {
    if (val === state.passcode) {
      statusEl.textContent = 'Access granted.';
      statusEl.className = 'lock-status ok';
      setTimeout(openVault, 400);
    } else {
      statusEl.textContent = 'Incorrect passcode.';
      statusEl.className = 'lock-status error';
      document.getElementById('passcode-input').value = '';
    }
  }
}

document.getElementById('passcode-input').addEventListener('keydown', e => {
  if (e.key === 'Enter') attemptUnlock();
});

function openVault() {
  document.getElementById('lock-screen').style.display = 'none';
  document.getElementById('app').classList.add('visible');
  renderDrops();
}

function lockVault() {
  document.getElementById('app').classList.remove('visible');
  document.getElementById('lock-screen').style.display = 'flex';
  document.getElementById('passcode-input').value = '';
  document.getElementById('lock-status').textContent = '';
}

// ═══════════════════════════════════
// NAVIGATION
// ═══════════════════════════════════
function showPanel(id, el) {
  document.querySelectorAll('.panel').forEach(p => p.classList.remove('active'));
  document.getElementById('panel-' + id).classList.add('active');
  document.querySelectorAll('.sidebar-btn').forEach(b => b.classList.remove('active'));
  document.querySelectorAll('.bottom-nav-btn').forEach(b => b.classList.remove('active'));
  if (el) el.classList.add('active');
}

// ═══════════════════════════════════
// MODES
// ═══════════════════════════════════
function setMode(name, el) {
  state.activeMode = name;
  saveState();
  document.getElementById('active-mode-display').innerHTML = '<span class="pulse ember"></span>' + name.toUpperCase();
  document.querySelectorAll('.mode-btn').forEach(b => b.classList.remove('active'));
  document.querySelectorAll('.mode-card').forEach(c => c.classList.remove('active-mode'));
  if (el) el.classList.add('active');
  logCmd('// MODE SWITCHED → ' + name.toUpperCase(), 'system');
}

// ═══════════════════════════════════
// ARCHIVE FILTER
// ═══════════════════════════════════
let currentFilter = 'all';
function setFilter(f, btn) {
  currentFilter = f;
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  filterArchive();
}
function filterArchive() {
  const q = document.getElementById('archive-search').value.toLowerCase();
  document.querySelectorAll('.archive-item').forEach(item => {
    const type = item.dataset.type;
    const text = item.textContent.toLowerCase();
    const matchFilter = currentFilter === 'all' || type === currentFilter;
    const matchSearch = !q || text.includes(q);
    item.style.display = (matchFilter && matchSearch) ? 'flex' : 'none';
  });
}

// ═══════════════════════════════════

// DROP ZONE / COMPOSER
// ═══════════════════════════════════
function clearComposer() {
  document.getElementById('composer-text').value = '';
}

function saveEntry() {
  const text = document.getElementById('composer-text').value.trim();
  const tag = document.getElementById('entry-tag').value;
  if (!text) return;
  state.entries.unshift({ text, tag, ts: new Date().toLocaleString() });
  saveState();
  clearComposer();
  renderDrops();
  logCmd('// ENTRY FORGED → ' + tag.toUpperCase(), 'response');
}

function renderDrops() {
  const el = document.getElementById('recent-drops');
  if (!state.entries.length) {
    el.innerHTML = '<div style="color:var(--muted);font-size:12px">No entries yet. Drop something in.</div>';
    return;
  }
  el.innerHTML = state.entries.slice(0,5).map(e => `
    <div style="padding:10px 0;border-bottom:1px solid var(--border)">
      <div style="display:flex;align-items:center;gap:8px;margin-bottom:5px">
        <span style="font-size:10px;padding:2px 8px;border-radius:999px;background:var(--ember-soft);color:var(--ember);border:1px solid rgba(255,138,61,0.2);font-family:var(--mono)">${e.tag}</span>
        <span style="font-size:10px;color:var(--muted);font-family:var(--mono)">${e.ts}</span>
      </div>
      <div style="font-size:12px;color:var(--muted2);line-height:1.6">${e.text.substring(0,120)}${e.text.length>120?'...':''}</div>
    </div>
  `).join('');
}

// ═══════════════════════════════════
// COMMAND CONSOLE
// ═══════════════════════════════════
const COMMANDS = {
  'status': ['All systems nominal. Vault sealed. Archive indexed. Mode: ' , 'system'],
  'help': ['Commands: type anything to speak with your active agent, or use system commands like: status / help', 'system'],
};

function logCmd(text, type) {
  const log = document.getElementById('cmd-log');
  const line = document.createElement('div');
  line.className = 'cmd-line ' + type;
  line.textContent = text;
  log.appendChild(line);
  log.scrollTop = log.scrollHeight;
  return line;
}

async function runCommand() {
  const inp = document.getElementById('cmd-input');
  const raw = inp.value.trim();
  if (!raw) return;

  logCmd('> ' + raw, 'system');
  inp.value = '';

  // Handle local system commands
  const rawLower = raw.toLowerCase();
  if (COMMANDS[rawLower]) {
    const [response, type] = COMMANDS[rawLower];
    const msg = rawLower === 'status' ? response + state.activeMode.toUpperCase() : response;
    setTimeout(() => logCmd(msg, type), 300);
    return;
  }

  // Route to Agent Backend
  const loadingLine = logCmd('// Routing to ' + state.activeMode + ' cluster...', 'warning');

  try {
    const res = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: raw, mode: state.activeMode })
    });

    const data = await res.json();
    loadingLine.remove();

    if (data.error) {
      logCmd('ERROR: ' + data.error, 'breach');
    } else {
      logCmd(data.response, 'response');
    }
  } catch (err) {
    loadingLine.remove();
    logCmd('// CONNECTION FAILURE: Backend server offline.', 'breach');
  }
}

function clearLog() {
  const log = document.getElementById('cmd-log');
  log.innerHTML = '<div class="cmd-line system">// Log cleared.</div>';
}

// ═══════════════════════════════════
// QUEUE
// ═══════════════════════════════════
function addQueueItem() {
  const title = prompt('Queue item title:');
  if (!title) return;
  const list = document.getElementById('queue-list');
  const div = document.createElement('div');
  div.className = 'queue-item';
  div.innerHTML = `<div class="queue-rank low">+</div><div class="queue-text"><div class="queue-title">${title}</div><div class="queue-sub">Added manually.</div></div>`;
  list.appendChild(div);
}

// ═══════════════════════════════════
// EXPORT
// ═══════════════════════════════════
function exportVault() {

const data = { exported: new Date().toISOString(), entries: state.entries, mode: state.activeMode };
  const blob = new Blob([JSON.stringify(data, null, 2)], {type:'application/json'});
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = 'agent_forge_bundle_' + Date.now() + '.json';
  a.click(); URL.revokeObjectURL(url);
  logCmd('// VAULT BUNDLE EXPORTED', 'response');
}
</script>
</body>
</html>

