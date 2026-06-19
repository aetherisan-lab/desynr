const fs = require('fs');

let content = fs.readFileSync('work.html', 'utf8');

// Replace everything between <!-- Case Studies Hero --> and <!-- CTA --> 
const mainContentRegex = /<!-- Case Studies Hero -->[\s\S]*?(?=<!-- CTA -->)/;

const privacyContent = `<!-- Privacy Policy Section -->
<section class="pt-32 sm:pt-48 pb-12 sm:pb-20 bg-[#FAFAFA]">
  <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
    <h1 class="text-5xl sm:text-[6rem] font-medium tracking-tight text-slate-900 leading-none inline-flex items-baseline justify-center">
      Privacy Policy<span class="bg-[#FC7B5E] inline-block w-[12px] h-[12px] sm:w-[18px] sm:h-[18px] rounded-[1px] md:rounded-sm relative ml-2"></span>
    </h1>
  </div>
</section>

<section class="pb-24 sm:pb-32 bg-[#FAFAFA]">
  <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 text-slate-700 leading-relaxed text-base sm:text-lg">
      <p><strong>Effective Date: [Insert Date]</strong></p>
      <p>This Privacy Policy explains how Desynr (“we,” “our,” or “us”) collects, uses, stores, processes, and protects personal information when you interact with our website, communication channels, or services. By accessing or using our services, you consent to the terms outlined below.</p>
      
      <div>
        <h2 class="text-2xl sm:text-3xl font-medium text-slate-900 mb-6 mt-12">1. Information We Collect</h2>
        <p class="mb-4">We collect information in the following categories:</p>
        
        <h3 class="text-xl font-bold text-slate-900 mb-2">1.1 Personal Information</h3>
        <ul class="list-disc pl-5 space-y-1 mb-6">
          <li>Name</li>
          <li>Email address</li>
          <li>Phone number</li>
          <li>Business or brand details</li>
          <li>Social media usernames</li>
          <li>Billing information (excluding full card details)</li>
        </ul>

        <h3 class="text-xl font-bold text-slate-900 mb-2">1.2 Project & Creative Information</h3>
        <ul class="list-disc pl-5 space-y-1 mb-6">
          <li>Brand assets (logos, images, guidelines)</li>
          <li>Uploaded design files, reference materials, content, or instructions</li>
          <li>Scripts, creative direction, and communication shared for project execution</li>
        </ul>

        <h3 class="text-xl font-bold text-slate-900 mb-2">1.3 Technical & Usage Information</h3>
        <p class="mb-2">Collected automatically when using our website or digital platforms:</p>
        <ul class="list-disc pl-5 space-y-1 mb-6">
          <li>IP address</li>
          <li>Device and browser details</li>
          <li>Location (approximate)</li>
          <li>Cookies, analytics data, and browsing behavior</li>
        </ul>

        <h3 class="text-xl font-bold text-slate-900 mb-2">1.4 Communication Records</h3>
        <ul class="list-disc pl-5 space-y-1 mb-2">
          <li>Emails</li>
          <li>WhatsApp messages</li>
          <li>Instagram DMs</li>
          <li>Project notes and feedback</li>
        </ul>
        <p class="mb-6 indent-0">All communication forms part of project documentation.</p>

        <h3 class="text-xl font-bold text-slate-900 mb-2">1.5 AI-Related Inputs</h3>
        <p class="mb-6">If you provide prompts, text, images, or assets for AI-assisted work, those inputs are stored and processed solely for your project.</p>
      </div>

      <div>
        <h2 class="text-2xl sm:text-3xl font-medium text-slate-900 mb-6 mt-12">2. How We Use Your Information</h2>
        <p class="mb-4">Your information is used strictly for the following purposes:</p>
        <ul class="list-disc pl-5 space-y-1 mb-6">
          <li>Providing design, branding, marketing, and creative services</li>
          <li>Managing payments, invoicing, and service records</li>
          <li>Creating project deliverables (manually or using AI-based tools)</li>
          <li>Communicating project updates</li>
          <li>Quality assurance, workflow management, and internal training</li>
          <li>Improving service offerings and website experience</li>
          <li>Displaying completed work in our portfolio (unless you request otherwise)</li>
          <li>Legal, taxation, and compliance purposes</li>
        </ul>
        <p>We do not sell, rent, or trade your personal information.</p>
      </div>

      <div>
        <h2 class="text-2xl sm:text-3xl font-medium text-slate-900 mb-6 mt-12">3. Legal Basis for Processing (India)</h2>
        <p class="mb-4">We process data based on:</p>
        <ul class="list-disc pl-5 space-y-1">
          <li>Your explicit consent</li>
          <li>Performance of a service agreement</li>
          <li>Legitimate business interests</li>
          <li>Legal obligations under Indian law</li>
          <li>Compliance with information & cyber regulations</li>
        </ul>
      </div>

      <div>
        <h2 class="text-2xl sm:text-3xl font-medium text-slate-900 mb-6 mt-12">4. Sharing of Information</h2>
        <p class="mb-4">We share information only as necessary:</p>
        <h3 class="text-xl font-bold text-slate-900 mb-2">4.1 Subcontractors & Creative Partners</h3>
        <p class="mb-6">For project execution. All subcontractors are bound by confidentiality agreements.</p>
        
        <h3 class="text-xl font-bold text-slate-900 mb-2">4.2 Technology & Infrastructure Providers</h3>
        <p class="mb-2">Examples:</p>
        <ul class="list-disc pl-5 space-y-1 mb-2">
          <li>Google Workspace</li>
          <li>Adobe Creative Cloud</li>
          <li>Figma</li>
          <li>Notion</li>
          <li>Hosting providers</li>
          <li>Payment gateways</li>
        </ul>
        <p class="mb-6">These may involve cross-border data transfer, which we disclose transparently.</p>

        <h3 class="text-xl font-bold text-slate-900 mb-2">4.3 Legal & Government Authorities</h3>
        <p class="mb-4">Only when required by law, court orders, or regulatory compliance.</p>
        <p>We do not share your data for external marketing or unrelated third-party use.</p>
      </div>

      <div>
        <h2 class="text-2xl sm:text-3xl font-medium text-slate-900 mb-6 mt-12">5. Cross-Border Data Transfer</h2>
        <p class="mb-2">Many tools we use store data on servers located outside India (e.g., USA, EU). By using our services, you consent to this processing.</p>
        <p>We ensure all service providers follow reasonable global security standards.</p>
      </div>

      <div>
        <h2 class="text-2xl sm:text-3xl font-medium text-slate-900 mb-6 mt-12">6. Data Storage & Retention</h2>
        <p class="mb-4">We retain data as follows:</p>
        <ul class="list-disc pl-5 space-y-1 mb-6">
          <li>Project files: 30 days after final delivery</li>
          <li>Invoices & financial records: 8 years (mandatory under Indian law)</li>
          <li>Communications: Up to 2 years for documentation and dispute resolution</li>
          <li>Analytics & cookies: As per tool-specific retention cycles</li>
          <li>AI-related assets: Stored only for the duration of your project unless otherwise requested</li>
        </ul>
        <p>After retention periods expire, data is securely deleted.</p>
      </div>

      <div>
        <h2 class="text-2xl sm:text-3xl font-medium text-slate-900 mb-6 mt-12">7. Data Security Measures</h2>
        <p class="mb-4">We implement multiple safeguards, including:</p>
        <ul class="list-disc pl-5 space-y-1 mb-6">
          <li>Access-controlled systems</li>
          <li>Encrypted cloud storage</li>
          <li>Secure devices and authenticated accounts</li>
          <li>Limited internal access on a need-to-know basis</li>
          <li>Regular security reviews</li>
        </ul>
        <p>No system is fully immune to breaches, but we follow all reasonable security practices under the SPDI Rules.</p>
      </div>

      <div>
        <h2 class="text-2xl sm:text-3xl font-medium text-slate-900 mb-6 mt-12">8. Data Breach Procedure</h2>
        <p class="mb-4">If we identify a breach affecting your personal information:</p>
        <ol class="list-decimal pl-5 space-y-2">
          <li>We will assess the scope and impact immediately.</li>
          <li>You will be notified promptly if there is any risk to your data.</li>
          <li>We will take corrective measures, including securing systems, resetting credentials, and preventing recurrence.</li>
        </ol>
      </div>

      <div>
        <h2 class="text-2xl sm:text-3xl font-medium text-slate-900 mb-6 mt-12">9. Your Rights</h2>
        <p class="mb-4">You have the right to:</p>
        <ul class="list-disc pl-5 space-y-1 mb-6">
          <li>Access your personal data</li>
          <li>Request corrections</li>
          <li>Withdraw consent</li>
          <li>Request deletion (subject to legal restrictions)</li>
          <li>Request limitation of processing</li>
          <li>Request that we remove your work from our portfolio</li>
          <li>Request details of data storage locations</li>
        </ul>
        <p>To exercise these rights, email: desynrstudio@gmail.com</p>
      </div>

      <div>
        <h2 class="text-2xl sm:text-3xl font-medium text-slate-900 mb-6 mt-12">10. Cookies & Tracking Technologies</h2>
        <p class="mb-4">We use cookies and similar technologies for:</p>
        <ul class="list-disc pl-5 space-y-1 mb-6">
          <li>Website performance</li>
          <li>Analytics</li>
          <li>Personalization</li>
        </ul>
        <p>You may disable cookies via your browser settings. Certain site features may not function correctly if cookies are disabled.</p>
      </div>

      <div>
        <h2 class="text-2xl sm:text-3xl font-medium text-slate-900 mb-6 mt-12">11. Marketing Consent</h2>
        <p class="mb-4">We may send:</p>
        <ul class="list-disc pl-5 space-y-1 mb-6">
          <li>Service updates</li>
          <li>Announcements</li>
          <li>New offerings</li>
          <li>Educational or informational content</li>
        </ul>
        <p>You may opt out at any time by emailing us or using the unsubscribe option where available.</p>
      </div>

      <div>
        <h2 class="text-2xl sm:text-3xl font-medium text-slate-900 mb-6 mt-12">12. Handling of AI Tools</h2>
        <ul class="list-disc pl-5 space-y-1 mb-6">
          <li>AI may assist in ideation, drafts, or execution.</li>
          <li>All outputs are reviewed manually.</li>
          <li>No client data is intentionally used to train AI models.</li>
          <li>We do not upload sensitive material into third-party AI tools without consent.</li>
        </ul>
      </div>

      <div>
        <h2 class="text-2xl sm:text-3xl font-medium text-slate-900 mb-6 mt-12">13. Data After Project Termination</h2>
        <p class="mb-4">Upon cancellation or project completion:</p>
        <ul class="list-disc pl-5 space-y-1 mb-6">
          <li>Paid deliverables remain with the client.</li>
          <li>Unpaid work is deleted or retained solely for internal record-keeping.</li>
          <li>All unused concepts remain our intellectual property.</li>
          <li>You may request deletion of all your materials unless legally restricted.</li>
        </ul>
      </div>

      <div>
        <h2 class="text-2xl sm:text-3xl font-medium text-slate-900 mb-6 mt-12">14. Third-Party Links</h2>
        <p>We are not responsible for the privacy practices or content of external websites.</p>
      </div>

      <div>
        <h2 class="text-2xl sm:text-3xl font-medium text-slate-900 mb-6 mt-12">15. Children's Privacy</h2>
        <p>Our services are not intended for individuals under 13. We do not knowingly collect children’s data.</p>
      </div>

      <div>
        <h2 class="text-2xl sm:text-3xl font-medium text-slate-900 mb-6 mt-12">16. Grievance Officer (Required for India)</h2>
        <p class="mb-4">In accordance with the Information Technology Act and SPDI rules, our designated grievance contact is:</p>
        <p><strong>Grievance Contact:</strong></p>
        <p>Email: desynrstudio@gmail.com</p>
        <p>Subject line: “Privacy Concern, Attention Grievance Officer”</p>
        <p class="mt-4">All complaints will be acknowledged within 48 hours and resolved within 30 days.</p>
      </div>

      <div>
        <h2 class="text-2xl sm:text-3xl font-medium text-slate-900 mb-6 mt-12">17. Updates to This Privacy Policy</h2>
        <p class="mb-2">We may update this Privacy Policy as needed. Revised versions will be posted on our website with an updated “Effective Date.”</p>
        <p>Continued use of our services means you accept these changes.</p>
      </div>

      <div>
        <h2 class="text-2xl sm:text-3xl font-medium text-slate-900 mb-6 mt-12">18. Contact Information</h2>
        <p class="mb-4">For questions, privacy requests, or complaints:</p>
        <p>Email: desynrstudio@gmail.com</p>
        <p>Instagram: @de_synr</p>
        <p>Phone: Available upon request</p>
      </div>
  </div>
</section>
`;

