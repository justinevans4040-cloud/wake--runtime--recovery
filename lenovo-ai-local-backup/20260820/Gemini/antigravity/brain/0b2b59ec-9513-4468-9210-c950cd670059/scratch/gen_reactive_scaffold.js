const fs = require('fs');

const path = 'C:/Users/justi/Documents/antigravity/excited-carson/wakecodex_repo/forgefront-systems/learning-suite.html';
let content = fs.readFileSync(path, 'utf8');

// Replace scaffold styles with enhanced subtle white backlit & reactive styling
const oldStyleTarget = `/* FULL 10-LEVEL STRUCTURED ARCHITECTURE DIAGRAM */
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
.st-target{background:radial-gradient(ellipse at 50% 50%,rgba(35,3,3,.9),rgba(14,0,0,.9));border:1px solid rgba(231,76,60,.4);box-shadow:0 0 35px rgba(192,57,43,.15)}`;

const newStyleReplacement = `/* FULL 10-LEVEL STRUCTURED ARCHITECTURE DIAGRAM WITH SUBTLE WHITE BACKLIGHTING */
.diag-wrap{max-width:1200px;margin:0 auto;padding:5.5rem 2rem;text-align:center}
.scaffold-tiers{display:flex;flex-direction:column;gap:1.6rem;margin-top:2.5rem;max-width:1020px;margin-left:auto;margin-right:auto}
.scaffold-tier{
  background:radial-gradient(ellipse at 50% 0%, rgba(255,255,255,.045) 0%, rgba(14,2,2,.85) 65%), rgba(10,1,1,.92);
  border:1px solid rgba(255,255,255,.1);
  border-radius:16px;padding:1.5rem 1.8rem;text-align:left;position:relative;
  box-shadow:0 15px 45px rgba(0,0,0,.85), 0 0 35px rgba(255,255,255,.05), inset 0 1px 1px rgba(255,255,255,.14);
  backdrop-filter:blur(16px);
  transition:all .35s cubic-bezier(0.16,1,0.3,1);
}
.scaffold-tier:hover{
  border-color:rgba(255,255,255,.28);
  box-shadow:0 20px 60px rgba(0,0,0,.92), 0 0 45px rgba(255,255,255,.1), inset 0 1px 2px rgba(255,255,255,.25);
  transform:translateY(-2px);
}
.scaffold-tier-header{display:flex;align-items:center;justify-content:space-between;margin-bottom:1.1rem;flex-wrap:wrap;gap:.6rem}
.st-badge{
  font-family:'IBM Plex Mono',monospace;font-size:.62rem;color:var(--white);font-weight:700;letter-spacing:.15em;text-transform:uppercase;
  background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.18);padding:.3rem .8rem;border-radius:6px;
  box-shadow:0 0 12px rgba(255,255,255,.08);text-shadow:0 0 8px rgba(255,255,255,.3);
}
.st-role{font-size:.76rem;color:var(--muted-2);letter-spacing:.05em;font-weight:500}
.st-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:1.1rem}
.st-card{
  background:radial-gradient(400px circle at var(--mx,50%) var(--my,50%), rgba(255,255,255,.09), rgba(255,255,255,.015) 70%), rgba(16,2,2,.65);
  border:1px solid rgba(255,255,255,.08);border-radius:12px;padding:1.1rem 1.3rem;
  box-shadow:0 8px 25px rgba(0,0,0,.6), 0 0 20px rgba(255,255,255,.03), inset 0 1px 1px rgba(255,255,255,.09);
  text-decoration:none;display:block;cursor:pointer;
  transition:all .3s cubic-bezier(0.16,1,0.3,1);
  position:relative;overflow:hidden;
}
.st-card:hover{
  border-color:rgba(255,255,255,.4);
  background:radial-gradient(400px circle at var(--mx,50%) var(--my,50%), rgba(255,255,255,.14), rgba(255,255,255,.03) 70%), rgba(25,3,3,.85);
  box-shadow:0 12px 35px rgba(0,0,0,.85), 0 0 35px rgba(255,255,255,.14), inset 0 1px 2px rgba(255,255,255,.28);
  transform:translateY(-3px);
}
.st-name{
  font-size:.98rem;font-weight:800;color:var(--white);margin-bottom:.35rem;display:flex;align-items:center;justify-content:space-between;
  letter-spacing:-.01em;
}
.st-card:hover .st-name{text-shadow:0 0 12px rgba(255,255,255,.5)}
.st-desc{font-size:.74rem;color:var(--muted-2);line-height:1.55}
.st-card:hover .st-desc{color:var(--text-strong)}
.st-target{
  background:radial-gradient(ellipse at 50% 50%, rgba(255,255,255,.06) 0%, rgba(35,3,3,.9) 50%, rgba(14,0,0,.95) 100%);
  border:1px solid rgba(255,255,255,.25);
  box-shadow:0 0 45px rgba(255,255,255,.08), 0 15px 45px rgba(0,0,0,.85), inset 0 1px 2px rgba(255,255,255,.2);
}
.st-target:hover{
  border-color:rgba(255,255,255,.5);
  box-shadow:0 0 60px rgba(255,255,255,.15), 0 20px 60px rgba(0,0,0,.95), inset 0 1px 3px rgba(255,255,255,.35);
}`;

