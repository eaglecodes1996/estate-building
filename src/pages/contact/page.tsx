import { useState } from 'react';
import Header from '../../components/feature/Header';
import Footer from '../../components/feature/Footer';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const formDataToSend = new FormData();
      formDataToSend.append('name', formData.name);
      formDataToSend.append('email', formData.email);
      formDataToSend.append('message', formData.message);

      const response = await fetch('https://readdy.ai/api/form/d46rnjt34biqimnfo8jg', {
        method: 'POST',
        body: formDataToSend
      });

      if (response.ok) {
        setSubmitStatus('success');
        setFormData({ name: '', email: '', message: '' });
      } else {
        setSubmitStatus('error');
      }
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ContactPage",
            "name": "Contact Us - MAULUNA IMMOBILIARE",
            "description": "Get in touch with MAULUNA IMMOBILIARE for questions about Rome real estate, property listings, or our 0% commission platform.",
            "url": "https://mauluna-immobiliare.com/contact",
            "mainEntity": {
              "@type": "Organization",
              "name": "MAULUNA IMMOBILIARE",
              "contactPoint": {
                "@type": "ContactPoint",
                "telephone": "+39-340-123-4567",
                "contactType": "customer service",
                "availableLanguage": ["Italian", "English"]
              }
            }
          })
        }}
      />

      <div className="min-h-screen bg-[#F5F7FA]">
        <Header />
        
        <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <header className="text-center mb-12">
            <h1 className="text-4xl font-bold text-[#5C4B42] mb-4">Contact Us</h1>
            <p className="text-[#8B7355] text-lg max-w-2xl mx-auto">
              Have questions about our platform or need help with your property listing? 
              We're here to help you navigate Rome's real estate market.
            </p>
          </header>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <section className="bg-white rounded-lg shadow-sm border border-[#E8E4E0] p-8">
              <h2 className="text-2xl font-semibold text-[#5C4B42] mb-6">Send us a Message</h2>
              
              {submitStatus === 'success' && (
                <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
                  <div className="flex items-center">
                    <i className="ri-check-circle-line text-green-500 mr-2"></i>
                    <span className="text-green-700">Message sent successfully! We'll get back to you soon.</span>
                  </div>
                </div>
              )}

              {submitStatus === 'error' && (
                <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
                  <div className="flex items-center">
                    <i className="ri-error-warning-line text-red-500 mr-2"></i>
                    <span className="text-red-700">Failed to send message. Please try again.</span>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} data-readdy-form className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-[#5C4B42] mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                    className="w-full px-4 py-3 border border-[#E8E4E0] rounded-lg focus:ring-2 focus:ring-[#D97860] focus:border-transparent text-sm"
                    placeholder="Mario Rossi"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-[#5C4B42] mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                    className="w-full px-4 py-3 border border-[#E8E4E0] rounded-lg focus:ring-2 focus:ring-[#D97860] focus:border-transparent text-sm"
                    placeholder="mario@email.com"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-[#5C4B42] mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={6}
                    maxLength={500}
                    value={formData.message}
                    onChange={(e) => setFormData(prev => ({ ...prev, message: e.target.value }))}
                    className="w-full px-4 py-3 border border-[#E8E4E0] rounded-lg focus:ring-2 focus:ring-[#D97860] focus:border-transparent text-sm resize-none"
                    placeholder="How can we help you? Please describe your question or concern..."
                  ></textarea>
                  <div className="text-right text-sm text-[#8B7355] mt-1">
                    {formData.message.length}/500 characters
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full px-6 py-3 bg-[#D97860] text-white rounded-lg hover:bg-[#C86B52] transition-colors font-medium whitespace-nowrap cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            </section>

            {/* Contact Information */}
            <section className="space-y-8">
              <div className="bg-white rounded-lg shadow-sm border border-[#E8E4E0] p-8">
                <h2 className="text-2xl font-semibold text-[#5C4B42] mb-6">Get in Touch</h2>
                
                <div className="space-y-6">
                  <div className="flex items-start">
                    <div className="w-12 h-12 bg-[#D97860] rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                      <i className="ri-whatsapp-line text-white text-xl"></i>
                    </div>
                    <div>
                      <h3 className="font-semibold text-[#5C4B42] mb-1">WhatsApp</h3>
                      <p className="text-[#8B7355] mb-2">Quick responses for urgent inquiries</p>
                      <a 
                        href="https://wa.me/393401234567" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-[#D97860] hover:text-[#C86B52] font-medium cursor-pointer"
                      >
                        +39 340 123 4567
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="w-12 h-12 bg-[#C9A876] rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                      <i className="ri-mail-line text-white text-xl"></i>
                    </div>
                    <div>
                      <h3 className="font-semibold text-[#5C4B42] mb-1">Email</h3>
                      <p className="text-[#8B7355] mb-2">For detailed inquiries and support</p>
                      <a 
                        href="mailto:info@mauluna-immobiliare.com"
                        className="text-[#D97860] hover:text-[#C86B52] font-medium cursor-pointer"
                      >
                        info@mauluna-immobiliare.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="w-12 h-12 bg-[#8B7355] rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                      <i className="ri-map-pin-line text-white text-xl"></i>
                    </div>
                    <div>
                      <h3 className="font-semibold text-[#5C4B42] mb-1">Location</h3>
                      <p className="text-[#8B7355] mb-2">Serving all of Rome</p>
                      <p className="text-[#8B7355]">Rome, Italy</p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="w-12 h-12 bg-[#5C4B42] rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                      <i className="ri-time-line text-white text-xl"></i>
                    </div>
                    <div>
                      <h3 className="font-semibold text-[#5C4B42] mb-1">Response Time</h3>
                      <p className="text-[#8B7355] mb-2">We typically respond within</p>
                      <p className="text-[#8B7355]">24 hours via email<br />2 hours via WhatsApp</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-[#F0E6D6] rounded-lg p-6">
                <h3 className="font-semibold text-[#5C4B42] mb-3">Frequently Asked About</h3>
                <ul className="space-y-2 text-sm text-[#8B7355]">
                  <li>• How to list a property</li>
                  <li>• Commission and fees (spoiler: there are none!)</li>
                  <li>• Property verification process</li>
                  <li>• Direct contact with buyers/sellers</li>
                  <li>• Rome neighborhood information</li>
                </ul>
              </div>
            </section>
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
}