let newContent = content.replace(mainContentRegex, privacyContent);

// Update title
newContent = newContent.replace('<title>Work - Desynr Agency</title>', '<title>Privacy Policy - Desynr Agency</title>');

// We also need to update the link to the privacy policy page
newContent = newContent.replace(/<a[^>]*>Privacy Policy<\/a>/g, (match) => {
  return match.replace(/href="[^"]*"/, 'href="privacy-policy.html"').replace(/href='[^']*'/, 'href="privacy-policy.html"').replace(/href="#"/, 'href="privacy-policy.html"');
});


fs.writeFileSync('privacy-policy.html', newContent);
console.log('Created privacy-policy.html');

// Now update all pages to point to privacy policy
const files = [
  'index.html', 'about.html', 'work.html', 'contact.html',
  'brand-strategy.html', 'digital-strategy.html', 'social-media.html',
  'content-creation-films.html', 'digital-media.html', 'tech-platforms.html',
  'case-study-jll.html', 'case-study-citiart.html'
];

files.forEach(file => {
  if (fs.existsSync(file)) {
    let fileContent = fs.readFileSync(file, 'utf8');
    
    // Replace href="#" to href="privacy-policy.html" where inner text is "Privacy Policy"
    fileContent = fileContent.replace(/<a[^>]*>Privacy Policy<\/a>/g, (match) => {
        // Only replace if it already points to #
        if(match.includes('href="#"') || match.includes("href='#'") || match.includes('href=""')) {
            return match.replace(/href="#"/, 'href="privacy-policy.html"').replace(/href='#'/, 'href="privacy-policy.html"').replace(/href=""/, 'href="privacy-policy.html"');
        }
        return match;
    });

    fs.writeFileSync(file, fileContent);
    console.log('Updated', file);
  }
});
