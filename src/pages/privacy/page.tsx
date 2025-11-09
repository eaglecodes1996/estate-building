import Header from '../../components/feature/Header';
import Footer from '../../components/feature/Footer';

export default function PrivacyPolicyPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            "name": "Privacy Policy - MAULUNA IMMOBILIARE",
            "description": "Privacy Policy for MAULUNA IMMOBILIARE - Learn how we protect your personal data and privacy on our Rome real estate platform.",
            "url": "https://mauluna-immobiliare.com/privacy"
          })
        }}
      />

      <div className="min-h-screen bg-[#F5F7FA]">
        <Header />
        
        <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <header className="mb-8">
            <h1 className="text-4xl font-bold text-[#5C4B42] mb-4">Privacy Policy</h1>
            <p className="text-[#8B7355]">Last updated: {new Date().toLocaleDateString()}</p>
          </header>

          <div className="bg-white rounded-lg shadow-sm border border-[#E8E4E0] p-8">
            <div className="prose prose-lg max-w-none">
              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-[#5C4B42] mb-4">1. Introduction</h2>
                <p className="text-[#8B7355] leading-relaxed mb-4">
                  MAULUNA IMMOBILIARE ("we," "our," or "us") is committed to protecting your privacy. 
                  This Privacy Policy explains how we collect, use, disclose, and safeguard your information 
                  when you visit our website and use our real estate platform services.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-[#5C4B42] mb-4">2. Information We Collect</h2>
                
                <h3 className="text-xl font-medium text-[#5C4B42] mb-3">Personal Information</h3>
                <p className="text-[#8B7355] leading-relaxed mb-4">
                  We may collect personal information that you voluntarily provide to us when you:
                </p>
                <ul className="list-disc list-inside text-[#8B7355] mb-4 space-y-1">
                  <li>Register for an account</li>
                  <li>List a property on our platform</li>
                  <li>Contact us through our contact forms</li>
                  <li>Subscribe to our newsletter</li>
                  <li>Communicate with us via WhatsApp or email</li>
                </ul>

                <h3 className="text-xl font-medium text-[#5C4B42] mb-3">Property Information</h3>
                <p className="text-[#8B7355] leading-relaxed mb-4">
                  When you list a property, we collect information such as property details, photos, 
                  location, price, and your contact information for potential buyers to reach you directly.
                </p>

                <h3 className="text-xl font-medium text-[#5C4B42] mb-3">Usage Data</h3>
                <p className="text-[#8B7355] leading-relaxed mb-4">
                  We automatically collect certain information when you visit our website, including 
                  your IP address, browser type, operating system, and pages visited.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-[#5C4B42] mb-4">3. How We Use Your Information</h2>
                <p className="text-[#8B7355] leading-relaxed mb-4">
                  We use the information we collect to:
                </p>
                <ul className="list-disc list-inside text-[#8B7355] mb-4 space-y-1">
                  <li>Provide and maintain our real estate platform services</li>
                  <li>Process and display property listings</li>
                  <li>Facilitate direct communication between property owners and potential buyers</li>
                  <li>Send you updates about your listings and platform notifications</li>
                  <li>Improve our website and services</li>
                  <li>Comply with legal obligations</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-[#5C4B42] mb-4">4. Information Sharing</h2>
                <p className="text-[#8B7355] leading-relaxed mb-4">
                  <strong>Direct Contact Model:</strong> Our platform is designed to connect property owners 
                  directly with potential buyers. When you list a property, your contact information 
                  (phone and/or email) will be visible to interested parties.
                </p>
                <p className="text-[#8B7355] leading-relaxed mb-4">
                  We do not sell, trade, or rent your personal information to third parties. 
                  We may share your information only in the following circumstances:
                </p>
                <ul className="list-disc list-inside text-[#8B7355] mb-4 space-y-1">
                  <li>With your explicit consent</li>
                  <li>To comply with legal obligations</li>
                  <li>To protect our rights and safety</li>
                  <li>In connection with a business transfer or merger</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-[#5C4B42] mb-4">5. Data Security</h2>
                <p className="text-[#8B7355] leading-relaxed mb-4">
                  We implement appropriate technical and organizational security measures to protect 
                  your personal information against unauthorized access, alteration, disclosure, or destruction. 
                  However, no method of transmission over the internet is 100% secure.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-[#5C4B42] mb-4">6. Your Rights</h2>
                <p className="text-[#8B7355] leading-relaxed mb-4">
                  Under applicable data protection laws, you have the right to:
                </p>
                <ul className="list-disc list-inside text-[#8B7355] mb-4 space-y-1">
                  <li>Access your personal information</li>
                  <li>Correct inaccurate or incomplete information</li>
                  <li>Delete your personal information</li>
                  <li>Object to processing of your information</li>
                  <li>Data portability</li>
                  <li>Withdraw consent at any time</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-[#5C4B42] mb-4">7. Cookies and Tracking</h2>
                <p className="text-[#8B7355] leading-relaxed mb-4">
                  We use cookies and similar tracking technologies to enhance your browsing experience, 
                  analyze website traffic, and understand user preferences. You can control cookie 
                  settings through your browser preferences.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-[#5C4B42] mb-4">8. Third-Party Services</h2>
                <p className="text-[#8B7355] leading-relaxed mb-4">
                  Our website may contain links to third-party websites or integrate with third-party 
                  services (such as Google Maps for property locations). We are not responsible for 
                  the privacy practices of these third parties.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-[#5C4B42] mb-4">9. Data Retention</h2>
                <p className="text-[#8B7355] leading-relaxed mb-4">
                  We retain your personal information only for as long as necessary to fulfill the 
                  purposes outlined in this Privacy Policy, unless a longer retention period is 
                  required by law.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-[#5C4B42] mb-4">10. Children's Privacy</h2>
                <p className="text-[#8B7355] leading-relaxed mb-4">
                  Our services are not intended for individuals under the age of 18. We do not 
                  knowingly collect personal information from children under 18.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-[#5C4B42] mb-4">11. Changes to This Policy</h2>
                <p className="text-[#8B7355] leading-relaxed mb-4">
                  We may update this Privacy Policy from time to time. We will notify you of any 
                  changes by posting the new Privacy Policy on this page and updating the "Last updated" date.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-[#5C4B42] mb-4">12. Contact Us</h2>
                <p className="text-[#8B7355] leading-relaxed mb-4">
                  If you have any questions about this Privacy Policy or our data practices, 
                  please contact us:
                </p>
                <div className="bg-[#F0E6D6] rounded-lg p-4">
                  <p className="text-[#5C4B42] font-medium mb-2">MAULUNA IMMOBILIARE</p>
                  <p className="text-[#8B7355]">Email: privacy@mauluna-immobiliare.com</p>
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