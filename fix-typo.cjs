const fs = require('fs');
const files = fs.readdirSync('.').filter(f => f.endsWith('.html'));

files.forEach(file => {
    let content = fs.readFileSync(file, 'utf8');
    let replaced = content.replace(/terms-of-service\.html"class=/g, 'terms-of-service.html" class=');
    if (content !== replaced) {
        fs.writeFileSync(file, replaced);
        console.log("Fixed", file);
    }
});
