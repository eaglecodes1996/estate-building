import Header from '../../components/feature/Header';
import Footer from '../../components/feature/Footer';

export default function TermsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            "name": "Terms & Conditions - MAULUNA IMMOBILIARE",
            "description": "Terms and Conditions for MAULUNA IMMOBILIARE - Read our terms of service for using our Rome real estate platform.",
            "url": "https://mauluna-immobiliare.com/terms"
          })
        }}
      />

      <div className="min-h-screen bg-[#F5F7FA]">
        <Header />
        
        <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <header className="mb-8">
            <h1 className="text-4xl font-bold text-[#5C4B42] mb-4">Terms & Conditions</h1>
            <p className="text-[#8B7355]">Last updated: {new Date().toLocaleDateString()}</p>
          </header>

          <div className="bg-white rounded-lg shadow-sm border border-[#E8E4E0] p-8">
            <div className="prose prose-lg max-w-none">
              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-[#5C4B42] mb-4">1. Acceptance of Terms</h2>
                <p className="text-[#8B7355] leading-relaxed mb-4">
                  By accessing and using the MAULUNA IMMOBILIARE website and services, you accept and agree 
                  to be bound by the terms and provision of this agreement. If you do not agree to abide 
                  by the above, please do not use this service.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-[#5C4B42] mb-4">2. Description of Service</h2>
                <p className="text-[#8B7355] leading-relaxed mb-4">
                  MAULUNA IMMOBILIARE is a real estate platform that connects property owners directly 
                  with potential buyers and renters in Rome, Italy. Our service operates on a 
                  <strong> 0% commission model</strong>, facilitating direct communication between parties.
                </p>
                
                <h3 className="text-xl font-medium text-[#5C4B42] mb-3">Key Features:</h3>
                <ul className="list-disc list-inside text-[#8B7355] mb-4 space-y-1">
                  <li>Property listing platform for Rome properties</li>
                  <li>Direct contact between property owners and interested parties</li>
                  <li>No commission fees for transactions</li>
                  <li>Property search and filtering capabilities</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-[#5C4B42] mb-4">3. User Responsibilities</h2>
                
                <h3 className="text-xl font-medium text-[#5C4B42] mb-3">Property Owners</h3>
                <p className="text-[#8B7355] leading-relaxed mb-4">
                  When listing a property, you agree to:
                </p>
                <ul className="list-disc list-inside text-[#8B7355] mb-4 space-y-1">
                  <li>Provide accurate and truthful information about your property</li>
                  <li>Upload genuine photos of the property</li>
                  <li>Maintain current and accurate contact information</li>
                  <li>Respond to inquiries in a timely and professional manner</li>
                  <li>Comply with all applicable laws and regulations</li>
                  <li>Remove listings when properties are no longer available</li>
                </ul>

                <h3 className="text-xl font-medium text-[#5C4B42] mb-3">Property Seekers</h3>
                <p className="text-[#8B7355] leading-relaxed mb-4">
                  When using our platform to find properties, you agree to:
                </p>
                <ul className="list-disc list-inside text-[#8B7355] mb-4 space-y-1">
                  <li>Contact property owners respectfully and professionally</li>
                  <li>Provide accurate information about yourself when inquiring</li>
                  <li>Not misuse contact information for spam or unauthorized purposes</li>
                  <li>Respect property owners' time and availability</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-[#5C4B42] mb-4">4. Prohibited Uses</h2>
                <p className="text-[#8B7355] leading-relaxed mb-4">
                  You may not use our service:
                </p>
                <ul className="list-disc list-inside text-[#8B7355] mb-4 space-y-1">
                  <li>For any unlawful purpose or to solicit others to perform unlawful acts</li>
                  <li>To violate any international, federal, provincial, or state regulations, rules, laws, or local ordinances</li>
                  <li>To infringe upon or violate our intellectual property rights or the intellectual property rights of others</li>
                  <li>To harass, abuse, insult, harm, defame, slander, disparage, intimidate, or discriminate</li>
                  <li>To submit false or misleading information</li>
                  <li>To upload or transmit viruses or any other type of malicious code</li>
                  <li>To spam, phish, pharm, pretext, spider, crawl, or scrape</li>
                  <li>For any obscene or immoral purpose</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-[#5C4B42] mb-4">5. No Commission Policy</h2>
                <p className="text-[#8B7355] leading-relaxed mb-4">
                  MAULUNA IMMOBILIARE operates on a <strong>0% commission model</strong>. We do not charge 
                  any fees for property listings or successful transactions. All negotiations and 
                  transactions occur directly between property owners and interested parties.
                </p>
                <p className="text-[#8B7355] leading-relaxed mb-4">
                  <strong>Important:</strong> While we facilitate connections, we are not party to any 
                  agreements or transactions between users. All legal and financial responsibilities 
                  remain with the involved parties.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-[#5C4B42] mb-4">6. Content and Intellectual Property</h2>
                <p className="text-[#8B7355] leading-relaxed mb-4">
                  You retain ownership of any content you submit to our platform. However, by submitting 
                  content, you grant us a non-exclusive, worldwide, royalty-free license to use, 
                  display, and distribute your content on our platform.
                </p>
                <p className="text-[#8B7355] leading-relaxed mb-4">
                  All other content on our website, including but not limited to text, graphics, 
                  logos, and software, is the property of MAULUNA IMMOBILIARE and is protected by 
                  copyright and other intellectual property laws.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-[#5C4B42] mb-4">7. Disclaimer of Warranties</h2>
                <p className="text-[#8B7355] leading-relaxed mb-4">
                  Our service is provided "as is" without any representations or warranties, express or implied. 
                  We make no representations or warranties in relation to this website or the information 
                  and materials provided on this website.
                </p>
                <p className="text-[#8B7355] leading-relaxed mb-4">
                  We do not warrant that:
                </p>
                <ul className="list-disc list-inside text-[#8B7355] mb-4 space-y-1">
                  <li>The website will be constantly available or available at all</li>
                  <li>The information on this website is complete, true, accurate, or non-misleading</li>
                  <li>Property listings are accurate or up-to-date</li>
                  <li>Transactions between users will be successful or dispute-free</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-[#5C4B42] mb-4">8. Limitation of Liability</h2>
                <p className="text-[#8B7355] leading-relaxed mb-4">
                  MAULUNA IMMOBILIARE will not be liable for any indirect, incidental, special, 
                  consequential, or punitive damages, including without limitation, loss of profits, 
                  data, use, goodwill, or other intangible losses, resulting from your use of the service.
                </p>
                <p className="text-[#8B7355] leading-relaxed mb-4">
                  We are not responsible for:
                </p>
                <ul className="list-disc list-inside text-[#8B7355] mb-4 space-y-1">
                  <li>The accuracy of property listings or user-provided information</li>
                  <li>Disputes between users</li>
                  <li>Failed transactions or negotiations</li>
                  <li>Legal issues arising from property transactions</li>
                  <li>Fraudulent activities by users</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-[#5C4B42] mb-4">9. Indemnification</h2>
                <p className="text-[#8B7355] leading-relaxed mb-4">
                  You agree to defend, indemnify, and hold harmless MAULUNA IMMOBILIARE and its 
                  affiliates from and against any and all claims, damages, obligations, losses, 
                  liabilities, costs, or debt, and expenses (including but not limited to attorney's fees).
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-[#5C4B42] mb-4">10. Termination</h2>
                <p className="text-[#8B7355] leading-relaxed mb-4">
                  We may terminate or suspend your account and bar access to the service immediately, 
                  without prior notice or liability, under our sole discretion, for any reason 
                  whatsoever and without limitation, including but not limited to a breach of the Terms.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-[#5C4B42] mb-4">11. Governing Law</h2>
                <p className="text-[#8B7355] leading-relaxed mb-4">
                  These Terms shall be interpreted and governed by the laws of Italy. Any disputes 
                  relating to these Terms will be subject to the exclusive jurisdiction of the 
                  courts of Rome, Italy.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-[#5C4B42] mb-4">12. Changes to Terms</h2>
                <p className="text-[#8B7355] leading-relaxed mb-4">
                  We reserve the right, at our sole discretion, to modify or replace these Terms 
                  at any time. If a revision is material, we will provide at least 30 days notice 
                  prior to any new terms taking effect.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-[#5C4B42] mb-4">13. Contact Information</h2>
                <p className="text-[#8B7355] leading-relaxed mb-4">
                  If you have any questions about these Terms & Conditions, please contact us:
                </p>
                <div className="bg-[#F0E6D6] rounded-lg p-4">
                  <p className="text-[#5C4B42] font-medium mb-2">MAULUNA IMMOBILIARE</p>
                  <p className="text-[#8B7355]">Email: legal@mauluna-immobiliare.com</p>
                  <p className="text-[#8B7355]">WhatsApp: +39 340 123 4567</p>
                  <p className="text-[#8B7355]">Address: Rome, Italy</p>
                </div>
              </section>
            </div>
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
}