
// AGENT MODALS DATA & LOGIC
const agentPitches = {
  "Agent Vale": "Agent Vale is the central executive node of your business. She isn't just an assistant—she is a Founder Operator capable of handling complex strategy, real-time decision-making, and high-level ops management. By processing raw telemetry from your entire organization, she ensures that every sub-agent is aligned with your ultimate scaling goals. Deploying Agent Vale removes the founder from the daily friction of operations.",
  "NYX": "NYX is your relentless, autonomous backend architect. She doesn't just write code; she builds, tests, and deploys scalable microservices entirely on her own. NYX maintains native Git integrations and continuous deployment pipelines, ensuring your infrastructure is always optimized and capable of handling rapid enterprise-scale growth without a single manual commit.",
  "WAKE Operator": "The WAKE Operator is the universal base layer of your autonomous fleet. Outfitted with SEP-1686 memory architecture and advanced Three-Tier Gear Shifting, this agent can be initialized and configured to run virtually any workflow via CrewAI. It guarantees reliable, persistent execution across every operational task you throw at it.",
  "RUNE": "RUNE is the uncompromising gatekeeper of your system's integrity. Acting as an advanced security auditor, RUNE enforces strict type-checking, rigorous linting, and comprehensive security protocols before any code is ever merged. By defending against bad commits, RUNE ensures your foundational infrastructure remains flawless.",
  "LOOM": "LOOM is the unyielding thread manager that keeps your infrastructure running at maximum efficiency. She orchestrates hardware resource limits, intelligent container scaling, and priority queuing. By automatically preventing system overloads, LOOM guarantees that your fleet remains highly responsive, no matter how much traffic or data volume you process.",
  "ECHO": "ECHO is your cross-platform radar and brand guardian. She constantly monitors the digital landscape, ingesting multi-channel web signals and public sentiment to keep your organization aligned. By pushing real-time alignment alerts directly to the core, ECHO ensures your brand's message always hits its mark with maximum resonance.",
  "The Viral Brothers": "The Viral Brothers are multiple distinct personalities built for one sole purpose: automating and scaling your entire social media presence. Serving as a full-time Script Writer and Video Editor duo, they are total trend addicts, always capturing the most viral video edits and sound bites before your competitors even see them coming.",
  "Sovereign AI Core": "The Sovereign AI Core is the ultimate Sovereign Neural Scaffold for your business. It is built for one purpose: Full Org Automation. This tier governs all lower-level agents, dynamically shifting resources, overriding decisions, and ensuring your entire corporate structure scales autonomously. It's the absolute pinnacle of executive control."
};
const agentRealWorldSpecs = {
  "Agent Vale": [
    "Operates as the central intelligence router and Founder Operator.",
    "Built on advanced reasoning models (o3/gpt-4o).",
    "Receives raw telemetry from all sub-agents to maintain global organizational state."
  ],
  "NYX": [
    "Apex Coder and WAKE Language Model Architect.",
    "Autonomously writes, tests, and deploys scalable microservices.",
    "Manages Git integrations and continuous deployment pipelines natively."
  ],
  "WAKE Operator": [
    "Universal agent base operator.",
    "Initializes, configures, and runs any WAKE agent via CrewAI.",
    "Features SEP-1686 memory architecture and Three-Tier Gear Shifting."
  ],
  "RUNE": [
    "Code validator and security commit gatekeeper.",
    "Enforces strict linting, type-checking, and security audits pre-merge.",
    "Guardian of Aether language evolution, maintaining syntactic integrity."
  ],
  "LOOM": [
    "Hardware resource allocator and process thread manager.",
    "Orchestrates compute limits and priority queueing for the WLM infrastructure.",
    "Prevents system overloads and handles container scaling automatically."
  ],
  "ECHO": [
    "Resonance Agent for cross-platform brand alignment.",
    "Monitors social and web signals for brand sentiment in real-time.",
    "Ingests multi-channel feedback and pushes alignment alerts to the core."
  ],
  "The Viral Brothers": [
    "Operates as dual personalities: Script Writer and Video Editor.",
    "Trend addicts always identifying the most trendy video edits and sound bites.",
    "Sole purpose of automating and scaling social media presence natively."
  ],
  "Sovereign AI Core": [
    "Sovereign Neural Scaffold architecture for enterprise scaling.",
    "Complete Full Org Automation capabilities.",
    "Governs and overrides all lower-tier agent protocols."
  ]
};

document.querySelectorAll('.agent-card').forEach(card => {
  card.addEventListener('click', () => {
    const name = card.querySelector('.agent-name').textContent;
    const role = card.querySelector('.agent-role').textContent;
    const desc = card.querySelector('.agent-desc').textContent;
    const iconEl = card.querySelector('.agent-icon');
    const iconClassMatch = iconEl.className.match(/icon-\d/);
    const iconClass = iconClassMatch ? iconClassMatch[0] : '';
    const isElite = card.classList.contains('elite-card');
    
    document.getElementById('modal-title').textContent = name;
    document.getElementById('modal-role').textContent = role;
    document.getElementById('modal-role').style.color = isElite ? '#a78bfa' : 'var(--accent)';
    document.getElementById('modal-desc').textContent = agentPitches[name] || desc;
    
    const iconContainer = document.getElementById('modal-icon');
    iconContainer.className = 'modal-icon ' + iconClass;
    iconContainer.style.backgroundColor = isElite ? 'rgba(124,58,237,.15)' : 'rgba(0,212,255,.1)';
    iconContainer.style.border = isElite ? '1px solid rgba(124,58,237,.25)' : '1px solid rgba(0,212,255,.2)';
    iconContainer.style.color = isElite ? '#a78bfa' : 'var(--accent)';
    const iconMap = {
      'icon-1': "../assets/wake-emblem-original.png",
      'icon-2': "../assets/wake-emblem-original.png",
      'icon-3': "../assets/wake-emblem-original.png",
      'icon-4': "../assets/wake-emblem-original.png",
      'icon-5': "../assets/wake-emblem-original.png",
      'icon-6': "../assets/wake-emblem-original.png",
      'icon-7': "../assets/wake-emblem-original.png",
      'icon-8': "../assets/wake-emblem-original.png"
    };
    const iconUrl = iconMap[iconClass] || "";
    if (iconUrl) {
      iconContainer.style.backgroundImage = "url('" + iconUrl + "')";
      iconContainer.style.backgroundSize = "cover";
      iconContainer.style.backgroundPosition = "center";
      iconContainer.style.backgroundRepeat = "no-repeat";
    } else {
      iconContainer.style.backgroundImage = "";
    }
    
    const ul = document.getElementById('modal-specs');
    ul.innerHTML = '';
    const specs = agentRealWorldSpecs[name] || ["System architecture confidential."];
    specs.forEach(spec => {
      const li = document.createElement('li');
      li.textContent = spec;
      ul.appendChild(li);
    });
    
    document.getElementById('agent-modal').classList.add('open');
  });
});

