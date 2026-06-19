const fs = require('fs');

const cleanHeader = `<!-- BEGIN: MainHeader -->
<header class="bg-white/90 backdrop-blur-md border-b border-slate-100 sticky top-0 z-[200]" data-purpose="site-header">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
    <div class="grid grid-cols-[1fr_auto_1fr] items-center py-5">
      <!-- Logo (Left) -->
      <div class="flex items-center justify-start">
        <a href="index.html" class="flex items-center">
          <img src="https://i.postimg.cc/gcN274v3/desynr-logo-variation-bg-removed.png" alt="Desynr Logo" class="h-10 w-auto">
        </a>
      </div>
      
      <!-- Nav (Center) -->
      <nav class="hidden md:flex justify-center items-center space-x-8 lg:space-x-12">
        <div class="group py-5 static">
          <button id="services-trigger" class="flex items-center text-[15px] font-medium text-slate-800 hover:text-[#DE5E44] transition">
            Services
            <svg class="ml-1 w-4 h-4 transition-transform group-hover:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M19 9l-7 7-7-7" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"></path></svg>
          </button>
          <div id="services-menu" class="absolute top-[calc(100%+0px)] left-1/2 -translate-x-1/2 w-[90vw] max-w-5xl bg-white rounded-3xl shadow-2xl border border-slate-100 overflow-hidden opacity-0 invisible -translate-y-4 transition-all duration-300 z-50">
            <div class="px-8 py-10 lg:p-12">
              <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-10">
                <a href="brand-strategy.html" class="group/item block p-6 rounded-3xl hover:bg-[#DE5E44]/5 transition-all duration-300 h-full text-left">
                  <h4 class="text-lg font-bold text-slate-900 mb-1 group-hover/item:text-[#DE5E44] transition">Brand Strategy</h4>
                  <p class="text-sm text-slate-500 leading-relaxed">Brands that stand out in crowded markets and stay relevant over time.</p>
                </a>
                <a href="digital-strategy.html" class="group/item block p-6 rounded-3xl hover:bg-[#DE5E44]/5 transition-all duration-300 h-full text-left">
                  <h4 class="text-lg font-bold text-slate-900 mb-1 group-hover/item:text-[#DE5E44] transition">Digital Strategy</h4>
                  <p class="text-sm text-slate-500 leading-relaxed">Clear roadmaps for growth. Performance today, brand strength tomorrow.</p>
                </a>
                <a href="social-media.html" class="group/item block p-6 rounded-3xl hover:bg-[#DE5E44]/5 transition-all duration-300 h-full text-left">
                  <h4 class="text-lg font-bold text-slate-900 mb-1 group-hover/item:text-[#DE5E44] transition">Social Media</h4>
                  <p class="text-sm text-slate-500 leading-relaxed">Engage. Influence. Convert. Repeat.</p>
                </a>
                <a href="content-creation-films.html" class="group/item block p-6 rounded-3xl hover:bg-[#DE5E44]/5 transition-all duration-300 h-full text-left">
                  <h4 class="text-lg font-bold text-slate-900 mb-1 group-hover/item:text-[#DE5E44] transition">Content Creation & Film</h4>
                  <p class="text-sm text-slate-500 leading-relaxed">Stories that capture attention and convert it into action.</p>
                </a>
                <a href="digital-media.html" class="group/item block p-6 rounded-3xl hover:bg-[#DE5E44]/5 transition-all duration-300 h-full text-left">
                  <h4 class="text-lg font-bold text-slate-900 mb-1 group-hover/item:text-[#DE5E44] transition">Digital Media</h4>
                  <p class="text-sm text-slate-500 leading-relaxed">Every budget optimised for reach, impact, and returns.</p>
                </a>
                <a href="tech-platforms.html" class="group/item block p-6 rounded-3xl hover:bg-[#DE5E44]/5 transition-all duration-300 h-full text-left">
                  <h4 class="text-lg font-bold text-slate-900 mb-1 group-hover/item:text-[#DE5E44] transition">Tech Platforms</h4>
                  <p class="text-sm text-slate-500 leading-relaxed">Websites, mobile apps, marketing automation, AI-led solutions, and web services.</p>
                </a>
              </div>
            </div>
          </div>
        </div>
        <a class="text-[15px] font-medium text-slate-800 hover:text-[#DE5E44] transition py-5" href="about.html">About</a>
        <a class="text-[15px] font-medium text-slate-800 hover:text-[#DE5E44] transition py-5" href="work.html">Our Work</a>
      </nav>
      
      <!-- Contact (Right) -->
      <div class="flex items-center justify-end space-x-6">
        <a href="contact.html" class="hidden sm:flex items-center group bg-[#DE5E44] text-white pl-6 pr-2 py-2 rounded-full text-[15px] font-medium hover:bg-[#c9533a] hover:shadow-lg transform transition-all duration-300 hover:scale-[1.03] active:scale-95">
          <span>Contact us</span>
          <span class="ml-3 bg-white text-[#DE5E44] rounded-full w-8 h-8 flex items-center justify-center transition-all duration-300 group-hover:rotate-45 group-hover:scale-110 shadow-sm">
             <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M7 17L17 7M17 7H7M17 7V17" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </span>
        </a>
        <button id="mobile-menu-toggle" class="md:hidden p-2 text-slate-600 hover:text-[#DE5E44] transition">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h16" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"></path></svg>
        </button>
      </div>
    </div>
  </div>
</header>
<!-- Mobile Menu Drawer (Overlay) -->
<div id="mobile-menu" class="fixed inset-0 bg-brand-dark z-[250] transform translate-x-full transition-transform duration-500 md:hidden flex flex-col">
  <div class="p-6 flex justify-between items-center bg-white border-b border-slate-100">
    <img src="https://i.postimg.cc/gcN274v3/desynr-logo-variation-bg-removed.png" alt="Desynr Logo" class="h-8 w-auto">
    <button id="mobile-menu-close" class="p-2 text-slate-900">
      <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M6 18L18 6M6 6l12 12" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5"></path></svg>
    </button>
  </div>
  <div class="flex-1 overflow-y-auto px-6 py-12 bg-brand-dark text-white">
    <nav class="space-y-10">
      <div class="group">
        <a href="index.html" class="text-4xl font-black text-white hover:text-brand-accent transition inline-block">Home</a>
      </div>
      <div class="space-y-6">
        <h4 class="text-[10px] font-bold text-slate-500 uppercase tracking-[0.3em] mb-4">Our Expertise</h4>
        <div class="grid grid-cols-1 gap-y-4">
          <a href="brand-strategy.html" class="text-xl font-bold text-white/80 hover:text-brand-accent transition">Brand Strategy</a>
          <a href="digital-strategy.html" class="text-xl font-bold text-white/80 hover:text-brand-accent transition">Digital Strategy</a>
          <a href="social-media.html" class="text-xl font-bold text-white/80 hover:text-brand-accent transition">Social Media</a>
          <a href="content-creation-films.html" class="text-xl font-bold text-white/80 hover:text-brand-accent transition">Content Creation</a>
          <a href="digital-media.html" class="text-xl font-bold text-white/80 hover:text-brand-accent transition">Digital Media</a>
          <a href="tech-platforms.html" class="text-xl font-bold text-white/80 hover:text-brand-accent transition">Tech Platforms</a>
        </div>
      </div>
      <div class="flex flex-col space-y-6 border-t border-white/10 pt-10">
        <a href="work.html" class="text-3xl font-bold text-white hover:text-brand-accent transition">Projects</a>
        <a href="about.html" class="text-3xl font-bold text-white hover:text-brand-accent transition">About Us</a>
        <a href="contact.html" class="text-3xl font-bold text-white hover:text-brand-accent transition">Contact Us</a>
      </div>
    </nav>
    <div class="mt-20 pt-10 border-t border-white/10">
      <p class="text-slate-500 text-sm mb-6">Ready to start something brilliant?</p>
      <a href="contact.html" class="block w-full bg-brand-accent text-white text-center py-5 rounded-2xl font-bold text-lg hover:bg-orange-600 transition shadow-xl shadow-brand-accent/20">Let's Talk</a>
    </div>
  </div>
</div>
<!-- END: MainHeader -->`;

const files = [
  'index.html', 'about.html', 'work.html', 'contact.html', 'privacy-policy.html',
  'brand-strategy.html', 'digital-strategy.html', 'social-media.html',
  'content-creation-films.html', 'digital-media.html', 'tech-platforms.html',
  'case-study-jll.html', 'case-study-citiart.html'
];

files.forEach(file => {
  if (fs.existsSync(file)) {
    let content = fs.readFileSync(file, 'utf8');
    const headBlockRegex = /<!-- BEGIN: MainHeader -->[\s\S]*?<!-- END: MainHeader -->/;
    if (headBlockRegex.test(content)) {
        content = content.replace(headBlockRegex, cleanHeader);
        fs.writeFileSync(file, content);
        console.log('Fixed', file);
    }
  }
});
