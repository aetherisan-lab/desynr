const fs = require('fs');
const files = fs.readdirSync('.').filter(f => f.endsWith('.html'));

files.forEach(file => {
    let content = fs.readFileSync(file, 'utf8');
    let replaced = content.replace(/<div id="services-menu"([^>]*?)rounded-3xl([^>]*?)>/g, '<div id="services-menu"$1rounded-xl$2>');
    
    // Also the items inside have rounded-3xl or rounded-2xl?
    replaced = replaced.replace(/class="group\/item block p-6 rounded-3xl/g, 'class="group/item block p-6 rounded-xl');
    
    if (content !== replaced) {
        fs.writeFileSync(file, replaced);
        console.log("Fixed", file);
    }
});
