// Builds characters.js from "Character Studio.html" + draw.js.  Run:  node build_characters.js
const fs = require('fs');
const path = require('path');
const dir = __dirname;
const html = fs.readFileSync(path.join(dir, 'Character Studio.html'), 'utf8');
const start = html.indexOf('const C={red:');
const end = html.indexOf('function build2(){');
if (start < 0 || end < 0) { console.error('Could not find the studio script markers in Character Studio.html'); process.exit(1); }
let code = html.substring(start, end).replace(
  "const svg=document.getElementById('stage');",
  "const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');");
const wrap = fs.readFileSync(path.join(dir, 'draw.js'), 'utf8');
fs.writeFileSync(path.join(dir, 'characters.js'), '(function(){\n' + code + '\n' + wrap + '\n})();');
console.log('characters.js rebuilt from Character Studio.html + draw.js');