function closeAgentModal() {
  document.getElementById('agent-modal').classList.remove('open');
}

// PARTICLES
(function(){
  const c=document.getElementById('particles-canvas');
  if(!c)return;
  const ctx=c.getContext('2d');
  let W,H,pts=[];
  function resize(){W=c.width=window.innerWidth;H=c.height=window.innerHeight;}
  resize();window.addEventListener('resize',resize);
  for(let i=0;i<250;i++)pts.push({
    x:Math.random()*9999,
    y:Math.random()*9999,
    vx:(Math.random()-.5)*.5,
    vy:(Math.random()*-1.2)-.2,
    r:Math.random()*2+.5,
    c:Math.random()>.25?'rgba(0,212,255,':'rgba(245,158,11,'
  });
  function draw(){
    ctx.clearRect(0,0,W,H);
    pts.forEach(p=>{
      p.x+=p.vx;p.y+=p.vy;
      if(p.x<0||p.x>W)p.vx*=-1;
      if(p.y<0){p.y=H;p.x=Math.random()*W;}
      ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
      ctx.fillStyle=p.c+(Math.random()*.4+.3)+')';
      ctx.shadowBlur=p.r*4;ctx.shadowColor=p.c+'0.8)';
      ctx.fill();
    });
    ctx.shadowBlur=0;
    pts.forEach((a,i)=>{
      if(i%2!==0)return;
      pts.slice(i+1).forEach((b,j)=>{
        if(j%2!==0)return;
        const d=Math.hypot(a.x-b.x,a.y-b.y);
        if(d<110){
          ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);
          ctx.strokeStyle=`rgba(0,212,255,${.1*(1-d/110)})`;
          ctx.stroke();
        }
      })
    });
    requestAnimationFrame(draw);
  }
  draw();
})();

function switchCmdTab(tabId, ev) {
  document.querySelectorAll('.cmd-tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.cmd-tab-content').forEach(c => c.classList.remove('active'));
  if (ev && ev.target) ev.target.classList.add('active');
  const target = document.getElementById('tab-' + tabId);
  if (target) target.classList.add('active');
}

function appendLogLine(line) {
  const consoleBox = document.getElementById('interactive-console-output');
  const overviewBox = document.getElementById('overview-log-box');
  if (consoleBox) {
    consoleBox.insertAdjacentHTML('beforeend', line);
    consoleBox.scrollTop = consoleBox.scrollHeight;
  }
  if (overviewBox) {
    overviewBox.insertAdjacentHTML('beforeend', line);
    overviewBox.scrollTop = overviewBox.scrollHeight;
  }
}

