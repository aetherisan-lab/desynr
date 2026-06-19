const fs = require('fs');

const files = [
  'index.html', 'about.html', 'work.html', 'contact.html',
  'brand-strategy.html', 'digital-strategy.html', 'social-media.html',
  'content-creation-films.html', 'digital-media.html', 'tech-platforms.html',
  'case-study-jll.html', 'case-study-citiart.html'
];

const newHeaderInner = `<div class="flex justify-between items-center py-5">
      <div class="flex items-center space-x-8 lg:space-x-12">
        <a href="index.html" class="flex items-center">
          <img src="https://i.postimg.cc/gcN274v3/desynr-logo-variation-bg-removed.png" alt="Desynr Logo" class="h-10 w-auto">
        </a>
        <nav class="hidden md:flex space-x-8 items-center">
          <div class="group py-5">
            <button id="services-trigger" class="flex items-center text-[15px] font-medium text-slate-800 hover:text-[#DE5E44] transition">
              Services
              <svg class="ml-1 w-4 h-4 transition-transform group-hover:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M19 9l-7 7-7-7" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"></path></svg>
            </button>
            <div id="services-menu" class="absolute top-[calc(100%+0px)] left-4 sm:left-6 lg:left-8 right-4 sm:right-6 lg:right-8 bg-white rounded-3xl shadow-2xl border border-slate-100 overflow-hidden opacity-0 invisible -translate-y-4 transition-all duration-300 z-50">
              <div class="px-8 py-10 lg:p-12">
                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-10">
                  <a href="brand-strategy.html" class="group/item block p-6 rounded-3xl hover:bg-[#DE5E44]/5 transition-all duration-300 h-full">
                    <h4 class="text-lg font-bold text-slate-900 mb-1 group-hover/item:text-[#DE5E44] transition">Brand Strategy</h4>
                    <p class="text-sm text-slate-500 leading-relaxed">Brands that stand out in crowded markets and stay relevant over time.</p>
                  </a>
                  <a href="digital-strategy.html" class="group/item block p-6 rounded-3xl hover:bg-[#DE5E44]/5 transition-all duration-300 h-full">
                    <h4 class="text-lg font-bold text-slate-900 mb-1 group-hover/item:text-[#DE5E44] transition">Digital Strategy</h4>
                    <p class="text-sm text-slate-500 leading-relaxed">Clear roadmaps for growth. Performance today, brand strength tomorrow.</p>
                  </a>
                  <a href="social-media.html" class="group/item block p-6 rounded-3xl hover:bg-[#DE5E44]/5 transition-all duration-300 h-full">
                    <h4 class="text-lg font-bold text-slate-900 mb-1 group-hover/item:text-[#DE5E44] transition">Social Media</h4>
                    <p class="text-sm text-slate-500 leading-relaxed">Engage. Influence. Convert. Repeat.</p>
                  </a>
                  <a href="content-creation-films.html" class="group/item block p-6 rounded-3xl hover:bg-[#DE5E44]/5 transition-all duration-300 h-full">
                    <h4 class="text-lg font-bold text-slate-900 mb-1 group-hover/item:text-[#DE5E44] transition">Content Creation & Film</h4>
                    <p class="text-sm text-slate-500 leading-relaxed">Stories that capture attention and convert it into action.</p>
                  </a>
                  <a href="digital-media.html" class="group/item block p-6 rounded-3xl hover:bg-[#DE5E44]/5 transition-all duration-300 h-full">
                    <h4 class="text-lg font-bold text-slate-900 mb-1 group-hover/item:text-[#DE5E44] transition">Digital Media</h4>
                    <p class="text-sm text-slate-500 leading-relaxed">Every budget optimised for reach, impact, and returns.</p>
                  </a>
                  <a href="tech-platforms.html" class="group/item block p-6 rounded-3xl hover:bg-[#DE5E44]/5 transition-all duration-300 h-full">
                    <h4 class="text-lg font-bold text-slate-900 mb-1 group-hover/item:text-[#DE5E44] transition">Tech Platforms</h4>
                    <p class="text-sm text-slate-500 leading-relaxed">Websites, mobile apps, marketing automation, AI-led solutions, and web services.</p>
                  </a>
                </div>
              </div>
            </div>
          </div>
          <a class="text-[15px] font-medium text-slate-800 hover:text-[#DE5E44] transition flex items-center group" href="about.html">
            About
            <svg class="ml-1 w-4 h-4 transition-transform group-hover:rotate-180 text-slate-400 group-hover:text-[#DE5E44]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M19 9l-7 7-7-7" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"></path></svg>
          </a>
          <a class="text-[15px] font-medium text-slate-800 hover:text-[#DE5E44] transition" href="work.html">Our Work</a>
        </nav>
      </div>
      <div class="flex items-center space-x-6">
        <a href="contact.html" class="hidden sm:flex items-center group bg-[#DE5E44] text-white pl-6 pr-2 py-2 rounded-full text-[15px] font-medium hover:bg-[#c9533a] hover:shadow-lg hover:-translate-y-0.5 active:scale-95 transition-all duration-300">
          <span>Contact us</span>
          <span class="ml-3 bg-white text-[#DE5E44] rounded-full w-8 h-8 flex items-center justify-center transition-transform duration-300 group-hover:rotate-45 shadow-sm">
             <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M7 17L17 7M17 7H7M17 7V17" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </span>
        </a>
        <button id="mobile-menu-toggle" class="md:hidden p-2 text-slate-600 hover:text-[#DE5E44] transition">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h16" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"></path></svg>
        </button>
      </div>
    </div>`;

files.forEach(file => {
  if (fs.existsSync(file)) {
    let content = fs.readFileSync(file, 'utf8');
    
    // We want to replace the contents inside the first `<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">` that is directly inside `<header ...>`
    // The previous structure was <div class="flex justify-between items-center py-5"> ... up to either </div>\n</header> or just before <!-- Mobile Menu Drawer (Overlay) -->
    
    // Let's use a regex to match from `<div class="flex justify-between items-center py-5">` up until the Mobile Menu Drawer (Overlay) comment or `<!-- Mobile Menu Toggle -->`'s parent div.
    
    const regex1 = /<div class="flex justify-between items-center py-5">[\s\S]*?(?=<!-- Mobile Menu Drawer \(Overlay\) -->|<!-- Mobile Menu \(Drawer\) -->)/;
    
    if (regex1.test(content)) {
        content = content.replace(regex1, newHeaderInner + '\n\n');
        fs.writeFileSync(file, content);
        console.log(`Updated ${file}`);
    } else {
        console.log(`Could not match header in ${file}`);
    }
  }
});
