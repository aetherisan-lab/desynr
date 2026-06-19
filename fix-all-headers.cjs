const fs = require('fs');

const indexContent = fs.readFileSync('index.html', 'utf8');
const headerMatch = indexContent.match(/<header[^>]*>[\s\S]*?<!-- END: MainHeader -->/);
if (!headerMatch) {
  console.error("Could not find clean header in index.html");
  process.exit(1);
}
const perfectHeader = headerMatch[0];

const files = [
  'about.html', 'work.html', 'contact.html', 'privacy-policy.html',
  'brand-strategy.html', 'digital-strategy.html', 'social-media.html',
  'content-creation-films.html', 'digital-media.html', 'tech-platforms.html',
  'case-study-jll.html', 'case-study-citiart.html'
];

files.forEach(file => {
  if (fs.existsSync(file)) {
    let content = fs.readFileSync(file, 'utf8');
    
    // We want to replace everything from <header class=... to the end of the mobile menu block.
    // In some files, the mobile menu is inside the header, in some it's after.
    let newContent = content.replace(/<header[^>]*>[\s\S]*?<\/div>\s*(?=(?:<main|<section|<!-- Case Studies Hero -->|<!-- Content -->|<!-- Intro -->|<!-- Intro Section -->))/i, perfectHeader + '\n');
    
    if (newContent !== content) {
      fs.writeFileSync(file, newContent);
      console.log('Fixed', file);
    } else {
      console.log('No match found or unchanged in', file);
    }
  }
});