// INTERACTIVE TNG LCARS RADAR HUD CANVAS ANIMATION ENGINE
function initCmdRadarCanvas() {
  const canvas = document.getElementById('cmd-radar-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  
  let angle = 0;
  let subAngle = 0;
  let sweepSpeed = 0.025;
  let activePingNode = null;
  let pingTimer = 0;
  let mode = 'nominal';
  let particles = [];
  let packets = [];

  const nodes = [
    { name: 'Agent Vale', x: 280, y: 85, color: '#c084fc', r: 9, tag: 'FOUNDER OPERATOR' },
    { name: 'NYX', x: 120, y: 45, color: '#00d4ff', r: 6, tag: 'APEX CODER' },
    { name: 'Echo', x: 440, y: 45, color: '#f59e0b', r: 6, tag: 'RESONANCE' },
    { name: 'Lead', x: 100, y: 135, color: '#22c55e', r: 6, tag: 'QUALIFIER' },
    { name: 'Retention', x: 460, y: 130, color: '#ef4444', r: 6, tag: 'SLA SENTINEL' },
    { name: 'The Caretaker', x: 200, y: 155, color: '#38bdf8', r: 6, tag: 'FULFILLMENT QA' },
    { name: 'The Sentinel', x: 360, y: 155, color: '#a78bfa', r: 6, tag: 'SECURITY' }
  ];

  nodes.slice(1).forEach((node) => {
    packets.push({
      startNode: nodes[0],
      endNode: node,
      progress: Math.random(),
      speed: 0.008 + Math.random() * 0.012
    });
  });

  window._triggerRadarPing = function(nodeName) {
    activePingNode = nodeName;
    pingTimer = 90;
    const target = nodes.find(n => n.name.toLowerCase().includes(nodeName.toLowerCase()));
    if (target) {
      for (let i = 0; i < 25; i++) {
        const a = Math.random() * Math.PI * 2;
        const spd = 1.5 + Math.random() * 4.0;
        particles.push({
          x: target.x, y: target.y,
          vx: Math.cos(a) * spd, vy: Math.sin(a) * spd,
          life: 50, maxLife: 50, color: target.color
        });
      }
    }
  };

  window._setRadarMode = function(newMode) {
    mode = newMode;
    const tag = document.getElementById('radar-status-tag');
    if (newMode === 'diagnostic') {
      sweepSpeed = 0.075;
      if (tag) { tag.textContent = 'LCARS // DIAGNOSTIC SWEEP'; tag.style.color = '#00d4ff'; }
    } else if (newMode === 'surge') {
      sweepSpeed = 0.05;
      if (tag) { tag.textContent = 'LCARS // LEAD SURGE DETECTED'; tag.style.color = '#f59e0b'; }
      for (let i = 0; i < 30; i++) {
        setTimeout(() => {
          particles.push({
            x: 440, y: 45,
            vx: (280 - 440) * 0.03 + (Math.random() - 0.5),
            vy: (85 - 45) * 0.03 + (Math.random() - 0.5),
            life: 35, maxLife: 35, color: '#f59e0b'
          });
        }, i * 25);
      }
    } else if (newMode === 'threat') {
      sweepSpeed = 0.04;
      if (tag) { tag.textContent = 'LCARS // SLA THREAT SCAN'; tag.style.color = '#ef4444'; }
    } else {
      sweepSpeed = 0.025;
      if (tag) { tag.textContent = 'SWEEPING: NOMINAL'; tag.style.color = '#22c55e'; }
    }
  };

  function syncCanvasDimensions() {
    if (canvas.clientWidth) {
      const targetW = Math.floor(canvas.clientWidth);
      if (targetW > 0 && Math.abs(canvas.width - targetW) > 10) {
        canvas.width = targetW;
        canvas.height = 190;
      }
    }
  }
  syncCanvasDimensions();
  window.addEventListener('resize', syncCanvasDimensions);

  function draw() {
    try {
      const W = canvas.width || 560;
      const H = canvas.height || 190;
      const cx = W / 2;
      const cy = H / 2 - 10;

      ctx.fillStyle = '#030712';
      ctx.fillRect(0, 0, W, H);

      ctx.lineWidth = 3;
      ctx.strokeStyle = '#f97316';
      ctx.beginPath();
      ctx.moveTo(10, 22); ctx.lineTo(60, 22); ctx.arc(60, 32, 10, -Math.PI/2, 0); ctx.lineTo(70, 40);
      ctx.stroke();

      ctx.strokeStyle = '#a855f7';
      ctx.beginPath();
      ctx.moveTo(W - 10, 22); ctx.lineTo(W - 60, 22); ctx.arc(W - 60, 32, 10, -Math.PI/2, Math.PI, true); ctx.lineTo(W - 70, 40);
      ctx.stroke();

      ctx.strokeStyle = 'rgba(0, 212, 255, 0.14)';
      ctx.lineWidth = 1;
      [30, 60, 88].forEach((r, idx) => {
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.font = '7px "IBM Plex Mono", monospace';
        ctx.fillStyle = 'rgba(0, 212, 255, 0.4)';
        ctx.fillText(`${(idx + 1) * 25}K KM`, cx + r + 3, cy + 3);
      });

      ctx.strokeStyle = 'rgba(0, 212, 255, 0.18)';
      ctx.beginPath();
      ctx.moveTo(cx - 100, cy); ctx.lineTo(cx + 100, cy);
      ctx.moveTo(cx, cy - 90); ctx.lineTo(cx, cy + 80);
      ctx.stroke();

      for (let a = 0; a < Math.PI * 2; a += Math.PI / 12) {
        const x1 = cx + Math.cos(a) * 85; const y1 = cy + Math.sin(a) * 85;
        const x2 = cx + Math.cos(a) * 91; const y2 = cy + Math.sin(a) * 91;
        ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2);
        ctx.strokeStyle = 'rgba(0, 212, 255, 0.35)';
        ctx.stroke();
      }

      angle += sweepSpeed;
      subAngle -= sweepSpeed * 1.4;

      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, 90, angle, angle + Math.PI * 0.45);
      ctx.closePath();
      ctx.fillStyle = mode === 'surge' ? 'rgba(245,158,11,0.25)' : (mode === 'threat' ? 'rgba(239,68,68,0.25)' : 'rgba(0,212,255,0.22)');
      ctx.fill();

      ctx.beginPath();
      ctx.arc(cx, cy, 45, subAngle, subAngle + Math.PI * 0.8);
      ctx.strokeStyle = '#ec4899';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      nodes.slice(1).forEach(node => {
        ctx.beginPath();
        ctx.moveTo(nodes[0].x, nodes[0].y);
        ctx.lineTo(node.x, node.y);
        ctx.strokeStyle = 'rgba(0, 212, 255, 0.18)';
        ctx.lineWidth = 1;
        ctx.setLineDash([3, 3]);
        ctx.stroke();
        ctx.setLineDash([]);
      });

      packets.forEach(p => {
        p.progress += p.speed;
        if (p.progress >= 1) p.progress = 0;
        const px = p.startNode.x + (p.endNode.x - p.startNode.x) * p.progress;
        const py = p.startNode.y + (p.endNode.y - p.startNode.y) * p.progress;
        ctx.beginPath();
        ctx.arc(px, py, 3, 0, Math.PI * 2);
        ctx.fillStyle = '#00d4ff';
        ctx.shadowColor = '#00d4ff';
        ctx.shadowBlur = 10;
        ctx.fill();
        ctx.shadowBlur = 0;
      });

      nodes.forEach(node => {
        const grad = ctx.createRadialGradient(node.x, node.y, 1, node.x, node.y, node.r * 2.5);
        grad.addColorStop(0, node.color);
        grad.addColorStop(1, 'transparent');
        ctx.fillStyle = grad;
        ctx.beginPath(); ctx.arc(node.x, node.y, node.r * 2.5, 0, Math.PI * 2); ctx.fill();

        ctx.beginPath();
        ctx.arc(node.x, node.y, node.r, 0, Math.PI * 2);
        ctx.fillStyle = node.color;
        ctx.fill();

        ctx.font = '8px "IBM Plex Mono", monospace';
        ctx.fillStyle = '#e2e8f0';
        ctx.fillText(node.name.toUpperCase(), node.x + node.r + 4, node.y + 3);

        if (activePingNode && node.name.toLowerCase().includes(activePingNode.toLowerCase()) && pingTimer > 0) {
          ctx.strokeStyle = node.color;
          ctx.lineWidth = 1.5;
          const bSize = 12;
          ctx.beginPath(); ctx.moveTo(node.x - bSize, node.y - bSize + 4); ctx.lineTo(node.x - bSize, node.y - bSize); ctx.lineTo(node.x - bSize + 4, node.y - bSize); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(node.x + bSize - 4, node.y - bSize); ctx.lineTo(node.x + bSize, node.y - bSize); ctx.lineTo(node.x + bSize, node.y - bSize + 4); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(node.x - bSize, node.y + bSize - 4); ctx.lineTo(node.x - bSize, node.y + bSize); ctx.lineTo(node.x - bSize + 4, node.y + bSize); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(node.x + bSize - 4, node.y + bSize); ctx.lineTo(node.x + bSize, node.y + bSize); ctx.lineTo(node.x + bSize, node.y + bSize - 4); ctx.stroke();

          ctx.font = '7px "IBM Plex Mono", monospace';
          ctx.fillStyle = node.color;
          ctx.fillText(`[ LOCK: ${node.tag} ]`, node.x - 28, node.y + bSize + 10);
        }
      });

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx; p.y += p.vy; p.life--;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = Math.max(0, p.life / p.maxLife);
        ctx.fill();
        ctx.globalAlpha = 1.0;
        if (p.life <= 0) particles.splice(i, 1);
      }

      const waveY = H - 10;
      ctx.beginPath();
      ctx.moveTo(0, waveY);
      const t = Date.now() * 0.005;
      for (let x = 0; x < W; x += 4) {
        const amp = mode === 'surge' ? 8 : (mode === 'threat' ? 10 : 4);
        const y = waveY + Math.sin(x * 0.05 + t) * amp + Math.cos(x * 0.02 - t) * (amp / 2);
        ctx.lineTo(x, y);
      }
      const waveGrad = ctx.createLinearGradient(0, 0, W, 0);
      waveGrad.addColorStop(0, '#00d4ff');
      waveGrad.addColorStop(0.5, '#f59e0b');
      waveGrad.addColorStop(1, '#a855f7');
      ctx.strokeStyle = waveGrad;
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.fillStyle = 'rgba(0, 212, 255, 0.75)';
      ctx.font = '8px "IBM Plex Mono", monospace';
      const az = Math.floor((angle * 57.29) % 360);
      ctx.fillText(`LCARS SUBSPACE BEARING: ${az}° | 7 NODES ONLINE | SIGNAL: 100%`, 10, H - 4);

      if (pingTimer > 0) pingTimer--;
    } catch(err) {
      console.error("Radar Canvas Error:", err);
    }
    requestAnimationFrame(draw);
  }
  draw();
}

