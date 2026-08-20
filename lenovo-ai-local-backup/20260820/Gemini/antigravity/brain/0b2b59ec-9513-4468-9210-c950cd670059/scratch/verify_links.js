const fs = require('fs');
const path = require('path');

const dir = 'C:/Users/justi/Documents/antigravity/excited-carson/wakecodex_repo/forgefront-systems';
const files = fs.readdirSync(dir).filter(f => f.endsWith('.html'));

console.log('--- AUDITING ALL LINKS AND BUTTONS ---');

const linkRegex = /href=["']([^"']+)["']/g;
const allIssues = [];

files.forEach(file => {
  const filePath = path.join(dir, file);
  const content = fs.readFileSync(filePath, 'utf8');
  let match;
  
  while ((match = linkRegex.exec(content)) !== null) {
    const link = match[1];
    if (link.startsWith('#') || link.startsWith('http://') || link.startsWith('https://') || link.startsWith('mailto:') || link.startsWith('tel:')) {
      continue;
    }
    
    // local file or anchor
    const [filePart, anchorPart] = link.split('#');
    if (filePart) {
      const targetPath = path.resolve(dir, filePart);
      if (!fs.existsSync(targetPath)) {
        allIssues.push({ from: file, link, reason: 'Target file does not exist: ' + filePart });
      }
    }
  }
});

console.log('Link check results:', allIssues.length === 0 ? 'ALL LOCAL LINKS VALID!' : allIssues);
