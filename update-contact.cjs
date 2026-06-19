const fs = require('fs');
let content = fs.readFileSync('contact.html', 'utf8');

// Replace Hero Section
const heroRegex = /<section class="py-12 sm:py-20 bg-slate-50 overflow-hidden relative">[\s\S]*?<\/section>/;
const newHero = `<!-- Hero Section -->
  <section class="pt-32 sm:pt-48 pb-12 sm:pb-20 bg-[#FAFAFA]">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-8">
      <h1 class="text-6xl sm:text-[7rem] md:text-[9.5rem] font-medium tracking-tight text-slate-900 leading-none flex items-baseline justify-center animate-fade-in">
        Contact Us<span class="bg-[#FC7B5E] inline-block w-[14px] h-[14px] sm:w-[22px] sm:h-[22px] md:w-[26px] md:h-[26px] rounded-[1px] md:rounded-sm relative ml-1 sm:ml-2 md:ml-3"></span>
      </h1>
    </div>
  </section>`;
content = content.replace(heroRegex, newHero);

// Replace Content Section background
content = content.replace('<section class="py-12 sm:py-20 bg-white">', '<section class="py-12 sm:py-20 bg-[#FAFAFA]">');

// Remove border from the right column Contact Form
content = content.replace('lg:col-span-7 bg-white rounded-[2rem] sm:rounded-[3.5rem] p-6 sm:p-10 md:p-14 shadow-2xl border border-slate-50 animate-fade-in delay-200', 'lg:col-span-7 bg-white/50 backdrop-blur-sm sm:rounded-[2rem] p-6 sm:p-10 md:p-14 border border-slate-200 animate-fade-in delay-200 shadow-sm');

// Remove "explore opportunities" pill, text was removed above anyway.

fs.writeFileSync('contact.html', content);
console.log('contact.html updated');