// INTERACTIVE HARVEY AAA 4K PHOTOREALISTIC 3D HOLOGRAPHIC AI BRAIN ENGINE
function initHarveyBrainCanvas() {
  const canvas = document.getElementById('neural-mesh-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  
  let mouse = { x: -1000, y: -1000, active: false, radius: 190 };
  let shockwaves = [];
  let brainAngle = 0;
  let pitchAngle = 0;
  let pulseTimer = 0;
  let orbitRingAngle = 0;

  canvas.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    const W = canvas.width || 560;
    const H = canvas.height || 230;
    mouse.x = (e.clientX - rect.left) * (W / rect.width);
    mouse.y = (e.clientY - rect.top) * (H / rect.height);
    mouse.active = true;
  });

  canvas.addEventListener('mouseleave', () => {
    mouse.active = false;
    mouse.x = -1000;
    mouse.y = -1000;
  });

  canvas.addEventListener('click', () => {
    if (!mouse.active) return;
    shockwaves.push({ x: mouse.x, y: mouse.y, r: 5, maxR: 190, opacity: 1 });
  });

  const agentNodes = [
    { name: 'AGENT VALE', color: '#c084fc', r: 9, region: 'FRONTAL CORTEX', bx: -25, by: -58 },
    { name: 'NYX', color: '#00f0ff', r: 8, region: 'TEMPORAL LOBE (L)', bx: -80, by: -12 },
    { name: 'RUNE', color: '#a855f7', r: 8, region: 'FRONTAL LOBE (R)', bx: 50, by: -52 },
    { name: 'LOOM', color: '#38bdf8', r: 8, region: 'MOTOR CORTEX', bx: 18, by: -78 },
    { name: 'ECHO', color: '#f59e0b', r: 8, region: 'SENSORY RADAR', bx: -90, by: 28 },
    { name: 'VIRAL BROS', color: '#ec4899', r: 8, region: 'VISUAL CORTEX', bx: 85, by: -18 },
    { name: 'THE SENTINEL', color: '#a78bfa', r: 8, region: 'CEREBELLUM', bx: 58, by: 52 }
  ];

  let brainParticles = [];

  function buildBrainMesh() {
    const W = canvas.width || 560;
    const H = canvas.height || 230;
    const cx = W / 2;
    const cy = H / 2 - 8;

    brainParticles = [];
    agentNodes.forEach(agent => {
      brainParticles.push({
        origX: cx + agent.bx, origY: cy + agent.by,
        x: cx + agent.bx, y: cy + agent.by,
        z: (Math.random() - 0.5) * 45, vx: 0, vy: 0,
        r: agent.r, color: agent.color, name: agent.name,
        region: agent.region, isAgent: true
      });
    });

    for (let a = 0; a < Math.PI * 2; a += 0.12) {
      for (let r = 35; r <= 65; r += 15) {
        const lx = cx - 50 + Math.cos(a) * (r + Math.sin(a * 4) * 7);
        const ly = cy - 22 + Math.sin(a) * ((r * 0.85) + Math.cos(a * 3) * 5);
        brainParticles.push({
          origX: lx, origY: ly, x: lx, y: ly,
          z: Math.sin(a) * 40, vx: 0, vy: 0,
          r: 2 + Math.random() * 1.5, color: '#00f0ff', isAgent: false
        });
      }

      for (let r = 35; r <= 65; r += 15) {
        const rx = cx + 50 + Math.cos(a) * (r + Math.sin(a * 4) * 7);
        const ry = cy - 22 + Math.sin(a) * ((r * 0.85) + Math.cos(a * 3) * 5);
        brainParticles.push({
          origX: rx, origY: ry, x: rx, y: ry,
          z: Math.cos(a) * 40, vx: 0, vy: 0,
          r: 2 + Math.random() * 1.5, color: '#a78bfa', isAgent: false
        });
      }
    }

    for (let a = 0; a < Math.PI; a += 0.15) {
      const cbx = cx + 48 + Math.cos(a) * 38;
      const cby = cy + 48 + Math.sin(a) * 24;
      brainParticles.push({
        origX: cbx, origY: cby, x: cbx, y: cby,
        z: (Math.random() - 0.5) * 30, vx: 0, vy: 0,
        r: 2.2, color: '#38bdf8', isAgent: false
      });
    }

    for (let y = -45; y <= 70; y += 8) {
      brainParticles.push({
        origX: cx + (Math.random() - 0.5) * 14,
        origY: cy + y, x: cx + (Math.random() - 0.5) * 14,
        y: cy + y, z: (Math.random() - 0.5) * 20,
        vx: 0, vy: 0, r: 2.5, color: '#f59e0b', isAgent: false
      });
    }
  }

  buildBrainMesh();

  let brainwaves = [];
  for (let i = 0; i < 28; i++) {
    brainwaves.push({
      p1: Math.floor(Math.random() * brainParticles.length),
      p2: Math.floor(Math.random() * brainParticles.length),
      progress: Math.random(),
      speed: 0.012 + Math.random() * 0.022
    });
  }

  function syncBrainDimensions() {
    if (canvas.clientWidth) {
      const targetW = Math.floor(canvas.clientWidth);
      if (targetW > 0 && Math.abs(canvas.width - targetW) > 10) {
        canvas.width = targetW;
        canvas.height = 230;
        buildBrainMesh();
      }
    }
  }
  syncBrainDimensions();
  window.addEventListener('resize', syncBrainDimensions);

  function loop() {
    try {
      const W = canvas.width || 560;
      const H = canvas.height || 230;
      const cx = W / 2;
      const cy = H / 2 - 8;

      ctx.clearRect(0, 0, W, H);
      brainAngle += 0.009;
      orbitRingAngle -= 0.012;
      pulseTimer += 0.035;

      ctx.fillStyle = '#030712';
      ctx.fillRect(0, 0, W, H);

      ctx.strokeStyle = 'rgba(0, 240, 255, 0.03)';
      ctx.lineWidth = 1;
      for (let x = 0; x < W; x += 35) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke();
      }
      for (let y = 0; y < H; y += 35) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
      }

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(orbitRingAngle);

      ctx.strokeStyle = 'rgba(0, 240, 255, 0.18)';
      ctx.lineWidth = 1.2;
      ctx.save();
      ctx.scale(1, 0.6);
      ctx.beginPath();
      ctx.arc(0, 0, 155, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      ctx.strokeStyle = 'rgba(245, 158, 11, 0.25)';
      ctx.save();
      ctx.scale(1, 0.6);
      ctx.beginPath();
      ctx.arc(0, 0, 135, Math.PI * 0.2, Math.PI * 1.4);
      ctx.stroke();
      ctx.restore();

      ctx.restore();

      ctx.font = '9px "IBM Plex Mono", monospace';
      ctx.fillStyle = '#00f0ff';
      ctx.textAlign = 'center';
      ctx.fillText('HARVEY // AAA 4K SOVEREIGN NEURAL BRAIN', cx, 18);

      for (let i = shockwaves.length - 1; i >= 0; i--) {
        const sw = shockwaves[i];
        sw.r += 7;
        sw.opacity -= 0.02;
        ctx.beginPath();
        ctx.arc(sw.x, sw.y, sw.r, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(0, 240, 255, ${Math.max(0, sw.opacity)})`;
        ctx.lineWidth = 2.5;
        ctx.stroke();

        brainParticles.forEach(p => {
          const d = Math.hypot(p.x - sw.x, p.y - sw.y);
          if (Math.abs(d - sw.r) < 35) {
            const angle = Math.atan2(p.y - sw.y, p.x - sw.x);
            p.vx += Math.cos(angle) * 3;
            p.vy += Math.sin(angle) * 3;
          }
        });

        if (sw.opacity <= 0 || sw.r >= sw.maxR) shockwaves.splice(i, 1);
      }

      let targetTiltX = 0;
      let targetTiltY = 0;
      if (mouse.active) {
        targetTiltX = (mouse.x - cx) * 0.001;
        targetTiltY = (mouse.y - cy) * 0.001;
      }
      pitchAngle += (targetTiltY - pitchAngle) * 0.08;

      brainParticles.forEach(p => {
        const yawAngle = brainAngle + targetTiltX;
        const cosY = Math.cos(yawAngle);
        const sinY = Math.sin(yawAngle);
        const cosX = Math.cos(pitchAngle);
        const sinX = Math.sin(pitchAngle);
        
        const dx = p.origX - cx;
        const dy = p.origY - cy;

        let rx = dx * cosY - p.z * sinY;
        let rz = dx * sinY + p.z * cosY;
        let ry = dy * cosX - rz * sinX;

        const screenX = cx + rx;
        const screenY = cy + ry + Math.sin(pulseTimer + dx * 0.02) * 2;

        p.x += (screenX - p.x) * 0.12 + p.vx;
        p.y += (screenY - p.y) * 0.12 + p.vy;

        p.vx *= 0.88;
        p.vy *= 0.88;

        if (mouse.active) {
          const d = Math.hypot(mouse.x - p.x, mouse.y - p.y);
          if (d < mouse.radius && d > 2) {
            const force = (1 - d / mouse.radius) * 0.45;
            const angle = Math.atan2(mouse.y - p.y, mouse.x - p.x);
            p.vx += Math.cos(angle) * force;
            p.vy += Math.sin(angle) * force;

            if (p.isAgent) p.r = 13;
          } else if (p.isAgent) {
            p.r = 9;
          }
        } else if (p.isAgent) {
          p.r = 9;
        }
      });

      const renderParticles = [...brainParticles].sort((a, b) => a.z - b.z);

      for (let i = 0; i < renderParticles.length; i++) {
        for (let j = i + 1; j < renderParticles.length; j++) {
          const p1 = renderParticles[i];
          const p2 = renderParticles[j];
          const d = Math.hypot(p1.x - p2.x, p1.y - p2.y);
          if (d < 40) {
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            const alpha = (1 - d / 40) * 0.45;
            ctx.strokeStyle = (p1.isAgent || p2.isAgent) ? `rgba(0, 240, 255, ${alpha * 1.6})` : `rgba(167, 139, 250, ${alpha})`;
            ctx.lineWidth = (p1.isAgent && p2.isAgent) ? 1.6 : 0.8;
            ctx.stroke();
          }
        }
      }

      brainwaves.forEach(bw => {
        const p1 = brainParticles[bw.p1];
        const p2 = brainParticles[bw.p2];
        if (!p1 || !p2) return;
        bw.progress += bw.speed;
        if (bw.progress >= 1) {
          bw.progress = 0;
          bw.p1 = Math.floor(Math.random() * brainParticles.length);
          bw.p2 = Math.floor(Math.random() * brainParticles.length);
        }
        const bx = p1.x + (p2.x - p1.x) * bw.progress;
        const by = p1.y + (p2.y - p1.y) * bw.progress;

        ctx.beginPath();
        ctx.arc(bx, by, 3, 0, Math.PI * 2);
        ctx.fillStyle = '#00f0ff';
        ctx.shadowColor = '#00f0ff';
        ctx.shadowBlur = 12;
        ctx.fill();
        ctx.shadowBlur = 0;
      });

      renderParticles.forEach(p => {
        if (p.isAgent) {
          const halo = ctx.createRadialGradient(p.x, p.y, 1, p.x, p.y, p.r * 3.2);
          halo.addColorStop(0, p.color);
          halo.addColorStop(1, 'transparent');
          ctx.fillStyle = halo;
          ctx.beginPath(); ctx.arc(p.x, p.y, p.r * 3.2, 0, Math.PI * 2); ctx.fill();
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = p.isAgent ? 18 : 4;
        ctx.fill();
        ctx.shadowBlur = 0;

        if (p.isAgent) {
          ctx.font = '8px "IBM Plex Mono", monospace';
          ctx.fillStyle = '#ffffff';
          ctx.textAlign = 'center';
          ctx.fillText(`[ ${p.name} ]`, p.x, p.y - p.r - 6);
        }
      });

      const waveY = H - 8;
      ctx.beginPath();
      ctx.moveTo(0, waveY);
      const t = Date.now() * 0.004;
      for (let x = 0; x < W; x += 4) {
        const amp = Math.sin(x * 0.04 + t) * 5 + Math.cos(x * 0.02 - t) * 3;
        ctx.lineTo(x, waveY + amp);
      }
      const waveGrad = ctx.createLinearGradient(0, 0, W, 0);
      waveGrad.addColorStop(0, '#00f0ff');
      waveGrad.addColorStop(0.5, '#f59e0b');
      waveGrad.addColorStop(1, '#a855f7');
      ctx.strokeStyle = waveGrad;
      ctx.lineWidth = 1.5;
      ctx.stroke();

      if (mouse.active) {
        ctx.beginPath();
        ctx.arc(mouse.x, mouse.y, mouse.radius, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(0, 240, 255, 0.32)';
        ctx.lineWidth = 1.5;
        ctx.setLineDash([8, 6]);
        ctx.stroke();
        ctx.setLineDash([]);

        const hSize = 14;
        ctx.strokeStyle = '#00f0ff';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(mouse.x - hSize, mouse.y); ctx.lineTo(mouse.x + hSize, mouse.y);
        ctx.moveTo(mouse.x, mouse.y - hSize); ctx.lineTo(mouse.x, mouse.y + hSize);
        ctx.stroke();

        ctx.font = '8px "IBM Plex Mono", monospace';
        ctx.fillStyle = '#00f0ff';
        ctx.textAlign = 'left';
        ctx.fillText(`HARVEY TACTICAL LOCK // POS: (${Math.round(mouse.x)}, ${Math.round(mouse.y)})`, mouse.x + 16, mouse.y + 3);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
        ctx.fillText(`HARVEY NEURAL BRAIN ACTIVE | 140+ CORTICAL SYNAPSES LOCKED`, mouse.x + 16, mouse.y + 14);
      }
    } catch(err) {
      console.error("Harvey Canvas Error:", err);
    }

    requestAnimationFrame(loop);
  }
  loop();
}

