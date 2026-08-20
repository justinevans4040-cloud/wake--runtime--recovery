Title: Live Content

Description: Fetched live

Source: https://justinevans4040-cloud.github.io/wakecodex/forgefront-systems/index.html

---

<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>ForgeFront Systems by WAKE Industries — Build the Machine. Own the Operation.</title>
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
nav{display:flex;align-items:center;justify-content:space-between;padding:1.6rem 2.5rem 0.8rem;border-bottom:1px solid var(--border);backdrop-filter:blur(12px);position:sticky;top:0;z-index:100;background:rgba(5,8,16,0.88);min-height:72px;flex-wrap:wrap;gap:1rem}
.nav-system-link{position:absolute;top:0.35rem;font-size:0.55rem;letter-spacing:0.15em;text-transform:uppercase;color:var(--muted);font-weight:700;opacity:0.75}
.nav-system-link.left{left:2.5rem}
.nav-system-link.right{right:2.5rem}
.nav-system-link a{color:inherit;text-decoration:none;transition:color 0.2s}
.nav-system-link a:hover{color:var(--accent)}
.logo{font-size:1.05rem;font-weight:900;letter-spacing:0.18em;background:linear-gradient(90deg,var(--accent),var(--accent2));-webkit-background-clip:text;-webkit-text-fill-color:transparent;white-space:nowrap}
.nav-links{display:flex;gap:1.2rem;list-style:none;align-items:center}
.nav-links a{color:var(--muted);font-size:.78rem;font-weight:700;text-decoration:none;letter-spacing:.08em;text-transform:uppercase;padding:0.4rem 0.6rem;border-radius:6px;transition:all .2s ease;white-space:nowrap}
.nav-links a:hover{color:#fff;background:rgba(0,212,255,0.06);text-shadow:0 0 8px rgba(0,212,255,0.4)}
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

/* COMMAND CENTER HUD */
.cmd-panel{background:rgba(8,13,33,0.85);border:1px solid rgba(0,212,255,0.25);border-radius:18px;overflow:hidden;max-width:1000px;margin:2rem auto 0;box-shadow:0 0 50px rgba(0,212,255,0.08), inset 0 0 30px rgba(0,212,255,0.03);position:relative}
.cmd-header{padding:1rem 1.8rem;border-bottom:1px solid var(--border);display:flex;align-items:center;justify-content:space-between;background:rgba(3,6,18,0.7);backdrop-filter:blur(8px)}
.cmd-dots{display:flex;gap:.4rem}
.cmd-dot{width:10px;height:10px;border-radius:50%}
.cmd-dot.red{background:#ef4444;box-shadow:0 0 8px #ef4444}
.cmd-dot.yellow{background:#f59e0b;box-shadow:0 0 8px #f59e0b}
.cmd-dot.green{background:#22c55e;box-shadow:0 0 8px #22c55e}
.cmd-title{font-size:.78rem;color:var(--accent);letter-spacing:.15em;text-transform:uppercase;font-weight:800}
.cmd-status-indicator{font-size:.65rem;color:#22c55e;font-weight:800;letter-spacing:.1em;display:flex;align-items:center;gap:.4rem}
.cmd-status-indicator::before{content:'';width:6px;height:6px;border-radius:50%;background:#22c55e;animation:pulse-green 2s infinite}
.cmd-tabs { display: flex; background: rgba(3,6,18,0.9); border-bottom: 1px solid var(--border); overflow-x: auto; scrollbar-width: none; }
.cmd-tab { padding: 1rem 1.4rem; font-size: 0.72rem; color: var(--muted); font-weight: 800; letter-spacing: 0.1em; text-transform: uppercase; cursor: pointer; border-bottom: 2px solid transparent; transition: all 0.2s; white-space: nowrap; }
.cmd-tab:hover { color: #fff; background: rgba(0,212,255,0.06); }
.cmd-tab.active { color: var(--accent); border-bottom-color: var(--accent); background: rgba(0,212,255,0.12); text-shadow: 0 0 10px rgba(0,212,255,0.6); }
.cmd-body{padding:1.8rem}
.cmd-tab-content { display: none; }
.cmd-tab-content.active { display: block; animation: logAppear 0.3s ease forwards; }
.cmd-overview-grid { display: grid; grid-template-columns: 1.2fr 0.8fr; gap: 1.5rem; }
@media(max-width: 850px) { .cmd-overview-grid { grid-template-columns: 1fr; } }
.cmd-agent-list { display: flex; flex-direction: column; gap: 0.9rem; }
.cmd-agent-row { background: rgba(3,6,18,0.5); border: 1px solid var(--border); border-radius: 10px; padding: 1.1rem 1.4rem; display: flex; align-items: center; justify-content: space-between; transition: all 0.2s; gap: 1rem; }
.cmd-agent-row:hover { border-color: var(--accent); box-shadow: 0 0 20px rgba(0,212,255,0.1); transform: translateX(3px); }
.cmd-agent-info { display: flex; flex-direction: column; gap: 0.3rem; flex: 1; }
.cmd-agent-name { font-weight: 800; color: #fff; font-size: 0.95rem; }
.cmd-agent-task { font-size: 0.8rem; color: var(--muted); }
.cmd-agent-status-badge { font-size: 0.65rem; padding: 0.25rem 0.7rem; border-radius: 20px; background: rgba(34,197,94,0.1); color: #22c55e; border: 1px solid rgba(34,197,94,0.25); display: inline-flex; align-items: center; gap: 0.4rem; font-weight: 800; letter-spacing: 0.08em; flex-shrink: 0; }
.cmd-agent-status-badge.active-threat { color: #f59e0b; background: rgba(245,158,11,0.1); border-color: rgba(245,158,11,0.25); }
.cmd-agent-btn { background: rgba(0,212,255,0.1); border: 1px solid rgba(0,212,255,0.3); color: var(--accent); font-size: 0.65rem; font-weight: 800; letter-spacing: 0.08em; padding: 0.35rem 0.75rem; border-radius: 6px; cursor: pointer; transition: all 0.2s; text-transform: uppercase; }
.cmd-agent-btn:hover { background: rgba(0,212,255,0.25); border-color: var(--accent); box-shadow: 0 0 12px rgba(0,212,255,0.4); }
.cmd-network { height: 360px; background: rgba(3,6,18,0.6); border-radius: 12px; border: 1px solid rgba(0,212,255,0.15); position: relative; overflow: hidden; }
.network-pulse { position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); width: 100px; height: 100px; border-radius: 50%; border: 2px solid var(--accent2); animation: radar-pulse 3s infinite; opacity: 0; }
.cmd-log{background:rgba(3,6,18,0.7);border-radius:12px;padding:1.2rem;font-family:'Courier New',monospace;font-size:.8rem;color:#4ade80;line-height:1.8;border:1px solid rgba(34,197,94,.15);max-height:360px;overflow-y:auto;box-shadow:inset 0 0 15px rgba(0,0,0,0.5)}
.cmd-log .log-line{opacity:0;animation:logAppear .3s forwards;margin-bottom:0.2rem}
.cmd-muted{color:var(--muted)}
.cmd-accent{color:var(--accent)}
.cmd-gold{color:var(--gold)}
.cmd-metrics-panel{display:flex;flex-direction:column;gap:0.9rem}
.cmd-metric-row{background:rgba(3,6,18,0.5);border:1px solid var(--border);border-radius:10px;padding:0.9rem 1.1rem;display:flex;justify-content:space-between;align-items:center}
.cmd-metric-row .label{font-size:.78rem;color:var(--muted)}
.cmd-metric-row .value{font-size:1.05rem;font-weight:800;color:var(--accent)}
.cmd-metric-row .bar-wrap{height:4px;background:var(--border);border-radius:2px;margin-top:.4rem;width:100%}
.cmd-metric-row .bar-fill{height:4px;border-radius:2px;background:linear-gradient(90deg,var(--accent),var(--accent2));animation:growBar 1.5s ease forwards;width:0}
.cmd-ctrl-bar{display:flex;gap:0.6rem;flex-wrap:wrap;margin-bottom:1rem;padding-bottom:1rem;border-bottom:1px solid var(--border)}
.cmd-ctrl-btn{background:rgba(0,212,255,0.08);border:1px solid rgba(0,212,255,0.25);color:var(--text);font-size:0.72rem;font-weight:800;letter-spacing:0.06em;padding:0.5rem 0.9rem;border-radius:6px;cursor:pointer;transition:all 0.2s;text-transform:uppercase}
.cmd-ctrl-btn:hover{background:rgba(0,212,255,0.2);border-color:var(--accent);color:#fff;box-shadow:0 0 15px rgba(0,212,255,0.3);transform:translateY(-1px)}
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
.quiz-step{display:none}
.quiz-step.active{display:block;animation:fadeUp 0.4s ease}
.quiz-q{font-size:1.6rem;font-weight:800;margin-bottom:.5rem;color:#fff;}
.quiz-sub{color:var(--accent);font-size:.95rem;margin-bottom:2rem;letter-spacing:0.05em;}
.quiz-options{display:grid;gap:1rem}
.quiz-option{background:rgba(0,0,0,0.5);border:1px solid var(--border);border-radius:12px;padding:1.2rem 1.6rem;cursor:pointer;font-size:1.05rem;font-weight:600;text-align:left;color:var(--text);transition:all 0.2s cubic-bezier(0.4,0,0.2,1);position:relative;display:flex;align-items:center;gap:1rem;}
.quiz-option::before{content:'→';color:var(--muted);font-weight:900;font-size:1.2rem;transition:all 0.2s;}
.quiz-option:hover{border-color:var(--accent);background:rgba(0,212,255,0.08);transform:translateX(5px);box-shadow:0 10px 20px rgba(0,212,255,0.1);}
.quiz-option:hover::before{color:var(--accent);transform:translateX(4px);}
.quiz-option.selected{border-color:var(--accent);background:rgba(0,212,255,0.15);color:#fff;box-shadow:0 0 30px rgba(0,212,255,0.2);}
.quiz-option.selected::before{color:#fff;transform:translateX(6px);}
.quiz-progress{display:flex;gap:.6rem;margin-bottom:2.5rem}
.quiz-dot{height:4px;flex:1;border-radius:2px;background:rgba(255,255,255,0.1);transition:background .3s, box-shadow .3s}
.quiz-dot.done{background:var(--accent);box-shadow:0 0 10px var(--accent);}

/* PITCH */
.pitch-wrap{display:none;background:var(--surface);border:1px solid var(--border);border-radius:20px;padding:3rem;max-width:700px;margin:2rem auto 0;text-align:left;animation:fadeUp .5s ease}
@keyframes fadeUp{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}
.pitch-tier-badge{display:inline-block;font-size:.7rem;letter-spacing:.15em;text-transform:uppercase;padding:.4rem 1rem;border-radius:20px;margin-bottom:1.5rem}
.pitch-body{font-size:1.05rem;line-height:1.9;color:var(--text);white-space:pre-wrap}
.pitch-body strong{color:var(--accent)}
.pitch-cta{margin-top:2rem;display:flex;gap:1rem;flex-wrap:wrap}
.pitch-cta-btn{padding:.9rem 2rem;border-radius:8px;font-weight:700;font-size:.95rem;cursor:pointer;border:none;text-decoration:none;display:inline-block;transition:opacity .2s,transform .2s}
.pitch-cta-btn:hover{opacity:.85;transform:translateY(-2px)}
.pitch-cta-btn.primary{background:linear-gradient(135deg,var(--accent),#0080ff);color:#000}
.pitch-cta-btn.secondary{background:transparent;border:1px solid var(--border);color:var(--text)}
#retake{background:none;border:none;color:var(--muted);cursor:pointer;font-size:.85rem;margin-top:1.2rem;text-decoration:underline}
#retake:hover{color:var(--text)}

/* STATS */
.stats-row{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:1.5rem;margin-top:3rem}
.stat{text-align:center;padding:2rem 1rem;background:var(--surface);border:1px solid var(--border);border-radius:14px}
.stat .num{font-size:2.5rem;font-weight:900;background:linear-gradient(90deg,var(--accent),var(--accent2));-webkit-background-clip:text;-webkit-text-fill-color:transparent}
.stat .desc{font-size:.85rem;color:var(--muted);margin-top:.4rem}

/* INTAKE */
.intake{background:linear-gradient(135deg,rgba(0,212,255,.06),rgba(124,58,237,.06));border:1px solid rgba(0,212,255,.15);border-radius:20px;padding:3rem;text-align:center;max-width:700px;margin:0 auto}
.intake h2{margin-bottom:.8rem}
.intake p{color:var(--muted);margin-bottom:2rem;line-height:1.7}
.intake-form{display:flex;flex-direction:column;gap:1rem;text-align:left}
.intake-form input,.intake-form select{background:rgba(0,0,0,.4);border:1px solid var(--border);color:var(--text);border-radius:8px;padding:.9rem 1.2rem;font-size:.95rem;font-family:inherit;outline:none;transition:border-color .2s}
.intake-form input:focus,.intake-form select:focus{border-color:var(--accent)}
.intake-form select option{background:var(--bg)}
.deploy-btn{
  background: linear-gradient(135deg, rgba(0,212,255,0.9), rgba(124,58,237,0.9));
  color: #fff;
  border: 1px solid rgba(0, 212, 255, 0.6);
  border-radius: 10px;
  padding: 1.1rem 2rem;
  font-size: 1.05rem;
  font-weight: 900;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.8rem;
  box-shadow: 0 0 30px rgba(0,212,255,0.3), inset 0 0 15px rgba(0,212,255,0.2) !important;
  transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1) !important;
  margin-top: 0.8rem;
  width: 100%;
}
.deploy-btn:hover{
  background: linear-gradient(135deg, #00d4ff, #9333ea);
  border-color: #00d4ff;
  box-shadow: 0 0 45px rgba(0,212,255,0.5), inset 0 0 25px rgba(0,212,255,0.3) !important;
  transform: translateY(-2px) scale(1.01) !important;
}
.success-msg{display:none;padding:1.5rem;background:rgba(0,212,255,.08);border:1px solid rgba(0,212,255,.2);border-radius:10px;color:var(--accent);font-weight:600;text-align:center;margin-top:1rem}

/* BUTTON POLISH & HAPTIC */
button, .hero-cta, .system-bar .right a, .tier-btn, .pitch-cta-btn, .deploy-btn {
  box-shadow: 0 0 15px rgba(255, 255, 255, 0.12) !important;
  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1) !important;
  will-change: transform, box-shadow;
}
button:hover, .hero-cta:hover, .system-bar .right a:hover, .tier-btn:hover, .pitch-cta-btn:hover, .deploy-btn:hover {
  box-shadow: 0 0 25px rgba(255, 255, 255, 0.4) !important;
  transform: translateY(-3px) !important;
}
button:active, .hero-cta:active, .system-bar .right a:active, .tier-btn:active, .pitch-cta-btn:active, .deploy-btn:active {
  transform: scale(0.95) translateY(0) !important;
  box-shadow: 0 0 10px rgba(255, 255, 255, 0.2) !important;
}

.nav-cta-btn {
  background: linear-gradient(135deg, var(--gold), #fcd34d); color: #000; padding: 0.5rem 1rem; border-radius: 6px;
  font-size: 0.75rem; font-weight: 900; letter-spacing: 0.08em; text-decoration: none; text-transform: uppercase;
  box-shadow: 0 0 15px rgba(245,158,11,0.25); transition: all 0.2s ease; white-space: nowrap;
}
.nav-cta-btn:hover { background: #fcd34d; box-shadow: 0 0 22px rgba(245,158,11,0.5); transform: translateY(-1px); }

.nav-raffle-btn {
  background: rgba(0,212,255,0.08);
  border: 1px solid rgba(0,212,255,0.4);
  color: var(--accent);
  padding: 0.5rem 1rem;
  border-radius: 6px;
  font-weight: 800;
  font-size: 0.75rem;
  letter-spacing: 0.08em;
  text-decoration: none;
  text-shadow: 0 0 8px rgba(0,212,255,0.5);
  box-shadow: 0 0 15px rgba(0,212,255,0.15);
  text-transform: uppercase;
  transition: all 0.2s ease;
  white-space: nowrap;
}
.nav-raffle-btn:hover {
  background: rgba(0,212,255,0.16);
  border-color: var(--accent);
  box-shadow: 0 0 20px rgba(0,212,255,0.35);
  transform: translateY(-1px);
}

/* AGENT MODAL */
.agent-modal-overlay {
  position: fixed; top: 0; left: 0; width: 100%; height: 100%;
  background: rgba(0,0,0,0.8); backdrop-filter: blur(8px);
  z-index: 1000; display: flex; align-items: center; justify-content: center;
  opacity: 0; pointer-events: none; transition: opacity 0.3s;
}
.agent-modal-overlay.open { opacity: 1; pointer-events: auto; }
.agent-modal {
  background: var(--surface); bor

