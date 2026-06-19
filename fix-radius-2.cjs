const fs = require('fs');
const files = fs.readdirSync('.').filter(f => f.endsWith('.html'));

files.forEach(file => {
    let content = fs.readFileSync(file, 'utf8');
    
    // We replace the drop-down menu radius from rounded-xl to rounded-3xl or rounded-lg
    // The user wants "more rectangular", so maybe rounded-xl was not rectangular enough
    // I will change rounded-xl to rounded-md
    let replaced = content.replace(/<div id="services-menu"([^>]*?)rounded-xl([^>]*?)>/g, '<div id="services-menu"$1rounded-md$2>');
    
    // And also for the internal items
    replaced = replaced.replace(/class="group\/item block p-6 rounded-xl/g, 'class="group/item block p-6 rounded-md');
    
    if (content !== replaced) {
        fs.writeFileSync(file, replaced);
        console.log("Fixed menu radius in", file);
    }
});