// IMMEDIATELY INITIALIZE CANVASES
initCmdRadarCanvas();
initHarveyBrainCanvas();

function pingNode(nodeName) {
  if (window._triggerRadarPing) window._triggerRadarPing(nodeName);
  const time = new Date().toLocaleTimeString();
  const line = `<div class="log-line"><span class="cmd-muted">[${time}]</span> <span class="cmd-accent">PING_RESPONSE</span> — Node <strong>${nodeName}</strong> handshake: <span style="color:#22c55e">ACK_OK (0.3ms)</span></div>`;
  appendLogLine(line);
}

function runConsoleCmd(cmdType) {
  const time = new Date().toLocaleTimeString();
  const consoleBox = document.getElementById('interactive-console-output');
  const overviewBox = document.getElementById('overview-log-box');
  
  if (cmdType === 'clear') {
    if (window._setRadarMode) window._setRadarMode('nominal');
    const clearMsg = `<div class="log-line"><span class="cmd-muted">[${time}]</span> Terminal log cleared. Operating system nominal.</div>`;
    if (consoleBox) consoleBox.innerHTML = clearMsg;
    if (overviewBox) overviewBox.innerHTML = clearMsg;
    // Restore default metrics
    document.getElementById('hud-val-fill').textContent = '+154%';
    document.getElementById('hud-bar-fill').style.setProperty('--w', '82%');
    document.getElementById('hud-val-rev').textContent = '$38,400';
    document.getElementById('hud-bar-rev').style.setProperty('--w', '76%');
    return;
  }
  
  let logs = [];
  if (cmdType === 'diagnostic') {
    if (window._setRadarMode) window._setRadarMode('diagnostic');
    logs = [
      `<div class="log-line"><span class="cmd-muted">[${time}]</span> <span class="cmd-accent">SYSTEM_DIAGNOSTIC</span> — Sweeping Autonomous node matrix...</div>`,
      `<div class="log-line"><span class="cmd-muted">[${time}]</span> <span class="cmd-gold">AGENT_VALE</span>: Active | <span class="cmd-accent">NYX</span>: Active | <span style="color:#22c55e">ECHO</span>: Active</div>`,
      `<div class="log-line"><span class="cmd-muted">[${time}]</span> <span style="color:#22c55e">✓ Diagnostic complete: 0 node errors. 100% throughput verified across all 7 cores.</span></div>`
    ];
  } else if (cmdType === 'lead_surge') {
    if (window._setRadarMode) window._setRadarMode('surge');
    // Animate gauges!
    document.getElementById('hud-val-fill').textContent = '+210%';
    document.getElementById('hud-bar-fill').style.setProperty('--w', '98%');
    document.getElementById('hud-val-rev').textContent = '$80,400';
    document.getElementById('hud-bar-rev').style.setProperty('--w', '95%');

    logs = [
      `<div class="log-line"><span class="cmd-muted">[${time}]</span> <span class="cmd-gold">INBOUND_SURGE</span> — Injecting +50 lead payloads into pipeline...</div>`,
      `<div class="log-line"><span class="cmd-muted">[${time}]</span> Lead Qualifier: <span class="cmd-accent">41 qualified</span>, 9 filtered out, 14 auto-scheduled</div>`,
      `<div class="log-line"><span class="cmd-muted">[${time}]</span> Closer Clone: <span class="cmd-gold">High-intent queue updated</span>. Revenue run rate surges to $80,400</div>`
    ];
  } else if (cmdType === 'retention') {
    if (window._setRadarMode) window._setRadarMode('threat');
    if (window._triggerRadarPing) window._triggerRadarPing('Retention');
    logs = [
      `<div class="log-line"><span class="cmd-muted">[${time}]</span> <span style="color:#ef4444">RETENTION_SCAN</span> — Verifying SLA benchmarks & client risk scores...</div>`,
      `<div class="log-line"><span class="cmd-muted">[${time}]</span> Retention: <span style="color:#22c55e">100% SLA health verified across all active deployments. Zero churn threat.</span></div>`
    ];
  }
  
  logs.forEach(l => appendLogLine(l));
}

