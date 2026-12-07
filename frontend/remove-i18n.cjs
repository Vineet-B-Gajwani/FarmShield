const fs = require('fs');
const path = require('path');
function walk(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  list.forEach(file => {
    file = path.join(dir, file);
    const stat = fs.statSync(file);
    if (stat && stat.isDirectory()) { 
      results = results.concat(walk(file));
    } else if (file.endsWith('.jsx') || file.endsWith('.js')) {
      results.push(file);
    }
  });
  return results;
}
const files = walk('src');
files.forEach(f => {
  let content = fs.readFileSync(f, 'utf8');
  if (content.includes('useTranslation')) {
    content = content.replace(/import\s+\{\s*useTranslation\s*\}\s+from\s+['"]react-i18next['"];?\n?/g, '');
    content = content.replace(/const\s+\{\s*t\s*\}\s*=\s*useTranslation\(\);\n?/g, '');
    content = content.replace(/\{t\(['"](.*?)['"]\)\}/g, (match, p1) => {
      return p1.split('_').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
    });
    fs.writeFileSync(f, content);
  }
});
console.log('Removed i18n from all files');
