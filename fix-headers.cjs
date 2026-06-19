const fs = require('fs');
const files = ['index.html', 'about.html', 'work.html', 'contact.html', 'case-study-jll.html', 'case-study-citiart.html'];

files.forEach(file => {
  if (fs.existsSync(file)) {
    let content = fs.readFileSync(file, 'utf8');
    if (content.includes('<!-- Mobile Menu Drawer (Overlay) -->')) {
      content = content.replace('<!-- Mobile Menu Drawer (Overlay) -->', '  </div>\n</header>\n\n<!-- Mobile Menu Drawer (Overlay) -->');
    } else if (content.includes('<!-- Mobile Menu (Drawer) -->')) {
      content = content.replace('<!-- Mobile Menu (Drawer) -->', '  </div>\n</header>\n\n<!-- Mobile Menu (Drawer) -->');
    }
    fs.writeFileSync(file, content);
    console.log(`Fixed ${file}`);
  }
});