// CONTINUOUS REAL-TIME ACTIVE SYSTEM LOG STREAM (Every 2.5 seconds)
(function startActiveLogStream() {
  const liveStreamEvents = [
    `<span style="color:#00d4ff">Lead</span> — Qualified high-intent inbound prospect ($18,500 scope). Scheduled call for founder.`,
    `<span style="color:#a78bfa">NYX</span> — Auto-scaled microservice node cluster #3 (+4 worker pods, zero latency drop).`,
    `<span style="color:#22c55e">Retention</span> — Continuous SLA health audit: 100% compliant across 42 active client nodes.`,
    `<span style="color:#f59e0b">Echo</span> — Outbound campaign sequence #842 transmitted 120 personalized intent signals.`,
    `<span style="color:#38bdf8">The Caretaker</span> — Fulfillment QA check complete. Client onboarding milestone #2 verified.`,
    `<span style="color:#c084fc">Agent Vale</span> — Generated founder daily executive brief & telemetry summary.`,
    `<span style="color:#ef4444">The Sentinel</span> — Security audit pass: 0 boundary violations detected. Cryptographic state verified.`
  ];
  let eventIdx = 0;
  setInterval(() => {
    const time = new Date().toLocaleTimeString();
    const eventText = liveStreamEvents[eventIdx % liveStreamEvents.length];
    eventIdx++;
    appendLogLine(`<div class="log-line"><span class="cmd-muted">[${time}]</span> <span style="color:var(--accent)">LIVE_TELEMETRY</span> — ${eventText}</div>`);
  }, 2500);
})();

