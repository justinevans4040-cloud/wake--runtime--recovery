Title: Live Content

Description: Fetched live

Source: https://justinevans4040-cloud.github.io/wakecodex/forgefront-systems/index.html#command

---

<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>ForgeFront Systems — Stop Running It. Install the System.</title>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600;700;900&display=swap" rel="stylesheet">
<style>
*{margin:0;padding:0;box-sizing:border-box}
:root{
--bg:#030612;--surface:#080d21;--border:#161c33;
--accent:#00d4ff;--accent2:#7c3aed;--gold:#f59e0b;
--text:#e2e8f0;--muted:#64748b;
}
body{
  background: radial-gradient(circle at 50% 0%, #080d21 0%, #030612 100%);
  background-attachment: fixed;
  color: var(--text);
  font-family: 'Inter', sans-serif;
  min-height: 100vh;
  overflow-x: hidden;
}

/* NAV */
nav{display:flex;align-items:center;justify-content:space-between;padding:1.4rem 2.5rem 0.8rem;border-bottom:1px solid var(--border);backdrop-filter:blur(12px);position:sticky;top:0;z-index:100;background:rgba(5,8,16,0.85);min-height:70px}
.nav-system-link{position:absolute;top:0.4rem;font-size:0.55rem;letter-spacing:0.15em;text-transform:uppercase;color:var(--muted);font-weight:700;opacity:0.6}
.nav-system-link.left{left:2.5rem}
.nav-system-link.right{right:2.5rem}
.nav-system-link a{color:inherit;text-decoration:none;transition:color 0.2s}
.nav-system-link a:hover{color:var(--accent)}
.logo{font-size:1.1rem;font-weight:900;letter-spacing:0.2em;background:linear-gradient(90deg,var(--accent),var(--accent2));-webkit-background-clip:text;-webkit-text-fill-color:transparent}
.nav-links{display:flex;gap:2.5rem;list-style:none}
.nav-links a{color:var(--muted);font-size:.75rem;text-decoration:none;letter-spacing:.05em;transition:color .2s}
.nav-links a:hover{color:var(--accent)}
.nav-badge{font-size:.7rem;padding:.3rem .8rem;border:1px solid var(--accent);border-radius:20px;color:var(--accent);letter-spacing:.1em}
#particles-canvas{position:fixed;top:0;left:0;width:100%;height:100%;pointer-events:none;z-index:0;opacity:.4}
nav, .top-banner, header, section, footer { position: relative; z-index: 1; }

/* AGENT MARKETPLACE */
.marketplace-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:1.2rem;margin-top:2rem}
.agent-card{background:var(--surface);border:1px solid var(--border);border-radius:14px;padding:1.8rem;cursor:pointer;transition:border-color .25s,transform .25s,box-shadow .25s;position:relative;overflow:hidden}
.agent-card::before{content:'';position:absolute;inset:0;background:radial-gradient(circle at 50% 0%,rgba(0,212,255,.07),transparent 70%);opacity:0;transition:opacity .3s}
.agent-card::after{content:'CLICK FOR DETAILS';position:absolute;bottom:1.2rem;right:1.2rem;font-size:0.6rem;letter-spacing:0.15em;font-weight:800;color:var(--accent);opacity:0;transition:opacity 0.3s, transform 0.3s;transform:translateY(10px);text-transform:uppercase;}
.agent-card:hover{border-color:var(--accent);transform:translateY(-4px);box-shadow:0 8px 40px rgba(0,212,255,.1)}
.agent-card:hover::before{opacity:1}
.agent-card:hover::after{opacity:1;transform:translateY(0);}
.agent-card.elite-card::before{background:radial-gradient(circle at 50% 0%,rgba(124,58,237,.1),transparent 70%)}
.agent-card.elite-card::after{color:#a78bfa;}
.agent-card.elite-card:hover{border-color:var(--accent2);box-shadow:0 8px 40px rgba(124,58,237,.12)}
.agent-icon{width:56px;height:56px;border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:1.3rem;margin-bottom:1.2rem;background:linear-gradient(135deg, rgba(0,212,255,.18), rgba(124,58,237,.18));background-size:cover;background-position:center;background-repeat:no-repeat}
.agent-icon.fleet-icon{background-color:rgba(0,212,255,.1);border:1px solid rgba(0,212,255,.2)}
.agent-icon.elite-icon{background-color:rgba(124,58,237,.15);border:1px solid rgba(124,58,237,.25)}
.icon-1{background-image:url('../assets/wake-emblem-original.png')}
.icon-2{background-image:url('../assets/wake-emblem-original.png');background-position:center 60%}
.icon-3{background-image:url('../assets/wake-emblem-original.png')}
.icon-4{background-image:url('../assets/wake-emblem-original.png')}
.icon-5{background-image:url('../assets/wake-emblem-original.png')}
.icon-6{background-image:url('../assets/wake-emblem-original.png')}
.icon-7{background-image:url('../assets/wake-emblem-original.png')}
.icon-8{background-image:url('../assets/wake-emblem-original.png')}
.agent-name{font-size:1rem;font-weight:700;margin-bottom:.3rem}
.agent-role{font-size:.75rem;color:var(--accent);letter-spacing:.12em;text-transform:uppercase;margin-bottom:.8rem}
.agent-card.elite-card .agent-role{color:#a78bfa}
.agent-desc{font-size:.85rem;color:var(--muted);line-height:1.6}
.agent-tag{display:inline-block;font-size:.65rem;padding:.2rem .6rem;border-radius:20px;margin-top:.9rem;font-weight:600}
.agent-tag.fleet-tag{background:rgba(0,212,255,.08);color:var(--accent);border:1px solid rgba(0,212,255,.15)}
.agent-tag.elite-tag{background:rgba(124,58,237,.1);color:#a78bfa;border:1px solid rgba(124,58,237,.2)}
.agent-status{position:absolute;top:1.2rem;right:1.2rem;display:flex;align-items:center;gap:.4rem;font-size:.65rem;color:#22c55e}
.agent-status::before{content:'';width:6px;height:6px;border-radius:50%;background:#22c55e;animation:pulse-green 2s infinite}
@keyframes pulse-green{0%,100%{box-shadow:0 0 0 0 rgba(34,197,94,.4)}50%{box-shadow:0 0 0 4px rgba(34,197,94,0)}}

/* COMMAND CENTER */
.cmd-panel{background:var(--surface);border:1px solid var(--border);border-radius:20px;overflow:hidden;max-width:900px;margin:2rem auto 0}
.cmd-header{padding:1.2rem 2rem;border-bottom:1px solid var(--border);display:flex;align-items:center;gap:1rem;background:rgba(0,0,0,.3)}
.cmd-dots{display:flex;gap:.5rem}
.cmd-dot{width:12px;height:12px;border-radius:50%}
.cmd-dot.red{background:#ef4444}
.cmd-dot.yellow{background:#f59e0b}
.cmd-dot.green{background:#22c55e}
.cmd-title{font-size:.8rem;color:var(--muted);letter-spacing:.15em;text-transform:uppercase;flex:1;text-align:center}
.cmd-body{padding:2rem}
.cmd-tabs { display: flex; background: rgba(0, 0, 0, 0.4); border-bottom: 1px solid var(--border); padding: 0 1.5rem; }
.cmd-tab { padding: 1.2rem 1.5rem; font-size: 0.75rem; color: var(--muted); font-weight: 800; letter-spacing: 0.1em; text-transform: uppercase; cursor: pointer; border-bottom: 2px solid transparent; transition: all 0.2s; position: relative; }
.cmd-tab:hover { color: #fff; background: rgba(0,212,255,0.05); }
.cmd-tab.active { color: var(--accent); border-bottom-color: var(--accent); background: rgba(0,212,255,0.08); }
.cmd-tab-content { display: none; }
.cmd-tab-content.active { display: block; animation: logAppear 0.4s ease forwards; }
.cmd-overview-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem; }
@media(max-width: 800px) { .cmd-overview-grid { grid-template-columns: 1fr; } }
.cmd-agent-list { display: flex; flex-direction: column; gap: 1rem; }
.cmd-agent-row { background: rgba(0,0,0,0.3); border: 1px solid var(--border); border-radius: 8px; padding: 1.2rem 1.5rem; display: flex; align-items: center; justify-content: space-between; transition: transform 0.2s, border-color 0.2s; }
.cmd-agent-row:hover { transform: translateX(5px); border-color: var(--accent); }
.cmd-agent-info { display: flex; flex-direction: column; gap: 0.4rem; }
.cmd-agent-name { font-weight: 800; color: #fff; font-size: 1rem; }
.cmd-agent-task { font-size: 0.85rem; color: var(--muted); }
.cmd-agent-status-badge { font-size: 0.7rem; padding: 0.3rem 0.8rem; border-radius: 20px; background: rgba(34,197,94,0.1); color: #22c55e; border: 1px solid rgba(34,197,94,0.2); display: flex; align-items: center; gap: 0.5rem; font-weight: 700; letter-spacing: 0.1em; }
.cmd-agent-status-badge.active-threat { color: #f59e0b; background: rgba(245,158,11,0.1); border-color: rgba(245,158,11,0.2); }
.cmd-agent-status-badge::before { content: ''; width: 6px; height: 6px; border-radius: 50%; background: #22c55e; animation: pulse-green 2s infinite; }
.cmd-agent-status-badge.active-threat::before { background: #f59e0b; animation: pulse-yellow 2s infinite; }
@keyframes pulse-yellow { 0%,100% { box-shadow: 0 0 0 0 rgba(245,158,11,0.4); } 50% { box-shadow: 0 0 0 4px rgba(245,158,11,0); } }
.cmd-network { height: 350px; background: rgba(0,0,0,0.4); border-radius: 10px; border: 1px solid rgba(0,212,255,0.1); position: relative; overflow: hidden; }
.network-pulse { position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); width: 100px; height: 100px; border-radius: 50%; border: 2px solid var(--accent2); animation: radar-pulse 3s infinite; opacity: 0; }
@keyframes radar-pulse { 0% { transform: translate(-50%, -50%) scale(0.5); opacity: 0.8; } 100% { transform: translate(-50%, -50%) scale(3); opacity: 0; } }
.cmd-log{background:rgba(0,0,0,.4);border-radius:10px;padding:1.2rem;font-family:'Courier New',monospace;font-size:.8rem;color:#4ade80;line-height:1.8;border:1px solid rgba(34,197,94,.1)}
.cmd-log .log-line{opacity:0;animation:logAppear .3s forwards}
.cmd-log .log-line:nth-child(1){animation-delay:.2s}
.cmd-log .log-line:nth-child(2){animation-delay:.6s}
.cmd-log .log-line:nth-child(3){animation-delay:1.0s}
.cmd-log .log-line:nth-child(4){animation-delay:1.4s}
.cmd-log .log-line:nth-child(5){animation-delay:1.8s}
.cmd-log .log-line:nth-child(6){animation-delay:2.2s}
.cmd-log .log-line:nth-child(7){animation-delay:2.6s}
.cmd-log .log-line:nth-child(8){animation-delay:3.0s}
@keyframes logAppear{to{opacity:1}}
.cmd-muted{color:var(--muted)}
.cmd-accent{color:var(--accent)}
.cmd-gold{color:var(--gold)}
.cmd-metrics-panel{display:flex;flex-direction:column;gap:1rem}
.cmd-metric-row{background:rgba(0,0,0,.3);border:1px solid var(--border);border-radius:10px;padding:1rem 1.2rem;display:flex;justify-content:space-between;align-items:center}
.cmd-metric-row .label{font-size:.8rem;color:var(--muted)}
.cmd-metric-row .value{font-size:1.1rem;font-weight:700;color:var(--accent)}
.cmd-metric-row .bar-wrap{height:4px;background:var(--border);border-radius:2px;margin-top:.4rem;width:100%}
.cmd-metric-row .bar-fill{height:4px;border-radius:2px;background:linear-gradient(90deg,var(--accent),var(--accent2));animation:growBar 1.5s ease forwards;width:0}
@keyframes growBar{to{width:var(--w)}}

/* UPGRADE PATH */
.upgrade-path{display:flex;flex-direction:column;gap:0;max-width:700px;margin:2rem auto 0}
.upgrade-step{display:flex;gap:1.5rem;align-items:flex-start;padding:1.5rem 0;position:relative}
.upgrade-step:not(:last-child)::after{content:'';position:absolute;left:19px;top:56px;width:2px;height:calc(100% - 24px);background:linear-gradient(to bottom,var(--accent),var(--accent2))}
.step-num{width:40px;height:40px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:.9rem;flex-shrink:0;border:2px solid var(--accent);color:var(--accent);background:rgba(0,212,255,.08);box-shadow:0 0 20px rgba(0,212,255,0.5);text-shadow:0 0 10px rgba(0,212,255,0.8)}
.upgrade-step.elite-step .step-num{border-color:#a78bfa;color:#a78bfa;background:rgba(124,58,237,.1);box-shadow:0 0 20px rgba(124,58,237,0.5);text-shadow:0 0 10px rgba(124,58,237,0.8)}
.upgrade-step.sovereign-step .step-num{border-color:var(--gold);color:var(--gold);background:rgba(245,158,11,.08);box-shadow:0 0 20px rgba(245,158,11,0.5);text-shadow:0 0 10px rgba(245,158,11,0.8)}
.step-content h4{font-size:1rem;font-weight:700;margin-bottom:.3rem}
.step-content p{font-size:.85rem;color:var(--muted);line-height:1.6}
.step-pill{display:inline-block;font-size:.65rem;padding:.2rem .7rem;border-radius:20px;margin-top:.5rem;font-weight:700;letter-spacing:.1em;text-transform:uppercase}
.pill-fleet{background:rgba(0,212,255,.1);color:var(--accent);border:1px solid rgba(0,212,255,.2);box-shadow:0 0 12px rgba(0,212,255,0.4);text-shadow:0 0 8px rgba(0,212,255,0.6)}
.pill-elite{background:rgba(124,58,237,.1);color:#a78bfa;border:1px solid rgba(124,58,237,.2);box-shadow:0 0 12px rgba(124,58,237,0.4);text-shadow:0 0 8px rgba(124,58,237,0.6)}
.pill-sovereign{background:rgba(245,158,11,.1);color:var(--gold);border:1px solid rgba(245,158,11,.2);box-shadow:0 0 12px rgba(245,158,11,0.4);text-shadow:0 0 8px rgba(245,158,11,0.6)}

/* TOP BANNER */
.top-banner {
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 5rem 2rem 3rem;
  position: relative;
  z-index: 10;
  background: radial-gradient(ellipse at top, rgba(0,212,255,0.08) 0%, transparent 70%);
  animation: bannerFadeIn 2s ease-out;
}
@keyframes bannerFadeIn { from { opacity: 0; transform: translateY(-20px); } to { opacity: 1; transform: translateY(0); } }

/* HERO */
.hero{text-align:center;padding:5rem 2rem 6rem;position:relative;overflow:hidden;z-index:10}
.hero::before{content:'';position:absolute;top:-100px;left:50%;transform:translateX(-50%);width:800px;height:800px;background:radial-gradient(circle,rgba(124,58,237,.06) 0%,transparent 70%);pointer-events:none;z-index:-1}
.eyebrow{font-size:.8rem;letter-spacing:.3em;color:var(--accent);text-transform:uppercase;margin-bottom:1.5rem;font-weight:700}
.hero h1{font-size:clamp(3rem,8vw,5.5rem);font-weight:900;line-height:1.05;margin-bottom:1.5rem;background:linear-gradient(135deg,#ffffff 30%,var(--accent) 90%);-webkit-background-clip:text;-webkit-text-fill-color:transparent;letter-spacing:-0.02em}
.hero p{font-size:1.2rem;color:var(--muted);max-width:650px;margin:0 auto 2.5rem;line-height:1.8}
.hero-cta{display:inline-flex;align-items:center;gap:.6rem;background:linear-gradient(135deg,var(--accent),var(--accent2));color:#fff;font-weight:700;font-size:1.1rem;padding:1.2rem 3rem;border-radius:8px;border:none;cursor:pointer;text-decoration:none;transition:opacity .2s,transform .2s,box-shadow .2s;box-shadow:0 10px 30px rgba(124,58,237,0.3)}
.hero-cta:hover{opacity:1;transform:translateY(-3px);box-shadow:0 15px 40px rgba(124,58,237,0.5)}

/* SECTION */
section{padding:4rem 2rem;max-width:1200px;margin:0 auto;position:relative}
#marketplace::before {
  content: ''; position: absolute; inset: 0;
  background-image: 
    linear-gradient(rgba(0,212,255,0.03) 1px, transparent 1px),
    linear-gradient(90deg, rgba(0,212,255,0.03) 1px, transparent 1px);
  background-size: 40px 40px;
  pointer-events: none; z-index: -1;
  mask-image: radial-gradient(circle at center, black, transparent 80%);
}
.section-label{font-size:.72rem;letter-spacing:.2em;color:var(--accent);text-transform:uppercase;margin-bottom:.8rem}
h2{font-size:clamp(1.8rem,4vw,3rem);font-weight:800;margin-bottom:1rem;line-height:1.15}
.sub{color:var(--muted);max-width:560px;line-height:1.7;margin-bottom:3rem}

/* TIERS */
.tiers{display:grid;grid-template-columns:repeat(auto-fit,minmax(340px,1fr));gap:1.5rem;margin-top:2rem}
.tier{background:var(--surface);border:1px solid var(--border);border-radius:16px;padding:2.5rem;position:relative;transition:border-color .3s,transform .3s}
.tier:hover{border-color:var(--accent);transform:translateY(-4px)}
.tier.elite{border-color:rgba(124,58,237,.4);background:linear-gradient(145deg,var(--surface),rgba(124,58,237,.05))}
.tier.elite:hover{border-color:var(--accent2)}
.tier-badge{display:inline-block;font-size:.65rem;font-weight:700;letter-spacing:.15em;text-transform:uppercase;padding:.35rem .9rem;border-radius:20px;margin-bottom:1.5rem}
.tier-badge.fleet{background:rgba(0,212,255,.1);color:var(--accent);border:1px solid rgba(0,212,255,.25)}
.tier-badge.elite{background:rgba(124,58,237,.15);color:#a78bfa;border:1px solid rgba(124,58,237,.3)}
.tier h3{font-size:1.6rem;font-weight:800;margin-bottom:.4rem}
.tier .tagline{color:var(--muted);font-size:.9rem;margin-bottom:1.8rem;line-height:1.5}
.tier-systems{list-style:none;margin-bottom:2rem}
.tier-systems li{padding:.55rem 0;border-bottom:1px solid var(--border);font-size:.9rem;color:var(--text);display:flex;align-items:center;gap:.6rem}
.tier-systems li::before{content:'';width:6px;height:6px;border-radius:50%;background:var(--accent);flex-shrink:0}
.tier.elite .tier-systems li::before{background:#a78bfa}
.metrics{display:grid;grid-template-columns:repeat(3,1fr);gap:.8rem;margin-bottom:2rem}
.metric{background:rgba(0,0,0,.3);border-radius:8px;padding:1rem;text-align:center}
.metric .val{font-size:1.3rem;font-weight:800;color:var(--accent)}
.tier.elite .metric .val{color:#a78bfa}
.metric .lbl{font-size:.72rem;color:var(--muted);margin-top:.2rem}
.tier-price{display:flex;align-items:baseline;gap:.4rem;margin-bottom:.4rem}
.tier-price .amount{font-size:1.7rem;font-weight:900;color:#fff;text-shadow:0 0 20px rgba(0,212,255,0.9)}
.tier.elite .tier-price .amount{text-shadow:0 0 20px rgba(124,58,237,0.9)}
.tier-price .period{font-size:.85rem;color:var(--muted)}
.tier-deploy{font-size:.8rem;color:var(--muted);margin-bottom:1.5rem}
.tier-btn{width:100%;padding:.9rem;border-radius:8px;font-weight:700;font-size:.95rem;cursor:pointer;border:none;transition:opacity .2s,transform .2s}
.tier-btn:hover{opacity:.85;transform:translateY(-2px)}
.tier-btn.fleet{background:linear-gradient(135deg,var(--accent),#0080ff);color:#000}
.tier-btn.elite{background:linear-gradient(135deg,var(--accent2),#9333ea);color:#fff}

/* QUIZ */
.quiz-wrap{background:linear-gradient(145deg,rgba(8,13,33,0.95),rgba(3,6,18,0.95));border:1px solid rgba(0,212,255,0.2);border-radius:24px;padding:3.5rem;max-width:750px;margin:0 auto;box-shadow:0 0 50px rgba(0,212,255,0.05), inset 0 0 20px rgba(0,212,255,0.05);position:relative;overflow:hidden;}
.quiz-wrap::before{content:'';position:absolute;top:0;left:0;width:100%;height:4px;background:linear-gradient(90deg,transparent,var(--accent),transparent);}
.qu

