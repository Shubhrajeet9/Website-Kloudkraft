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
    } else if (file.endsWith('.jsx')) {
      results.push(file);
    }
  });
  return results;
}

const files = walk('c:/Users/shubh/OneDrive/Desktop/Developement/Kloud-web1/src');
files.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');
  let original = content;

  // Replace text colors
  content = content.replace(/text-white/g, 'text-foreground');
  content = content.replace(/text-slate-400/g, 'text-muted-foreground');
  content = content.replace(/text-slate-300/g, 'text-slate-600');
  content = content.replace(/text-slate-500/g, 'text-muted-foreground');
  
  // Replace backgrounds
  content = content.replace(/bg-dark-\d+\/?\d*/g, 'bg-background');
  
  // Replace borders
  content = content.replace(/border-white\/\[[\d\.]+\]/g, 'border-indigo-100');
  content = content.replace(/border-white\/\d+/g, 'border-indigo-100');
  
  // Replace translucent white backgrounds with subtle indigo/slate
  content = content.replace(/bg-white\/\[[\d\.]+\]/g, 'bg-indigo-50/50');
  content = content.replace(/bg-white\/\d+/g, 'bg-indigo-50/50');

  if (content !== original) {
    fs.writeFileSync(file, content, 'utf8');
    console.log('Updated', file);
  }
});