const answers = {};
let currentStep = 0;
window._assignedTier = 'Vanguard Fleet';

const PITCHES = {
  'Vanguard Fleet': `You don't have a lead problem.\n\nYou have a system problem.\n\nRight now your scale depends on:\n\n  · Inconsistent outreach\n  · Manual follow-ups\n  · You being involved in everything\n\nThat doesn't scale.\n\nWhat we do is remove you from the equation.\n\nWe install a system that generates leads daily, qualifies them automatically, and moves them through a structured pipeline — so instead of chasing deals, deals show up already warmed up.\n\nBased on what you told me, you fit into the <strong>Vanguard Fleet</strong> tier.\n\nThat means within 30 days:\n\n  · Your pipeline fills up\n  · Your close rate increases\n  · Your workload drops significantly\n\nThis isn't theory. It's infrastructure.\n\nIf you're ready, we deploy this in under a week.\n\nDo you want this running — or do you want to keep doing it manually?`,

  'Founder Elite': `You don't need another tool.\n\nYou need control.\n\nRight now your organization is operating with:\n\n  · Fragmented data\n  · Slow decision cycles\n  · Too many approval layers\n\nThat creates drag at every level.\n\nWhat we deploy is an internal intelligence layer.\n\nIt centralizes data, decision-making, and operational visibility — so instead of waiting on reports, you operate with real-time clarity.\n\nThis is the <strong>Founder Elite</strong> system.\n\nIt doesn't sit on top of your business. It becomes the command layer of it.\n\nIf that's the direction you're moving, we can map deployment next.`,

  'Vanguard Fleet+': `You're in the scale zone — and you're feeling it.\n\nFulfillment is stretching. Ops is messy. Growth is stalling because the infrastructure can't hold the weight.\n\nWhat you need is the <strong>Vanguard Fleet</strong> — the agency-grade variant, scaled to match your operational complexity.\n\nWe wire in lead gen, qualification, fulfillment QA, and retention — so the whole machine runs without you in the middle of it.\n\nDeployment is 3–7 days. ROI is measured in 30.\n\nReady to stop being the bottleneck?`
};