content = content.replace(oldStyleTarget, newStyleReplacement);

// Update HTML markup of scaffold cards to have onmousemove handler and link to app anchors
const oldScaffoldMarkup = `  <div class="scaffold-tiers">
    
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
        ForgeFront Production Systems Layer &middot; WAKE Engine V6 &middot; TITAN Autonomous Platform &middot; Athere Mesh 4.1 &middot; Private Agent Fleets
      </div>
    </div>

  </div>`;

const newScaffoldMarkup = `  <div class="scaffold-tiers">
    
    <!-- Tier 1: Foundations -->
    <div class="scaffold-tier" onmousemove="this.style.setProperty('--mx',event.offsetX+'px');this.style.setProperty('--my',event.offsetY+'px')">
      <div class="scaffold-tier-header">
        <span class="st-badge">TIER 1 &middot; FOUNDATION LAYER</span>
        <span class="st-role">Interface, Symbols &amp; Core Logic</span>
      </div>
      <div class="st-grid">
        <a href="terminal-forge.html" class="st-card" onmousemove="this.style.setProperty('--mx',event.offsetX+'px');this.style.setProperty('--my',event.offsetY+'px')">
          <div class="st-name">01. Terminal Forge <span style="font-size:.65rem;color:var(--white);background:rgba(255,255,255,.1);padding:.15rem .45rem;border-radius:4px;border:1px solid rgba(255,255,255,.2)">[LIVE &rarr;]</span></div>
          <div class="st-desc">CLI fluency, Symbol Index, safe isolated sandboxing, English + Spanish.</div>
        </a>
        <a href="python-pal.html" class="st-card" onmousemove="this.style.setProperty('--mx',event.offsetX+'px');this.style.setProperty('--my',event.offsetY+'px')">
          <div class="st-name">02. Python Pal <span style="font-size:.65rem;color:var(--white);background:rgba(255,255,255,.1);padding:.15rem .45rem;border-radius:4px;border:1px solid rgba(255,255,255,.2)">[LIVE &rarr;]</span></div>
          <div class="st-desc">Zero-experience bilingual programming logic, guided syntax, code challenges.</div>
        </a>
      </div>
    </div>

    <!-- Tier 2: Agentic & Compute -->
    <div class="scaffold-tier" onmousemove="this.style.setProperty('--mx',event.offsetX+'px');this.style.setProperty('--my',event.offsetY+'px')">
      <div class="scaffold-tier-header">
        <span class="st-badge">TIER 2 &middot; INTELLIGENCE &amp; INFRASTRUCTURE</span>
        <span class="st-role">Autonomous Agents &amp; GPU Compute</span>
      </div>
      <div class="st-grid">
        <a href="#app-03" class="st-card" onmousemove="this.style.setProperty('--mx',event.offsetX+'px');this.style.setProperty('--my',event.offsetY+'px')">
          <div class="st-name">03. Agent Architect <span style="font-size:.65rem;color:var(--muted-2)">&rarr;</span></div>
          <div class="st-desc">Multi-agent orchestration, tool-calling execution loops, state graphs, reasoning.</div>
        </a>
        <a href="#app-04" class="st-card" onmousemove="this.style.setProperty('--mx',event.offsetX+'px');this.style.setProperty('--my',event.offsetY+'px')">
          <div class="st-name">04. Cluster Forge <span style="font-size:.65rem;color:var(--muted-2)">&rarr;</span></div>
          <div class="st-desc">High-density GPU compute allocation, scheduling, vLLM optimization, InfiniBand.</div>
        </a>
      </div>
    </div>

    <!-- Tier 3: Security & Edge -->
    <div class="scaffold-tier" onmousemove="this.style.setProperty('--mx',event.offsetX+'px');this.style.setProperty('--my',event.offsetY+'px')">
      <div class="scaffold-tier-header">
        <span class="st-badge">TIER 3 &middot; SECURITY &amp; EDGE DEPLOYMENT</span>
        <span class="st-role">Adversarial Defense &amp; Local SLMs</span>
      </div>
      <div class="st-grid">
        <a href="#app-05" class="st-card" onmousemove="this.style.setProperty('--mx',event.offsetX+'px');this.style.setProperty('--my',event.offsetY+'px')">
          <div class="st-name">05. Sentinel Red <span style="font-size:.65rem;color:var(--muted-2)">&rarr;</span></div>
          <div class="st-desc">Adversarial AI testing, prompt injection defense, jailbreak simulation, policy audits.</div>
        </a>
        <a href="#app-06" class="st-card" onmousemove="this.style.setProperty('--mx',event.offsetX+'px');this.style.setProperty('--my',event.offsetY+'px')">
          <div class="st-name">06. Edge SLM Studio <span style="font-size:.65rem;color:var(--muted-2)">&rarr;</span></div>
          <div class="st-desc">Small model quantization (GGUF/AWQ), local inference runtimes, on-prem VPC.</div>
        </a>
      </div>
    </div>

    <!-- Tier 4: Context & Pipelines -->
    <div class="scaffold-tier" onmousemove="this.style.setProperty('--mx',event.offsetX+'px');this.style.setProperty('--my',event.offsetY+'px')">
      <div class="scaffold-tier-header">
        <span class="st-badge">TIER 4 &middot; CONTEXT &amp; SYNTHETIC PIPELINES</span>
        <span class="st-role">Advanced RAG &amp; Data Alignment</span>
      </div>
      <div class="st-grid">
        <a href="#app-07" class="st-card" onmousemove="this.style.setProperty('--mx',event.offsetX+'px');this.style.setProperty('--my',event.offsetY+'px')">
          <div class="st-name">07. Context Matrix <span style="font-size:.65rem;color:var(--muted-2)">&rarr;</span></div>
          <div class="st-desc">GraphRAG, hybrid vector/lexical retrieval, hierarchical chunking, anti-hallucination.</div>
        </a>
        <a href="#app-08" class="st-card" onmousemove="this.style.setProperty('--mx',event.offsetX+'px');this.style.setProperty('--my',event.offsetY+'px')">
          <div class="st-name">08. Data Foundry <span style="font-size:.65rem;color:var(--muted-2)">&rarr;</span></div>
          <div class="st-desc">Synthetic dataset generation, DPO/RLHF alignment, automated schema cleaning.</div>
        </a>
      </div>
    </div>

    <!-- Tier 5: Fullstack & Physical -->
    <div class="scaffold-tier" onmousemove="this.style.setProperty('--mx',event.offsetX+'px');this.style.setProperty('--my',event.offsetY+'px')">
      <div class="scaffold-tier-header">
        <span class="st-badge">TIER 5 &middot; PRODUCT &amp; EMBODIED AI</span>
        <span class="st-role">Streaming UIs &amp; Robotics Control</span>
      </div>
      <div class="st-grid">
        <a href="#app-09" class="st-card" onmousemove="this.style.setProperty('--mx',event.offsetX+'px');this.style.setProperty('--my',event.offsetY+'px')">
          <div class="st-name">09. AI Fullstack <span style="font-size:.65rem;color:var(--muted-2)">&rarr;</span></div>
          <div class="st-desc">Streaming inference frontends, WebSocket agent bridges, non-deterministic state.</div>
        </a>
        <a href="#app-10" class="st-card" onmousemove="this.style.setProperty('--mx',event.offsetX+'px');this.style.setProperty('--my',event.offsetY+'px')">
          <div class="st-name">10. RoboForge <span style="font-size:.65rem;color:var(--muted-2)">&rarr;</span></div>
          <div class="st-desc">Vision-Language-Action (VLA) models, spatial sensor fusion, robotics telemetry.</div>
        </a>
      </div>
    </div>

    <!-- Target -->
    <a href="products.html" class="scaffold-tier st-target" onmousemove="this.style.setProperty('--mx',event.offsetX+'px');this.style.setProperty('--my',event.offsetY+'px')" style="text-decoration:none;display:block;cursor:pointer">
      <div class="scaffold-tier-header">
        <span class="st-badge" style="background:rgba(255,255,255,.12);color:var(--white);border-color:rgba(255,255,255,.35)">FINAL DEPLOYMENT TARGET &rarr;</span>
        <span class="st-role" style="color:var(--white);font-weight:700">Enterprise Production Ready</span>
      </div>
      <div style="font-size:.86rem;color:var(--white);font-weight:700;line-height:1.7">
        ForgeFront Production Systems Layer &middot; WAKE Engine V6 &middot; TITAN Autonomous Platform &middot; Athere Mesh 4.1 &middot; Private Agent Fleets
      </div>
    </a>

  </div>`;

content = content.replace(oldScaffoldMarkup, newScaffoldMarkup);

// Also add IDs to the level blocks in the app roster so clicking the cards jumps straight to them
content = content.replace('<div class="level-block">\\n    <div class="level-heading">LEVEL 03 &amp; 04', '<div class="level-block" id="app-03">\\n    <div class="level-heading">LEVEL 03 &amp; 04');
content = content.replace('<div class="level-block">\\n    <div class="level-heading">LEVEL 05 &amp; 06', '<div class="level-block" id="app-05">\\n    <div class="level-heading">LEVEL 05 &amp; 06');
content = content.replace('<div class="level-block">\\n    <div class="level-heading">LEVEL 07 &amp; 08', '<div class="level-block" id="app-07">\\n    <div class="level-heading">LEVEL 07 &amp; 08');
content = content.replace('<div class="level-block">\\n    <div class="level-heading">LEVEL 09 &amp; 10', '<div class="level-block" id="app-09">\\n    <div class="level-heading">LEVEL 09 &amp; 10');

fs.writeFileSync(path, content, 'utf8');
console.log('Successfully updated learning-suite.html with subtle white backlighting and reactivity!');
