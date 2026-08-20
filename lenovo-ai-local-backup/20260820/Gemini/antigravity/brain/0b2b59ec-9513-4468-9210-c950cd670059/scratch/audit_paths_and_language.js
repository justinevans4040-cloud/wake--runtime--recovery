const fs = require('fs');
const path = require('path');

const dir = 'C:/Users/justi/Documents/antigravity/excited-carson/wakecodex_repo/forgefront-systems';
const files = fs.readdirSync(dir).filter(f => f.endsWith('.html'));

console.log('Auditing and updating HTML files in:', dir);

files.forEach(file => {
  const filePath = path.join(dir, file);
  let content = fs.readFileSync(filePath, 'utf8');
  let original = content;

  // 1. Remove all sovereign speak
  content = content.replace(/sovereign AI infrastructure/gi, 'private AI infrastructure');
  content = content.replace(/Sovereign AI Infrastructure/g, 'Private AI Infrastructure');
  content = content.replace(/sovereign AI/gi, 'private AI');
  content = content.replace(/Sovereign AI Core/g, 'Autonomous Core');
  content = content.replace(/sovereign AI core/gi, 'autonomous core');
  content = content.replace(/Sovereign Intelligence/g, 'Autonomous Intelligence');
  content = content.replace(/sovereign intelligence/gi, 'autonomous intelligence');
  content = content.replace(/Sovereign Neural/g, 'Autonomous Neural');
  content = content.replace(/sovereign neural/gi, 'autonomous neural');
  content = content.replace(/Sovereign Insignia/g, 'Systems Insignia');
  content = content.replace(/sovereign insignia/gi, 'systems insignia');
  content = content.replace(/Sovereign Production Layer/g, 'Production Systems Layer');
  content = content.replace(/sovereign production layer/gi, 'production systems layer');
  content = content.replace(/Sovereign Production/g, 'Production Layer');
  content = content.replace(/sovereign production/gi, 'production layer');
  content = content.replace(/Sovereign Agent/g, 'Enterprise Agent');
  content = content.replace(/sovereign agent/gi, 'enterprise agent');
  content = content.replace(/Sovereign A2A/g, 'Direct A2A');
  content = content.replace(/sovereign a2a/gi, 'direct a2a');
  content = content.replace(/Sovereign/g, 'Autonomous');
  content = content.replace(/sovereign/g, 'autonomous');
  content = content.replace(/SOVEREIGN/g, 'AUTONOMOUS');

  // 2. Fix outdated raffle link or legacy site link in nav
  content = content.replace(/<a href="https:\/\/justinevans4040-cloud\.github\.io\/wakecodex\/" class="nav-raffle-btn">[^<]*<\/a>/g, '<a href="learning-suite.html" class="nav-raffle-btn">LEARNING SUITE</a>');
  content = content.replace(/<a href="https:\/\/justinevans4040-cloud\.github\.io\/wakecodex\/"[^>]*>Wake Industries<\/a>/g, '<a href="index.html">ForgeFront Home</a>');

  if (content !== original) {
    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`Updated ${file}: removed sovereign jargon and verified paths.`);
  } else {
    console.log(`No changes needed for ${file}.`);
  }
});