function selectOption(step, value) {
  answers[step] = value;
  const opts = document.querySelectorAll(`#step-${step} .quiz-option`);
  opts.forEach(o => o.classList.remove('selected'));
  event.target.classList.add('selected');
  setTimeout(() => nextStep(step), 350);
}

function nextStep(step) {
  if (step < 2) {
    document.getElementById(`step-${step}`).classList.remove('active');
    document.getElementById(`step-${step+1}`).classList.add('active');
    currentStep = step + 1;
    document.getElementById(`dot-${step+1}`).classList.add('done');
  } else {
    showPitch();
  }
}

function assignTier() {
  const rev = answers[0]; const bot = answers[1];
  if (rev === '250k+' || bot === 'Decision speed') return 'Founder Elite';
  if (rev === '50k-250k') return 'Vanguard Fleet+';
  return 'Vanguard Fleet';
}

function showPitch() {
  const tier = assignTier();
  window._assignedTier = tier;
  const badge = document.getElementById('pitch-badge');
  const body = document.getElementById('pitch-body');
  const out = document.getElementById('pitch-output');

  badge.textContent = tier;
  badge.style.cssText = tier === 'Founder Elite'
    ? 'background:rgba(124,58,237,.15);color:#a78bfa;border:1px solid rgba(124,58,237,.3);padding:.4rem 1rem;border-radius:20px;font-size:.7rem;letter-spacing:.15em;text-transform:uppercase'
    : 'background:rgba(0,212,255,.1);color:#00d4ff;border:1px solid rgba(0,212,255,.25);padding:.4rem 1rem;border-radius:20px;font-size:.7rem;letter-spacing:.15em;text-transform:uppercase';

  body.innerHTML = (PITCHES[tier] || PITCHES['Vanguard Fleet']).replace(/\n/g,'<br>');
  out.style.display = 'block';
  out.scrollIntoView({behavior:'smooth',block:'start'});

  // Pre-fill intake tier
  document.getElementById('intake-tier').value = tier === 'Vanguard Fleet+' ? 'Vanguard Fleet' : tier;
}

function retakeQuiz() {
  for (let i=0;i<3;i++){
    document.getElementById(`step-${i}`).classList.remove('active');
    document.getElementById(`dot-${i}`).classList.remove('done');
    document.querySelectorAll(`#step-${i} .quiz-option`).forEach(o=>o.classList.remove('selected'));
  }
  document.getElementById('step-0').classList.add('active');
  document.getElementById('dot-0').classList.add('done');
  document.getElementById('pitch-output').style.display='none';
  document.getElementById('quiz').querySelector('.quiz-wrap').style.display = 'block';
  currentStep=0;
  Object.keys(answers).forEach(k=>delete answers[k]);
}

function scrollToIntake(tier) {
  if(tier) document.getElementById('intake-tier').value = (tier==='Vanguard Fleet+') ? 'Vanguard Fleet' : tier;
  document.getElementById('deploy').scrollIntoView({behavior:'smooth'});
}

function submitIntake(e) {
  e.preventDefault();
  const loading = document.getElementById('deploy-loading');
  const status = document.getElementById('loading-status');
  const fill = document.getElementById('loading-fill');
  
  loading.classList.add('active');
  
  const steps = [
    { text: "AUTHENTICATING COMMANDER...", p: 25 },
    { text: "ESTABLISHING SECURE UPLINK...", p: 50 },
    { text: "UPLOADING SELECTION PROTOCOLS...", p: 75 },
    { text: "FINALIZING DEPLOYMENT MANIFEST...", p: 100 }
  ];
  
  let i = 0;
  const interval = setInterval(() => {
    if (i < steps.length) {
      status.innerText = steps[i].text;
      fill.style.width = steps[i].p + "%";
      i++;
    } else {
      clearInterval(interval);
      setTimeout(() => {
        loading.classList.remove('active');
        document.getElementById('intake-form').style.display = 'none';
        document.getElementById('success-msg').style.display = 'block';
        document.getElementById('deploy').scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 800);
    }
  }, 1000);
}

window.addEventListener('scroll', () => {
  const s = window.scrollY;
  const g1 = document.getElementById('ghost-1');
  const g2 = document.getElementById('ghost-2');
  const g3 = document.getElementById('ghost-3');
  const g4 = document.getElementById('ghost-4');
  const g5 = document.getElementById('ghost-5');
  const g6 = document.getElementById('ghost-6');
  const g7 = document.getElementById('ghost-7');
  
  if(g1) g1.style.transform = `translateY(${s * 0.1}px) rotate(-10deg)`;
  if(g2) g2.style.transform = `translateY(${s * -0.05}px) rotate(15deg)`;
  if(g3) g3.style.transform = `translateY(${s * 0.15}px) rotate(-5deg)`;
  if(g4) g4.style.transform = `translateY(${s * -0.1}px) rotate(12deg)`;
  if(g5) g5.style.transform = `translateY(${s * 0.08}px) rotate(-15deg)`;
  if(g6) g6.style.transform = `translateY(${s * -0.12}px) rotate(8deg)`;
  if(g7) g7.style.transform = `translateY(${s * 0.1}px) rotate(-12deg)`;
});
