const fs = require('fs');

const files = [
  'index.html', 'about.html', 'work.html', 'contact.html', 'privacy-policy.html', 'terms-of-service.html',
  'brand-strategy.html', 'digital-strategy.html', 'social-media.html',
  'content-creation-films.html', 'digital-media.html', 'tech-platforms.html',
  'case-study-jll.html', 'case-study-citiart.html'
];

files.forEach(file => {
  if (fs.existsSync(file)) {
    let content = fs.readFileSync(file, 'utf8');

    // Restore z-indexes and widths
    content = content.replace(/sticky top-0 z-50/g, 'sticky top-0 z-[300]');
    
    // We replace the services menu classes back to full width rectangular
    content = content.replace(/<div id="services-menu"[^>]*>/, '<div id="services-menu" class="absolute top-[calc(100%+0px)] left-4 sm:left-6 lg:left-8 right-4 sm:right-6 lg:right-8 bg-white rounded-3xl shadow-2xl border border-slate-100 overflow-hidden opacity-0 invisible -translate-y-4 transition-all duration-300 z-[300]">');

    fs.writeFileSync(file, content);
  }
});
