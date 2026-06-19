const fs = require('fs');
let content = fs.readFileSync('privacy-policy.html', 'utf8');
content = content.replace(/Effective Date: \[Insert Date\]/, 'Effective Date: 24 October 2025');
fs.writeFileSync('privacy-policy.html', content);
