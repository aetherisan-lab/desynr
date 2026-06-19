const fs = require('fs');
const files = [
  'index.html', 'about.html', 'work.html', 'contact.html', 'privacy-policy.html',
  'brand-strategy.html', 'digital-strategy.html', 'social-media.html',
  'content-creation-films.html', 'digital-media.html', 'tech-platforms.html',
  'case-study-jll.html', 'case-study-citiart.html'
];
files.forEach(file => {
  if (fs.existsSync(file)) {
    let content = fs.readFileSync(file, 'utf8');
    content = content.replace(/\\n  <\/div>\\n<\/header>/g, '\n  </div>\n</header>');
    fs.writeFileSync(file, content);
  }
});
