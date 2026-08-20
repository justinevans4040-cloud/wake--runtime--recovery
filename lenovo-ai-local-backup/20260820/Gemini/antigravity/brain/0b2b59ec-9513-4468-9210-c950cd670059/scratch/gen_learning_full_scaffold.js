const fs = require('fs');

const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="description" content="ForgeFront Learning Suite — The structured, 10-level curriculum and interactive application suite for builders, engineers, and founders entering AI and tech.">
<title>Learning Suite — ForgeFront Systems</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=IBM+Plex+Mono:wght@400;600;700&display=swap" rel="stylesheet">
<style>
*{margin:0;padding:0;box-sizing:border-box}
:root{
  --bg:#070000;
  --surface:#0e0101;
  --surface-2:#150202;
  --border:#260808;
  --border-bright:#3d1212;
  --red:#c0392b;
  --red-light:#e74c3c;
  --red-muted:#8b1a1a;
  --text:#e4dcdc;
  --text-strong:#f7f0f0;
  --muted:#7a6060;
  --muted-2:#aa9494;
  --white:#ffffff;
}
html{scroll-behavior:smooth}
body{
  background:#070000;
  background-image:radial-gradient(ellipse at 50% 0%,#180303 0%,#070000 65%);
  background-attachment:fixed;
  color:var(--text);
  font-family:'Inter',sans-serif;
  min-height:100vh;
  overflow-x:hidden;
}
button,input{font:inherit}
button,a{-webkit-tap-highlight-color:transparent}
button:focus-visible,a:focus-visible{outline:2px solid var(--red);outline-offset:3px}

#nc{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:0;opacity:.45}
.pv{position:fixed;inset:0;pointer-events:none;z-index:1;box-shadow:inset 0 0 220px rgba(0,0,0,.85)}
nav,header,main,footer{position:relative;z-index:2}

/* STRATEGIC APEX BANNER */
.apex-banner{
  max-width:1200px;margin:2rem auto 1.5rem;padding:0 2rem;
  display:flex;justify-content:center;
}
.apex-frame{
  width:100%;max-width:980px;
  position:relative;border-radius:20px;overflow:hidden;
  border:1px solid rgba(192,57,43,.3);
  background:radial-gradient(ellipse at 50% 50%, rgba(30,3,3,.9) 0%, rgba(6,0,0,.98) 100%);
  box-shadow:0 20px 70px rgba(0,0,0,.85), 0 0 55px rgba(192,57,43,.2), inset 0 1px 2px rgba(255,255,255,.08);
  padding:1.4rem;display:flex;align-items:center;justify-content:center;
  transition:all .4s ease;
}
.apex-frame:hover{
  border-color:rgba(231,76,60,.5);
  box-shadow:0 25px 90px rgba(0,0,0,.95), 0 0 75px rgba(231,76,60,.3), inset 0 1px 3px rgba(255,255,255,.15);
}
.apex-frame img{
  width:100%;height:auto;max-height:540px;object-fit:contain;
  display:block;filter:brightness(1.05) contrast(1.08);
  border-radius:12px;
  transition:transform .5s cubic-bezier(0.16,1,0.3,1);
}
.apex-frame:hover img{transform:scale(1.015)}
.apex-badge{
  position:absolute;bottom:0.8rem;left:50%;transform:translateX(-50%);
  background:rgba(6,0,0,.88);backdrop-filter:blur(8px);
  border:1px solid rgba(231,76,60,.4);padding:.35rem 1.2rem;border-radius:999px;
  font-family:'IBM Plex Mono',monospace;font-size:.65rem;color:var(--red-light);
  letter-spacing:.16em;text-transform:uppercase;font-weight:700;
  box-shadow:0 4px 20px rgba(0,0,0,.7), 0 0 15px rgba(192,57,43,.25);
  pointer-events:none;white-space:nowrap;
}

/* NAV */
nav{
  display:flex;align-items:center;justify-content:space-between;gap:1.4rem;
  padding:1.45rem 2.5rem .9rem;border-bottom:1px solid var(--border);
  backdrop-filter:blur(16px);position:sticky;top:0;z-index:100;
  background:rgba(6,0,0,.92);min-height:74px;flex-wrap:wrap;
}
.nsl{position:absolute;top:.42rem;font-size:.53rem;letter-spacing:.17em;text-transform:uppercase;color:var(--muted);font-weight:700;opacity:.68}
.nsl.left{left:2.5rem}.nsl.right{right:2.5rem}
.brand{color:var(--red-light);text-decoration:none;white-space:nowrap;font-size:1.06rem;font-weight:900;letter-spacing:.18em;text-shadow:0 0 18px rgba(192,57,43,.45)}
.brand span{color:var(--muted-2);font-size:.85em}
.nl{display:flex;gap:1.6rem;align-items:center;list-style:none}
.nl a{color:var(--muted-2);font-size:.72rem;text-decoration:none;letter-spacing:.06em;text-transform:uppercase;font-weight:700;transition:all .2s;padding:.3rem .5rem;border-radius:5px}
.nl a:hover{color:var(--white);text-shadow:0 0 10px rgba(192,57,43,.5)}
.nl a.active{color:var(--red-light);text-shadow:0 0 12px rgba(192,57,43,.6)}
.ncta{display:inline-flex;align-items:center;justify-content:center;text-decoration:none;border-radius:7px;padding:.65rem 1.1rem;font-size:.65rem;font-weight:900;letter-spacing:.1em;text-transform:uppercase;white-space:nowrap;transition:.2s;color:var(--white);background:var(--red-muted);border:1px solid rgba(192,57,43,.4)}
.ncta:hover{background:var(--red);transform:translateY(-2px);box-shadow:0 8px 28px rgba(192,57,43,.4)}

/* HERO */
.hero{
  max-width:1200px;margin:0 auto;padding:4.5rem 2rem 5rem;
  display:grid;grid-template-columns:1.1fr 0.9fr;gap:4.5rem;align-items:center;
}
.eyebrow{color:var(--red-light);font-size:.68rem;letter-spacing:.28em;text-transform:uppercase;font-weight:800;margin-bottom:1.4rem;display:flex;align-items:center;gap:.7rem}
.eyebrow::before{content:'';display:block;width:28px;height:1px;background:var(--red-light);opacity:.6}
.hero h1{font-size:clamp(2.8rem,5.5vw,4.8rem);line-height:.96;letter-spacing:-.05em;font-weight:900;color:var(--white);margin-bottom:1.6rem}
.hero h1 em{font-style:normal;color:transparent;-webkit-text-stroke:1.5px rgba(231,76,60,.55)}
.lead{color:var(--muted-2);font-size:.96rem;line-height:1.82;max-width:520px;margin-bottom:2.4rem}
.hero-acts{display:flex;gap:1rem;align-items:center;flex-wrap:wrap}
.bp{display:inline-flex;align-items:center;justify-content:center;text-decoration:none;border-radius:8px;padding:.9rem 1.6rem;font-size:.72rem;font-weight:900;letter-spacing:.1em;text-transform:uppercase;color:var(--white);background:linear-gradient(135deg, var(--red-muted), var(--red));border:1px solid rgba(231,76,60,.4);transition:all .25s;box-shadow:0 4px 20px rgba(192,57,43,.25)}
.bp:hover{background:linear-gradient(135deg, var(--red), var(--red-light));transform:translateY(-2px);box-shadow:0 10px 32px rgba(231,76,60,.4)}
.bs{display:inline-flex;align-items:center;justify-content:center;text-decoration:none;border-radius:8px;padding:.9rem 1.6rem;font-size:.72rem;font-weight:900;letter-spacing:.1em;text-transform:uppercase;color:var(--muted-2);background:rgba(255,255,255,.02);border:1px solid rgba(255,255,255,.06);transition:all .25s}
.bs:hover{color:var(--white);border-color:rgba(255,255,255,.2);background:rgba(255,255,255,.04)}

/* HERO CARD */
.hcard{background:rgba(16,2,2,.78);border:1px solid var(--border-bright);border-radius:18px;overflow:hidden;backdrop-filter:blur(12px);box-shadow:0 30px 80px rgba(0,0,0,.75),inset 0 1px 1px rgba(255,255,255,.04)}
.hch{background:rgba(24,2,2,.88);padding:1.2rem 1.6rem;border-bottom:1px solid var(--border);display:flex;align-items:center;justify-content:space-between}
.hcd{display:flex;gap:.4rem}
.dot{width:9px;height:9px;border-radius:50%}
.d1{background:#3d1212;box-shadow:0 0 6px #3d1212}
.d2{background:#5a2020;box-shadow:0 0 6px #5a2020}
.d3{background:#8b1a1a;box-shadow:0 0 8px #8b1a1a}
.hct{font-family:'IBM Plex Mono',monospace;font-size:.6rem;color:var(--red-light);font-weight:700;letter-spacing:.18em;text-transform:uppercase}
.hcb{padding:1.8rem}
.hlbl{font-family:'IBM Plex Mono',monospace;font-size:.55rem;color:var(--muted);letter-spacing:.2em;text-transform:uppercase;margin-bottom:.55rem}
.sg{display:grid;grid-template-columns:1fr 1fr;gap:.75rem;margin-bottom:1.5rem}
.sb{background:rgba(255,255,255,.02);border:1px solid rgba(255,255,255,.04);border-radius:10px;padding:.85rem}
.sb b{display:block;font-size:1.25rem;font-weight:900;color:var(--white);letter-spacing:-.03em;margin-bottom:.2rem}
.sb span{font-size:.63rem;color:var(--muted);letter-spacing:.04em}
.pr{display:flex;flex-direction:column;gap:.5rem}
.pi{display:grid;grid-template-columns:105px 1fr;align-items:center;gap:.75rem;font-size:.62rem;color:var(--muted-2)}
.pbw{height:3px;background:rgba(255,255,255,.05);border-radius:2px;overflow:hidden}
.pbar{height:3px;border-radius:2px;background:linear-gradient(90deg,#5a1a1a,var(--red-light))}
.hcf{padding:1rem 1.6rem;border-top:1px solid var(--border);display:flex;align-items:center;gap:.5rem;font-family:'IBM Plex Mono',monospace;font-size:.58rem;color:var(--muted)}
.ldot{width:5px;height:5px;border-radius:50%;background:var(--red-light);box-shadow:0 0 8px var(--red-light);animation:lp 2s infinite;flex-shrink:0}
@keyframes lp{0%,100%{box-shadow:0 0 0 0 rgba(231,76,60,.5)}50%{box-shadow:0 0 0 4px rgba(231,76,60,0)}}

.fdiv{position:relative;z-index:2;width:100%;height:1px;background:linear-gradient(90deg,transparent,var(--border-bright) 30%,var(--border-bright) 70%,transparent)}
.sl{color:var(--red-light);font-size:.65rem;letter-spacing:.28em;text-transform:uppercase;font-weight:800;margin-bottom:1.2rem;display:flex;align-items:center;gap:.7rem}
.sl::before{content:'';display:block;width:22px;height:1px;background:var(--red-light);opacity:.6}
.st{font-size:clamp(2.4rem,4.5vw,3.6rem);line-height:1.0;letter-spacing:-.04em;font-weight:900;color:var(--white);margin-bottom:1.1rem}
.ssub{color:var(--muted-2);font-size:.9rem;line-height:1.82;max-width:720px;margin-bottom:3rem}

/* GATEWAY APP */
.tfs{max-width:1200px;margin:0 auto;padding:5.5rem 2rem;display:grid;grid-template-columns:1fr 1fr;gap:5rem;align-items:start}
.tf-emblem-wrap{margin-bottom:1.8rem;border-radius:14px;overflow:hidden;border:1px solid rgba(192,57,43,.25);box-shadow:0 15px 50px rgba(0,0,0,.7), 0 0 35px rgba(192,57,43,.15);background:#070000;padding:.8rem}
.tf-emblem-wrap img{width:100%;height:auto;object-fit:contain;display:block;border-radius:8px;filter:brightness(1.02) contrast(1.05)}
.tfv{background:rgba(12,0,0,.72);border:1px solid var(--border-bright);border-radius:16px;overflow:hidden;box-shadow:0 20px 60px rgba(0,0,0,.6)}
.tfbar{background:rgba(20,0,0,.92);padding:1rem 1.4rem;border-bottom:1px solid var(--border);display:flex;align-items:center;gap:.8rem;font-family:'IBM Plex Mono',monospace;font-size:.6rem;color:var(--muted)}
.tfbar::before{content:'●';color:var(--red-light);font-size:.8rem}
.tfbd{padding:1.6rem;font-family:'IBM Plex Mono',monospace;font-size:.79rem;line-height:2.1}
.tfl{display:flex;align-items:flex-start;gap:.6rem}
.tfp{color:var(--red-light);flex-shrink:0}
.tfc{color:var(--white)}
.tfo{color:var(--muted-2);padding-left:1.4rem;font-size:.73rem;line-height:1.65}
.tfbg{display:inline-block;background:rgba(139,26,26,.25);border:1px solid rgba(231,76,60,.3);border-radius:4px;padding:.03rem .4rem;color:var(--red-light);font-size:.88em;vertical-align:middle;margin:0 .2rem}
.tftr{display:flex;flex-wrap:wrap;gap:.5rem;margin-bottom:1.4rem}
.tftag{font-size:.6rem;font-weight:700;letter-spacing:.1em;text-transform:uppercase;padding:.3rem .75rem;border-radius:6px;background:rgba(255,255,255,.03);border:1px solid rgba(255,255,255,.06);color:var(--muted-2)}
.tff{display:grid;gap:.75rem}
.tffi{display:flex;align-items:flex-start;gap:.9rem;padding:1rem 1.1rem;background:rgba(255,255,255,.02);border:1px solid rgba(255,255,255,.04);border-radius:10px;transition:border-color .25s}
.tffi:hover{border-color:var(--border-bright)}
.tffic{width:32px;height:32px;flex-shrink:0;border-radius:7px;background:rgba(139,26,26,.2);border:1px solid rgba(231,76,60,.25);display:flex;align-items:center;justify-content:center;font-size:.95rem;margin-top:.05rem}
.tffit b{display:block;font-size:.82rem;color:var(--text-strong);margin-bottom:.25rem}
.tffit span{font-size:.74rem;color:var(--muted);line-height:1.55}

/* FULL 10-LEVEL STRUCTURED ARCHITECTURE DIAGRAM */
.diag-wrap{max-width:1200px;margin:0 auto;padding:5.5rem 2rem;text-align:center}
.scaffold-tiers{display:flex;flex-direction:column;gap:1.5rem;margin-top:2.5rem;max-width:1000px;margin-left:auto;margin-right:auto}
.scaffold-tier{background:rgba(14,0,0,.72);border:1px solid var(--border-bright);border-radius:14px;padding:1.4rem 1.6rem;text-align:left;position:relative;transition:all .3s}
.scaffold-tier:hover{border-color:rgba(231,76,60,.4);box-shadow:0 10px 40px rgba(0,0,0,.6),0 0 25px rgba(192,57,43,.1)}
.scaffold-tier-header{display:flex;align-items:center;justify-content:space-between;margin-bottom:.9rem;flex-wrap:wrap;gap:.5rem}
.st-badge{font-family:'IBM Plex Mono',monospace;font-size:.62rem;color:var(--red-light);font-weight:700;letter-spacing:.15em;text-transform:uppercase;background:rgba(139,26,26,.2);border:1px solid rgba(231,76,60,.3);padding:.25rem .7rem;border-radius:6px}
.st-role{font-size:.75rem;color:var(--muted);letter-spacing:.04em}
.st-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:1rem}
.st-card{background:rgba(255,255,255,.02);border:1px solid rgba(255,255,255,.05);border-radius:10px;padding:.9rem 1.1rem;transition:border-color .2s}
.st-card:hover{border-color:rgba(231,76,60,.3);background:rgba(139,26,26,.08)}
.st-name{font-size:.95rem;font-weight:800;color:var(--white);margin-bottom:.25rem;display:flex;align-items:center;justify-content:space-between}
.st-desc{font-size:.72rem;color:var(--muted-2);line-height:1.5}
.st-target{background:radial-gradient(ellipse at 50% 50%,rgba(35,3,3,.9),rgba(14,0,0,.9));border:1px solid rgba(231,76,60,.4);box-shadow:0 0 35px rgba(192,57,43,.15)}

/* APPS GRID */
.apps-sec{max-width:1200px;margin:0 auto;padding:5.5rem 2rem}
.level-block{margin-bottom:3.5rem}
.level-heading{display:flex;align-items:center;gap:.8rem;margin-bottom:1.5rem;font-family:'IBM Plex Mono',monospace;font-size:.75rem;color:var(--red-light);letter-spacing:.15em;text-transform:uppercase;font-weight:700;border-bottom:1px solid var(--border);padding-bottom:.6rem}
.level-heading span{color:var(--muted);font-weight:400}
.ag{display:grid;grid-template-columns:repeat(auto-fill,minmax(330px,1fr));gap:1.5rem}
.ac{background:rgba(14,0,0,.62);border:1px solid var(--border);border-radius:16px;overflow:hidden;transition:border-color .3s,transform .3s,box-shadow .3s;position:relative}
.ac::before{content:'';position:absolute;inset:0;background:radial-gradient(400px circle at var(--mx,50%) var(--my,0%),rgba(192,57,43,.09),transparent 50%);opacity:0;transition:opacity .3s;pointer-events:none}
.ac:hover{border-color:var(--red-muted);transform:translateY(-4px);box-shadow:0 20px 50px rgba(0,0,0,.5),0 0 22px rgba(192,57,43,.1)}
.ac:hover::before{opacity:1}
.ach{padding:1.6rem 1.6rem .8rem;border-bottom:1px solid var(--border)}
.chip{display:inline-flex;align-items:center;gap:.4rem;font-size:.58rem;font-weight:800;letter-spacing:.14em;text-transform:uppercase;padding:.28rem .7rem;border-radius:999px;margin-bottom:1rem;background:rgba(139,26,26,.2);border:1px solid rgba(231,76,60,.28);color:var(--red-light)}
.chip::before{content:'';width:5px;height:5px;border-radius:50%;background:var(--red-light);flex-shrink:0}
.aname{font-size:1.3rem;font-weight:800;color:var(--white);letter-spacing:-.02em;margin-bottom:.45rem}
.arole{font-size:.7rem;color:var(--muted);letter-spacing:.06em}
.acb{padding:1.2rem 1.6rem 1.6rem}
.adesc{font-size:.83rem;color:var(--muted-2);line-height:1.76;margin-bottom:1.2rem}
.aspec-row{display:flex;flex-wrap:wrap;gap:.4rem;margin-bottom:1.2rem}
.aspec{font-size:.58rem;font-weight:700;letter-spacing:.06em;text-transform:uppercase;padding:.27rem .6rem;border-radius:5px;background:rgba(255,255,255,.02);border:1px solid rgba(255,255,255,.06);color:var(--muted-2)}
.abot{display:flex;align-items:center;justify-content:space-between;gap:1rem;padding-top:1rem;border-top:1px solid rgba(255,255,255,.04)}
.astat{display:flex;align-items:center;gap:.5rem;font-size:.64rem;color:var(--muted)}
.asdot{width:6px;height:6px;border-radius:50%;background:var(--red-light);box-shadow:0 0 8px var(--red-light);animation:lp 2.5s infinite;flex-shrink:0}
.alink{text-decoration:none;border-radius:7px;padding:.6rem 1rem;font-size:.62rem;font-weight:900;letter-spacing:.08em;text-transform:uppercase;color:var(--muted-2);background:rgba(255,255,255,.03);border:1px solid rgba(255,255,255,.07);transition:all .25s}
.alink:hover{color:var(--white);border-color:rgba(255,255,255,.18)}
.alink.live{color:var(--white);background:rgba(139,26,26,.3);border-color:rgba(231,76,60,.35)}
.alink.live:hover{background:var(--red);box-shadow:0 0 18px rgba(192,57,43,.35)}

/* HOW SECTION */
.how-sec{max-width:1200px;margin:0 auto;padding:5.5rem 2rem}
.hg{display:grid;grid-template-columns:1fr 1fr 1fr;gap:1.4rem}
.hs{padding:1.8rem;background:rgba(12,0,0,.55);border:1px solid var(--border);border-radius:14px;position:relative;overflow:hidden;transition:border-color .25s}
.hs:hover{border-color:var(--border-bright)}
.hnum{font-family:'IBM Plex Mono',monospace;font-size:3.2rem;font-weight:900;color:rgba(231,76,60,.09);line-height:1;position:absolute;right:1.2rem;top:.8rem;letter-spacing:-.05em}
.hs h3{font-size:1rem;font-weight:800;color:var(--white);margin:2.2rem 0 .6rem;letter-spacing:-.02em}
.hs p{font-size:.81rem;color:var(--muted-2);line-height:1.72}

/* CTA */
.cta-band{max-width:1200px;margin:0 auto;padding:1rem 2rem 7rem}
.ctai{border:1px solid var(--border-bright);border-radius:18px;padding:4rem 3.5rem;background:radial-gradient(circle at 18% 50%,rgba(139,26,26,.2) 0%,transparent 55%),rgba(14,0,0,.75);display:grid;grid-template-columns:1fr auto;gap:3rem;align-items:center}
.ctai h2{font-size:clamp(1.8rem,3vw,2.7rem);font-weight:900;color:var(--white);letter-spacing:-.04em;margin-bottom:.7rem}
.ctai p{color:var(--muted-2);font-size:.87rem;line-height:1.75}
.cbs{display:flex;flex-direction:column;gap:.8rem;flex-shrink:0}

/* FOOTER */
footer{position:relative;z-index:2;text-align:center;padding:4rem 2rem;border-top:1px solid var(--border);background:rgba(5,0,0,.92);color:var(--muted)}
.footer-emblem-wrap{width:160px;margin:0 auto 1.4rem;border-radius:12px;overflow:hidden;border:1px solid rgba(192,57,43,.2);box-shadow:0 0 25px rgba(192,57,43,.15)}
.footer-emblem-wrap img{width:100%;height:auto;display:block;filter:brightness(.95)}
.fn{color:var(--red-light);font-size:.72rem;font-weight:900;letter-spacing:.22em}
footer p{margin-top:.5rem;font-size:.64rem}

@media(max-width:1100px){.hero{grid-template-columns:1fr;gap:3rem;padding-top:4rem}.tfs{grid-template-columns:1fr;gap:3rem}.hg{grid-template-columns:1fr 1fr}.ctai{grid-template-columns:1fr;text-align:center}.cbs{flex-direction:row;justify-content:center}}
@media(max-width:750px){nav{padding:1.2rem;flex-wrap:wrap;gap:.8rem}.nsl{display:none}.nl{gap:1rem;flex-wrap:wrap}.hero{padding:3rem 1.2rem}.tfs,.apps-sec,.how-sec,.diag-wrap,.cta-band{padding:3.5rem 1.2rem}.hg{grid-template-columns:1fr}.ag{grid-template-columns:1fr}.st-grid{grid-template-columns:1fr}.ctai{padding:2.5rem 1.5rem}}
</style>
</head>
<body>
<div class="pv"></div>
<canvas id="nc" aria-hidden="true"></canvas>

<!-- STRATEGIC APEX CREST (LEARNING SUITE ONLY) -->
<header class="apex-banner">
  <div class="apex-frame">
    <img src="../assets/forgefront-winged-emblem.jpg" alt="ForgeFront Systems Winged Sovereign Insignia">
    <div class="apex-badge">FORGEFRONT SYSTEMS // LEARNING SUITE CURRICULUM</div>
  </div>
</header>

<nav aria-label="Primary navigation">
  <div class="nsl left">FORGEFRONT LEARNING DIVISION</div>
  <div class="nsl right">SYSTEM STATUS: OPTIMAL</div>
  <a class="brand" href="index.html">FORGEFRONT SYSTEMS <span>by WAKE Industries</span></a>
  <ul class="nl">
    <li><a href="index.html">Home</a></li>
    <li><a href="products.html">Products</a></li>
    <li><a class="active" href="learning-suite.html" aria-current="page">Learning Suite</a></li>
    <li><a href="index.html#tiers">Tiers</a></li>
    <li><a href="index.html#marketplace">Agents</a></li>
    <li><a href="index.html#command">Command Center</a></li>
  </ul>
  <div><a href="index.html#deploy" class="ncta">Deploy Now</a></div>
</nav>

<main>

<!-- HERO -->
<div class="hero">
  <div>
    <div class="eyebrow">ForgeFront Systems // Learning Division</div>
    <h1>Learn the Machine.<br><em>Own</em> the Knowledge.</h1>
    <p class="lead">The ForgeFront Learning Suite is an ordered, 10-level progressive curriculum engineered for builders, operators, and founders mastering sovereign AI, compute infrastructure, and autonomous agent systems.</p>
    <div class="hero-acts">
      <a href="#scaffold" class="bp">View 10-Level Scaffold &rarr;</a>
      <a href="#tf" class="bs">What Is Terminal Forge?</a>
    </div>
  </div>
  <div class="hcard">
    <div class="hch"><div class="hcd"><div class="dot d1"></div><div class="dot d2"></div><div class="dot d3"></div></div><div class="hct">CURRICULUM SCAFFOLD // STATUS</div></div>
    <div class="hcb">
      <div class="hlbl">Active Curriculum Levels</div>
      <div class="sg"><div class="sb"><b>10</b><span>Progressive Levels</span></div><div class="sb"><b>10</b><span>Interactive Apps</span></div><div class="sb"><b>0</b><span>Prerequisites</span></div><div class="sb"><b>1</b><span>Production Target</span></div></div>
      <div class="hlbl" style="margin-bottom:.8rem">Level Mastery Track</div>
      <div class="pr">
        <div class="pi">L1: Terminal Forge<div class="pbw"><div class="pbar" style="width:100%"></div></div></div>
        <div class="pi">L2: Python Pal<div class="pbw"><div class="pbar" style="width:90%"></div></div></div>
        <div class="pi">L3: Agent Architect<div class="pbw"><div class="pbar" style="width:75%"></div></div></div>
        <div class="pi">L4: Cluster Forge<div class="pbw"><div class="pbar" style="width:65%"></div></div></div>
      </div>
    </div>
    <div class="hcf"><div class="ldot"></div>ForgeFront Learning Suite &middot; Structured 10-Level System</div>
  </div>
</div>

<div class="fdiv"></div>

<!-- GATEWAY APP: TERMINAL FORGE -->
<div class="tfs" id="tf">
  <div>
    <div class="tf-emblem-wrap">
      <img src="../assets/forgefront-globe-flare.jpg" alt="ForgeFront Systems Globe Flare Emblem">
    </div>
    <div class="tfv">
      <div class="tfbar">TERMINAL FORGE // Symbol Index &middot; Safe Sandbox</div>
      <div class="tfbd">
        <div class="tfl"><span class="tfp">$</span><span class="tfc">open terminal-forge --mode symbol-index</span></div>
        <div class="tfo">Loading Symbol Index... 47 cards ready</div>
        <div class="tfo">Card: <span class="tfbg">~</span> &rarr; tilde &rarr; "home directory shortcut"</div>
        <div class="tfo">Card: <span class="tfbg">|</span> &rarr; pipe &rarr; "send output to next command"</div>
        <div class="tfo">Card: <span class="tfbg">*</span> &rarr; asterisk &rarr; "match everything"</div>
        <br>
        <div class="tfl"><span class="tfp">$</span><span class="tfc">start --path "the-brave"</span></div>
        <div class="tfo">Safe sandbox active. Your real files are untouched.</div>
        <div class="tfo">Type commands. Break things. Nothing is permanent.</div>
        <div class="tfo" style="color:#c0392b">[ NO RISK MODE ENGAGED ]</div>
        <br>
        <div class="tfl"><span class="tfp">$</span><span class="tfc">ls -la ./practice</span></div>
        <div class="tfo" style="color:#7a4040">total 0 &nbsp;drwxr-xr-x</div>
        <div class="tfo">documents/ &nbsp;notes/ &nbsp;projects/</div>
        <div class="tfo" style="color:rgba(231,76,60,.65)">&#9612; cursor ready</div>
      </div>
    </div>
  </div>
  <div>
    <div class="sl">Level 01 // The Gateway App</div>
    <h2 class="st" style="font-size:clamp(2rem,3.5vw,2.9rem)">The One That Opens<br>the Door.</h2>
    <p style="color:var(--muted-2);font-size:.89rem;line-height:1.85;margin-bottom:1.3rem">Terminal Forge is Level 01 in the ForgeFront Learning Suite. It exists for one specific reason: to make the command line feel like something you actually understand before you ever type a single command.</p>
    <p style="color:var(--muted-2);font-size:.89rem;line-height:1.85;margin-bottom:1.8rem">Most learning tools drop you into a terminal and expect you to figure out <code style="background:rgba(255,255,255,.05);padding:.1rem .4rem;border-radius:4px;font-family:'IBM Plex Mono',monospace;font-size:.85em">~</code>, <code style="background:rgba(255,255,255,.05);padding:.1rem .4rem;border-radius:4px;font-family:'IBM Plex Mono',monospace;font-size:.85em">|</code>, and <code style="background:rgba(255,255,255,.05);padding:.1rem .4rem;border-radius:4px;font-family:'IBM Plex Mono',monospace;font-size:.85em">$</code> by Googling. Terminal Forge starts there &mdash; with the weird marks &mdash; before a single command is taught.</p>
    <div class="tftr"><span class="tftag">English + Spanish</span><span class="tftag">Symbol Index</span><span class="tftag">Safe Sandbox</span><span class="tftag">Zero Prerequisites</span><span class="tftag">Windows + Web</span></div>
    <div class="tff">
      <div class="tffi"><div class="tffic">&#x1F0CF;</div><div class="tffit"><b>Symbol Index</b><span>Every strange character in the terminal gets its own plain-language card before you ever type a command. Tilde, pipe, asterisk, dollar sign &mdash; explained first.</span></div></div>
      <div class="tffi"><div class="tffic">&#x1F9F1;</div><div class="tffit"><b>Safe Sandbox Practice</b><span>Fully isolated from your real machine. Break things, delete things, experiment without consequence. Confidence built through real action, zero risk.</span></div></div>
      <div class="tffi"><div class="tffic">&#x1F6E4;</div><div class="tffit"><b>The Brave / The Strong / The Proud</b><span>Three confidence paths graduating you from symbol recognition to full CLI fluency &mdash; calibrated to where you actually are, not where a curriculum assumes you should be.</span></div></div>
      <div class="tffi"><div class="tffic">&#x1F30D;</div><div class="tffit"><b>Bilingual &mdash; English &amp; Spanish</b><span>Built bilingual from the ground up as a first-class citizen &mdash; not translated after the fact. Full instruction in both languages throughout.</span></div></div>
    </div>
    <div style="margin-top:1.8rem"><a href="terminal-forge.html" class="bp">Open Terminal Forge &rarr;</a></div>
  </div>
</div>

<div class="fdiv"></div>

<!-- COMPLETE 10-LEVEL ORDERED SCAFFOLD -->
<div class="diag-wrap" id="scaffold">
  <div class="sl" style="justify-content:center">Curriculum Scaffold</div>
  <h2 class="st" style="margin-bottom:.7rem">The 10-Level Progressive Architecture.</h2>
  <p style="color:var(--muted-2);font-size:.87rem;line-height:1.78;max-width:680px;margin:0 auto 2rem">A structured, sequential path from absolute zero experience to deploying production-grade sovereign AI agent fleets and high-density compute infrastructure.</p>
  
  <div class="scaffold-tiers">
    
    <!-- Tier 1: Foundations -->
    <div class="scaffold-tier">
      <div class="scaffold-tier-header">
        <span class="st-badge">TIER 1 &middot; FOUNDATION LAYER</span>
        <span class="st-role">Interface, Symbols &amp; Core Logic</span>
      </div>
      <div class="st-grid">
        <div class="st-card">
          <div class="st-name">01. Terminal Forge <span style="font-size:.65rem;color:var(--red-light)">[LIVE]</span></div>
          <div class="st-desc">CLI fluency, Symbol Index, safe isolated sandboxing, English + Spanish.</div>
        </div>
        <div class="st-card">
          <div class="st-name">02. Python Pal <span style="font-size:.65rem;color:var(--red-light)">[LIVE]</span></div>
          <div class="st-desc">Zero-experience bilingual programming logic, guided syntax, code challenges.</div>
        </div>
      </div>
    </div>

    <!-- Tier 2: Agentic & Compute -->
    <div class="scaffold-tier">
      <div class="scaffold-tier-header">
        <span class="st-badge">TIER 2 &middot; INTELLIGENCE &amp; INFRASTRUCTURE</span>
        <span class="st-role">Autonomous Agents &amp; GPU Compute</span>
      </div>
      <div class="st-grid">
        <div class="st-card">
          <div class="st-name">03. Agent Architect</div>
          <div class="st-desc">Multi-agent orchestration, tool-calling execution loops, state graphs, reasoning.</div>
        </div>
        <div class="st-card">
          <div class="st-name">04. Cluster Forge</div>
          <div class="st-desc">High-density GPU compute allocation, scheduling, vLLM optimization, InfiniBand.</div>
        </div>
      </div>
    </div>

    <!-- Tier 3: Security & Edge -->
    <div class="scaffold-tier">
      <div class="scaffold-tier-header">
        <span class="st-badge">TIER 3 &middot; SECURITY &amp; EDGE DEPLOYMENT</span>
        <span class="st-role">Adversarial Defense &amp; Local SLMs</span>
      </div>
      <div class="st-grid">
        <div class="st-card">
          <div class="st-name">05. Sentinel Red</div>
          <div class="st-desc">Adversarial AI testing, prompt injection defense, jailbreak simulation, policy audits.</div>
        </div>
        <div class="st-card">
          <div class="st-name">06. Edge SLM Studio</div>
          <div class="st-desc">Small model quantization (GGUF/AWQ), local inference runtimes, on-prem VPC.</div>
        </div>
      </div>
    </div>

    <!-- Tier 4: Context & Pipelines -->
    <div class="scaffold-tier">
      <div class="scaffold-tier-header">
        <span class="st-badge">TIER 4 &middot; CONTEXT &amp; SYNTHETIC PIPELINES</span>
        <span class="st-role">Advanced RAG &amp; Data Alignment</span>
      </div>
      <div class="st-grid">
        <div class="st-card">
          <div class="st-name">07. Context Matrix</div>
          <div class="st-desc">GraphRAG, hybrid vector/lexical retrieval, hierarchical chunking, anti-hallucination.</div>
        </div>
        <div class="st-card">
          <div class="st-name">08. Data Foundry</div>
          <div class="st-desc">Synthetic dataset generation, DPO/RLHF alignment, automated schema cleaning.</div>
        </div>
      </div>
    </div>

    <!-- Tier 5: Fullstack & Physical -->
    <div class="scaffold-tier">
      <div class="scaffold-tier-header">
        <span class="st-badge">TIER 5 &middot; PRODUCT &amp; EMBODIED AI</span>
        <span class="st-role">Streaming UIs &amp; Robotics Control</span>
      </div>
      <div class="st-grid">
        <div class="st-card">
          <div class="st-name">09. AI Fullstack</div>
          <div class="st-desc">Streaming inference frontends, WebSocket agent bridges, non-deterministic state.</div>
        </div>
        <div class="st-card">
          <div class="st-name">10. RoboForge</div>
          <div class="st-desc">Vision-Language-Action (VLA) models, spatial sensor fusion, robotics telemetry.</div>
        </div>
      </div>
    </div>

    <!-- Target -->
    <div class="scaffold-tier st-target">
      <div class="scaffold-tier-header">
        <span class="st-badge" style="background:var(--red-muted);color:var(--white);border-color:var(--red-light)">FINAL DEPLOYMENT TARGET</span>
        <span class="st-role" style="color:var(--red-light)">Enterprise Production Ready</span>
      </div>
      <div style="font-size:.84rem;color:var(--white);font-weight:700;line-height:1.7">
        ForgeFront Sovereign Production Layer &middot; WAKE Engine V6 &middot; TITAN Autonomous Platform &middot; Athere Mesh 4.1 &middot; Private Agent Fleets
      </div>
    </div>

  </div>
</div>

<div class="fdiv"></div>

<!-- FULL APPS ROSTER IN LEVEL ORDER -->
<div class="apps-sec" id="apps">
  <div class="sl">Application Roster</div>
  <h2 class="st">The 10 Applications. In Order.</h2>
  <p class="ssub">Every application is purpose-built to deliver deep, interactive mastery of its specific domain in the progressive 10-level scaffold.</p>

  <!-- LEVEL 01 -->
  <div class="level-block">
    <div class="level-heading">LEVEL 01 <span>// INTERFACE FOUNDATIONS</span></div>
    <div class="ag">
      <div class="ac" onmousemove="this.style.setProperty('--mx',event.offsetX+'px');this.style.setProperty('--my',event.offsetY+'px')">
        <div class="ach"><div class="chip">Level 01 &middot; Live</div><div class="aname">Terminal Forge</div><div class="arole">Command-Line Fluency &middot; Symbol Index &middot; EN + ES</div></div>
        <div class="acb"><p class="adesc">Plain-language CLI learning starting with the marks before the commands. Symbol Index explains every strange character. Safe sandbox that never touches your real machine. Three progressive confidence paths from zero to fluent.</p>
        <div class="aspec-row"><span class="aspec">Symbol Index</span><span class="aspec">Safe Sandbox</span><span class="aspec">EN + ES</span><span class="aspec">Windows + Web</span></div>
        <div class="abot"><div class="astat"><div class="asdot"></div>Live &amp; Deployed</div><a href="terminal-forge.html" class="alink live">Open App &rarr;</a></div></div>
      </div>
    </div>
  </div>

  <!-- LEVEL 02 -->
  <div class="level-block">
    <div class="level-heading">LEVEL 02 <span>// LANGUAGE &amp; LOGIC</span></div>
    <div class="ag">
      <div class="ac" onmousemove="this.style.setProperty('--mx',event.offsetX+'px');this.style.setProperty('--my',event.offsetY+'px')">
        <div class="ach"><div class="chip">Level 02 &middot; Live</div><div class="aname">Python Pal</div><div class="arole">Bilingual Python Learning &middot; English + Spanish</div></div>
        <div class="acb"><p class="adesc">A bilingual Python learning system built from zero experience up. Guided lessons, interactive code challenges, and plain-language explanations that never assume prior knowledge. Full EN and ES instruction throughout.</p>
        <div class="aspec-row"><span class="aspec">EN + ES</span><span class="aspec">Zero Experience</span><span class="aspec">Interactive</span><span class="aspec">Web App</span></div>
        <div class="abot"><div class="astat"><div class="asdot"></div>Live &amp; Deployed</div><a href="python-pal.html" class="alink live">Open App &rarr;</a></div></div>
      </div>
    </div>
  </div>

  <!-- LEVEL 03 & 04 -->
  <div class="level-block">
    <div class="level-heading">LEVEL 03 &amp; 04 <span>// AGENTS &amp; COMPUTE INFRASTRUCTURE</span></div>
    <div class="ag">
      <div class="ac" onmousemove="this.style.setProperty('--mx',event.offsetX+'px');this.style.setProperty('--my',event.offsetY+'px')">
        <div class="ach"><div class="chip" style="background:rgba(139,26,26,.2);border-color:rgba(231,76,60,.35);color:var(--red-light)">Level 03 &middot; Agent Suite</div><div class="aname">Agent Architect</div><div class="arole">AI Agent Systems Architect &middot; Autonomous Systems Engineer</div></div>
        <div class="acb"><p class="adesc">Multi-agent orchestration, tool-calling execution loops, state persistence, and autonomous reasoning. Learn how to engineer specialist agent teams that coordinate, self-correct, and execute complex workflows across APIs and systems.</p>
        <div class="aspec-row"><span class="aspec">Multi-Agent</span><span class="aspec">Tool Calling</span><span class="aspec">State Graphs</span><span class="aspec">Self-Correction</span></div>
        <div class="abot"><div class="astat" style="color:var(--red-light)"><div class="asdot"></div>Interactive Sandbox</div><span class="alink live">Explore App &rarr;</span></div></div>
      </div>
      <div class="ac" onmousemove="this.style.setProperty('--mx',event.offsetX+'px');this.style.setProperty('--my',event.offsetY+'px')">
        <div class="ach"><div class="chip" style="background:rgba(139,26,26,.2);border-color:rgba(231,76,60,.35);color:var(--red-light)">Level 04 &middot; Compute Suite</div><div class="aname">Cluster Forge</div><div class="arole">GPU Cluster &amp; Infra Engineer &middot; ML Platform Architect</div></div>
        <div class="acb"><p class="adesc">High-density compute allocation, GPU scheduling, vLLM/TGI inference optimization, and InfiniBand topologies. Squeeze maximum throughput out of bare metal and distributed clusters under heavy production loads.</p>
        <div class="aspec-row"><span class="aspec">GPU Scheduling</span><span class="aspec">vLLM / TensorRT</span><span class="aspec">InfiniBand</span><span class="aspec">Thermal Ops</span></div>
        <div class="abot"><div class="astat" style="color:var(--red-light)"><div class="asdot"></div>Interactive Sandbox</div><span class="alink live">Explore App &rarr;</span></div></div>
      </div>
    </div>
  </div>

  <!-- LEVEL 05 & 06 -->
  <div class="level-block">
    <div class="level-heading">LEVEL 05 &amp; 06 <span>// SECURITY &amp; LOCAL MODEL DEPLOYMENT</span></div>
    <div class="ag">
      <div class="ac" onmousemove="this.style.setProperty('--mx',event.offsetX+'px');this.style.setProperty('--my',event.offsetY+'px')">
        <div class="ach"><div class="chip" style="background:rgba(139,26,26,.2);border-color:rgba(231,76,60,.35);color:var(--red-light)">Level 05 &middot; Security Suite</div><div class="aname">Sentinel Red</div><div class="arole">AI Security &amp; Red Teaming Specialist</div></div>
        <div class="acb"><p class="adesc">Stress-test agent networks against prompt injection, memory poisoning, model inversion, privilege escalation, and unintended tool calling. Implement unbreakable deterministic policy guardrails.</p>
        <div class="aspec-row"><span class="aspec">Red Teaming</span><span class="aspec">Prompt Injection</span><span class="aspec">Memory Defense</span><span class="aspec">Policy Audits</span></div>
        <div class="abot"><div class="astat" style="color:var(--red-light)"><div class="asdot"></div>Interactive Sandbox</div><span class="alink live">Explore App &rarr;</span></div></div>
      </div>
      <div class="ac" onmousemove="this.style.setProperty('--mx',event.offsetX+'px');this.style.setProperty('--my',event.offsetY+'px')">
        <div class="ach"><div class="chip" style="background:rgba(139,26,26,.2);border-color:rgba(231,76,60,.35);color:var(--red-light)">Level 06 &middot; Edge Suite</div><div class="aname">Edge SLM Studio</div><div class="arole">Small Language Model &amp; Edge Deployment Engineer</div></div>
        <div class="acb"><p class="adesc">Quantize (GGUF, AWQ, EXL2), distill, and deploy specialized 3B–14B models on local hardware, edge devices, and on-prem VPCs for zero-latency, private sovereign intelligence.</p>
        <div class="aspec-row"><span class="aspec">Quantization</span><span class="aspec">Edge Runtimes</span><span class="aspec">GGUF / AWQ</span><span class="aspec">On-Prem VPC</span></div>
        <div class="abot"><div class="astat" style="color:var(--red-light)"><div class="asdot"></div>Interactive Sandbox</div><span class="alink live">Explore App &rarr;</span></div></div>
      </div>
    </div>
  </div>

  <!-- LEVEL 07 & 08 -->
  <div class="level-block">
    <div class="level-heading">LEVEL 07 &amp; 08 <span>// CONTEXT ARCHITECTURE &amp; SYNTHETIC DATA</span></div>
    <div class="ag">
      <div class="ac" onmousemove="this.style.setProperty('--mx',event.offsetX+'px');this.style.setProperty('--my',event.offsetY+'px')">
        <div class="ach"><div class="chip" style="background:rgba(139,26,26,.2);border-color:rgba(231,76,60,.35);color:var(--red-light)">Level 07 &middot; Context Suite</div><div class="aname">Context Matrix</div><div class="arole">Retrieval &amp; Context Architect (GraphRAG)</div></div>
        <div class="acb"><p class="adesc">Engineer semantic routing, knowledge graphs, hybrid vector-lexical retrieval, and hierarchical chunking to completely eliminate hallucinations in mission-critical applications.</p>
        <div class="aspec-row"><span class="aspec">GraphRAG</span><span class="aspec">Hybrid Search</span><span class="aspec">Semantic Routing</span><span class="aspec">Zero Hallucination</span></div>
        <div class="abot"><div class="astat" style="color:var(--red-light)"><div class="asdot"></div>Interactive Sandbox</div><span class="alink live">Explore App &rarr;</span></div></div>
      </div>
      <div class="ac" onmousemove="this.style.setProperty('--mx',event.offsetX+'px');this.style.setProperty('--my',event.offsetY+'px')">
        <div class="ach"><div class="chip" style="background:rgba(139,26,26,.2);border-color:rgba(231,76,60,.35);color:var(--red-light)">Level 08 &middot; Data Suite</div><div class="aname">Data Foundry</div><div class="arole">AI Data Pipeline &amp; Synthetic Data Architect</div></div>
        <div class="acb"><p class="adesc">Curate, clean, format, and generate high-fidelity synthetic pre-training and fine-tuning datasets (DPO/RLHF pipelines). Master the data workflows that power frontier models.</p>
        <div class="aspec-row"><span class="aspec">Synthetic Data</span><span class="aspec">DPO / RLHF</span><span class="aspec">Schema Cleaners</span><span class="aspec">Alignment</span></div>
        <div class="abot"><div class="astat" style="color:var(--red-light)"><div class="asdot"></div>Interactive Sandbox</div><span class="alink live">Explore App &rarr;</span></div></div>
      </div>
    </div>
  </div>

  <!-- LEVEL 09 & 10 -->
  <div class="level-block">
    <div class="level-heading">LEVEL 09 &amp; 10 <span>// FULLSTACK PRODUCTS &amp; EMBODIED AI</span></div>
    <div class="ag">
      <div class="ac" onmousemove="this.style.setProperty('--mx',event.offsetX+'px');this.style.setProperty('--my',event.offsetY+'px')">
        <div class="ach"><div class="chip" style="background:rgba(139,26,26,.2);border-color:rgba(231,76,60,.35);color:var(--red-light)">Level 09 &middot; Product Suite</div><div class="aname">AI Fullstack</div><div class="arole">Full-Stack AI Product Engineer</div></div>
        <div class="acb"><p class="adesc">Build reactive frontends, streaming WebSockets, local-first optimistic state, and resilient backends designed specifically for non-deterministic AI agent loops.</p>
        <div class="aspec-row"><span class="aspec">Streaming Inference</span><span class="aspec">WebSockets</span><span class="aspec">Agent State</span><span class="aspec">Optimistic UI</span></div>
        <div class="abot"><div class="astat" style="color:var(--red-light)"><div class="asdot"></div>Interactive Sandbox</div><span class="alink live">Explore App &rarr;</span></div></div>
      </div>
      <div class="ac" onmousemove="this.style.setProperty('--mx',event.offsetX+'px');this.style.setProperty('--my',event.offsetY+'px')">
        <div class="ach"><div class="chip" style="background:rgba(139,26,26,.2);border-color:rgba(231,76,60,.35);color:var(--red-light)">Level 10 &middot; Robotics Suite</div><div class="aname">RoboForge</div><div class="arole">Autonomous Robotics &amp; Embodied AI Engineer</div></div>
        <div class="acb"><p class="adesc">Train vision-language-action (VLA) models and control policies for physical automation, industrial routing, robotic teleoperation, and spatial sensor fusion.</p>
        <div class="aspec-row"><span class="aspec">VLA Models</span><span class="aspec">Spatial Telemetry</span><span class="aspec">Sensor Fusion</span><span class="aspec">Robotics Ops</span></div>
        <div class="abot"><div class="astat" style="color:var(--red-light)"><div class="asdot"></div>Interactive Sandbox</div><span class="alink live">Explore App &rarr;</span></div></div>
      </div>
    </div>
  </div>

</div>

<div class="fdiv"></div>

<!-- THE METHOD -->
<div class="how-sec">
  <div class="sl">The Method</div>
  <h2 class="st">No Prerequisites.<br>No Jargon Walls.</h2>
  <p class="ssub">The ForgeFront Learning Suite is built on one principle: start where the learner actually is, not where a curriculum assumes they should be.</p>
  <div class="hg">
    <div class="hs"><div class="hnum">01</div><h3>Marks Before Commands</h3><p>Before you type a single command, you understand every symbol on the keyboard. No more Googling what <code style="font-family:'IBM Plex Mono',monospace;font-size:.85em">~</code> means mid-lesson.</p></div>
    <div class="hs"><div class="hnum">02</div><h3>Safe to Fail</h3><p>Every practice environment is isolated from your real machine. Break things, delete things, experiment. Confidence is built through action, not caution.</p></div>
    <div class="hs"><div class="hnum">03</div><h3>Bilingual By Design</h3><p>English and Spanish are first-class citizens throughout &mdash; not translation layers added after. Built for the actual world, not one language assumed as default.</p></div>
    <div class="hs"><div class="hnum">04</div><h3>Progressive Confidence Paths</h3><p>You choose where you start. The Brave, The Strong, The Proud &mdash; each path calibrated to your actual experience, not a generic beginner-to-expert curve.</p></div>
    <div class="hs"><div class="hnum">05</div><h3>Purpose-Built Applications</h3><p>Every app is custom-built for its specific domain. Not a Udemy clone. Not an LMS template. Software designed around the problem it actually solves.</p></div>
    <div class="hs"><div class="hnum">06</div><h3>Leads Into the Ecosystem</h3><p>Learning through the Suite is a direct path into ForgeFront production &mdash; WAKE Engine, TITAN, Athere Mesh. The education and the tools are the same system.</p></div>
  </div>
</div>

<div class="fdiv"></div>

<!-- CTA -->
<div class="cta-band">
  <div class="ctai">
    <div><h2>Start with Terminal Forge.<br>The rest follows.</h2><p>Every operator, every founder, every builder in the ForgeFront network starts the same way &mdash; plain-language fluency in the tools they use every day. Terminal Forge is where that starts. No prior experience required.</p></div>
    <div class="cbs"><a href="terminal-forge.html" class="bp">Open Terminal Forge &rarr;</a><a href="products.html" class="bs">Full Product Catalog</a></div>
  </div>
</div>

</main>

<footer>
  <div class="footer-emblem-wrap">
    <img src="../assets/forgefront-winged-emblem.jpg" alt="ForgeFront Systems Winged Insignia">
  </div>
  <div class="fn">FORGEFRONT LEARNING SUITE</div>
  <p>10-Level Progressive Curriculum &middot; Terminal Forge to Embodied Autonomous Systems</p>
  <p>&copy; 2026 ForgeFront Systems by WAKE Industries. All rights reserved.</p>
</footer>

<script>
(function(){
  const c=document.getElementById('nc');if(!c)return;
  const x=c.getContext('2d');let W,H,nodes=[],rings=[],t=0;
  function sz(){W=c.width=window.innerWidth;H=c.height=window.innerHeight;}
  sz();window.addEventListener('resize',sz);
  for(let i=0;i<85;i++) nodes.push({x:Math.random()*window.innerWidth,y:Math.random()*window.innerHeight,vx:(Math.random()-.5)*.32,vy:(Math.random()-.5)*.32,r:1.2+Math.random()*1.3,p:Math.random()*Math.PI*2,b:.28+Math.random()*.45});
  let mx=-9999,my=-9999;
  document.addEventListener('mousemove',function(e){mx=e.clientX;my=e.clientY;});
  document.addEventListener('mouseleave',function(){mx=-9999;my=-9999;});
  function draw(){
    x.clearRect(0,0,W,H);t+=.008;
    nodes.forEach(function(n){n.x+=n.vx;n.y+=n.vy;n.p+=.016;if(n.x<0||n.x>W)n.vx*=-1;if(n.y<0||n.y>H)n.vy*=-1;var dx=n.x-mx,dy=n.y-my,d=Math.sqrt(dx*dx+dy*dy);if(d<85&&d>0){n.x+=(dx/d)*.55;n.y+=(dy/d)*.55;}});
    for(var i=0;i<nodes.length;i++)for(var j=i+1;j<nodes.length;j++){var dx=nodes[i].x-nodes[j].x,dy=nodes[i].y-nodes[j].y,d=Math.sqrt(dx*dx+dy*dy);if(d<135){x.beginPath();x.moveTo(nodes[i].x,nodes[i].y);x.lineTo(nodes[j].x,nodes[j].y);x.strokeStyle='rgba(110,22,22,'+(1-d/135)*.2+')';x.lineWidth=.75;x.stroke();}}
    nodes.forEach(function(n){var a=n.b*(.5+Math.sin(n.p)*.25);x.beginPath();x.arc(n.x,n.y,n.r,0,Math.PI*2);x.fillStyle='rgba(155,38,38,'+a+')';x.shadowColor='rgba(175,38,38,.52)';x.shadowBlur=n.r*2.8;x.fill();x.shadowBlur=0;});
    if(Math.random()<.003){var n=nodes[Math.floor(Math.random()*nodes.length)];rings.push({x:n.x,y:n.y,r:3,o:.42});}
    for(var i=rings.length-1;i>=0;i--){var r=rings[i];r.r+=1.1;r.o-=.011;if(r.o<=0){rings.splice(i,1);continue;}x.beginPath();x.arc(r.x,r.y,r.r,0,Math.PI*2);x.strokeStyle='rgba(155,38,38,'+r.o+')';x.lineWidth=1;x.stroke();}
    requestAnimationFrame(draw);
  }
  draw();
})();
</script>
</body>
</html>`;

fs.writeFileSync('C:/Users/justi/Documents/antigravity/excited-carson/wakecodex_repo/forgefront-systems/learning-suite.html', html, 'utf8');
console.log('Successfully generated full 10-level structured scaffold in learning-suite.html');
