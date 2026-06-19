const fs = require('fs');

const indexContent = fs.readFileSync('index.html', 'utf8');
const headerMatch = indexContent.match(/<header[^>]*>[\s\S]*?<!-- END: MainHeader -->/);
if (!headerMatch) {
  process.exit(1);
}
const perfectHeader = headerMatch[0];

const files = [
  'about.html', 'privacy-policy.html', 'case-study-jll.html', 'case-study-citiart.html'
];

files.forEach(file => {
  if (fs.existsSync(file)) {
    let content = fs.readFileSync(file, 'utf8');
    
    // We want to replace everything from <header class=... or <!-- BEGIN: ... --> to right before <main or <section etc
    let newContent = content.replace(/(?:<!-- BEGIN: [A-Za-z]+Header -->\s*)?<header[^>]*>[\s\S]*?(?:<\/header>\s*(?:<!-- END: [A-Za-z]+Header -->\s*)?|<div id="mobile-menu"[^>]*>[\s\S]*?<\/div>\s*<\/div>\s*<\/div>\s*|<\/div>\s*(?=<!-- END: MainHeader -->))?(?=(?:<main|<section|<!-- Case Studies |<!-- Privacy|<!-- \w+ Section|<div class="pt-32))/i, perfectHeader + '\n');
    
    // simple fallback if the above fails
    if (newContent === content) {
      newContent = content.replace(/<header[^>]*>[\s\S]*?<\/nav>\s*<\/div>\s*<\/div>\s*<\/div>\s*<\/header>|<!-- BEGIN: Header -->[\s\S]*?<!-- END: Header -->/i, perfectHeader);
    }
    
    if (newContent !== content) {
      fs.writeFileSync(file, newContent);
      console.log('Fixed', file);
    } else {
      console.log('STILL NO MATCH for', file);
    }
  }
});
