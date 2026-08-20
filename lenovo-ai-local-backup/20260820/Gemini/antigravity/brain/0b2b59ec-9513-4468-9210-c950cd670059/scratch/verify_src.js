const fs = require('fs');
const path = require('path');

const dir = 'C:/Users/justi/Documents/antigravity/excited-carson/wakecodex_repo/forgefront-systems';
const files = fs.readdirSync(dir).filter(f => f.endsWith('.html'));

console.log('--- AUDITING ALL SRC ATTRIBUTES ---');

const srcRegex = /src=["']([^"']+)["']/g;
const srcIssues = [];

files.forEach(file => {
  const filePath = path.join(dir, file);
  const content = fs.readFileSync(filePath, 'utf8');
  let match;
  
  while ((match = srcRegex.exec(content)) !== null) {
    const src = match[1];
    if (src.startsWith('http://') || src.startsWith('https://') || src.startsWith('data:')) {
      continue;
    }
    
    const targetPath = path.resolve(dir, src);
    if (!fs.existsSync(targetPath)) {
      srcIssues.push({ from: file, src, reason: 'Target asset does not exist: ' + targetPath });
    }
  }
});

console.log('Src check results:', srcIssues.length === 0 ? 'ALL SRC ASSETS VALID!' : srcIssues);
