const fs = require('fs');
const strip = require('strip-comments');

const filesToStrip = [
  './chartjs.js',
  './dist/UCP3.7290fbd3.js'
];

filesToStrip.forEach(file => {
  if (fs.existsSync(file)) {
    const code = fs.readFileSync(file, 'utf8');
    const stripped = strip(code);
    fs.writeFileSync(file, stripped);
    console.log(`Stripped comments from ${file}`);
  }
});
