import Header from '../../components/feature/Header';
import Footer from '../../components/feature/Footer';

export default function HowItWorksPage() {
  const steps = [
    {
      number: '01',
      title: 'Add Your Property',
      description: 'List your property with photos, details, and contact information. Our simple form takes just 5 minutes.',
      icon: 'ri-add-circle-line',
      color: 'bg-[#D97860]'
    },
    {
      number: '02', 
      title: 'Get Approved',
      description: 'We review your listing within 24 hours to ensure quality and authenticity for our users.',
      icon: 'ri-shield-check-line',
      color: 'bg-[#C9A876]'
    },
    {
      number: '03',
      title: 'Connect Directly',
      description: 'Interested buyers contact you directly via WhatsApp or email. No middleman, no commission.',
      icon: 'ri-user-heart-line',
      color: 'bg-[#8B7355]'
    }
  ];

  const benefits = [
    {
      title: '0% Commission',
      description: 'Keep 100% of your sale price. No hidden fees, no surprises.',
      icon: 'ri-money-euro-circle-line'
    },
    {
      title: 'Direct Contact',
      description: 'Buyers contact you directly. Build trust and negotiate freely.',
      icon: 'ri-phone-line'
    },
    {
      title: 'Rome Focused',
      description: 'We specialize in Rome properties, ensuring local expertise.',
      icon: 'ri-map-pin-line'
    },
    {
      title: 'Quality Listings',
      description: 'All properties are verified to maintain high standards.',
      icon: 'ri-star-line'
    },
    {
      title: 'Fast Approval',
      description: 'Your listing goes live within 24 hours of submission.',
      icon: 'ri-time-line'
    },
    {
      title: 'Owner Direct',
      description: 'Connect with property owners, not agents or intermediaries.',
      icon: 'ri-user-line'
    }
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            "name": "How It Works - MAULUNA IMMOBILIARE",
            "description": "Learn how MAULUNA IMMOBILIARE works: 0% commission, direct owner contact, Rome-focused real estate platform. Add, approve, and connect in 3 simple steps.",
            "url": "https://mauluna-immobiliare.com/how-it-works",
            "mainEntity": {
              "@type": "HowTo",
              "name": "How to Use MAULUNA IMMOBILIARE",
              "description": "Step-by-step guide to buying, selling, or renting properties in Rome with 0% commission",
              "step": [
                {
                  "@type": "HowToStep",
                  "name": "Add Your Property",
                  "text": "List your property with photos, details, and contact information using our simple 5-minute form"
                },
                {
                  "@type": "HowToStep", 
                  "name": "Get Approved",
                  "text": "We review your listing within 24 hours to ensure quality and authenticity"
                },
                {
                  "@type": "HowToStep",
                  "name": "Connect Directly",
                  "text": "Interested buyers contact you directly via WhatsApp or email with no commission fees"
                }
              ]
            }
          })
        }}
      />

      <div className="min-h-screen bg-[#F5F7FA]">
        <Header />
        
        <main>
          {/* Hero Section */}
          <section className="bg-gradient-to-br from-[#D97860] to-[#C86B52] text-white py-20">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
              <header>
                <h1 className="text-4xl md:text-5xl font-bold mb-6">How MAULUNA Works</h1>
                <p className="text-xl opacity-90 max-w-2xl mx-auto">
                  <strong>0% Commission · Direct Owners · Rome Only</strong>
                </p>
                <p className="text-lg opacity-80 mt-4 max-w-2xl mx-auto">
                  Connect property owners directly with buyers and renters in Rome. 
                  No agents, no fees, no complications.
                </p>
              </header>
            </div>
          </section>

          {/* Steps Section */}
          <section className="py-20">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
              <header className="text-center mb-16">
                <h2 className="text-3xl font-bold text-[#5C4B42] mb-4">Simple 3-Step Process</h2>
                <p className="text-[#8B7355] text-lg">From listing to connection in just 3 easy steps</p>
              </header>

              <div className="grid md:grid-cols-3 gap-8">
                {steps.map((step, index) => (
                  <article key={step.number} className="text-center">
                    <div className="relative mb-8">
                      <div className={`w-20 h-20 ${step.color} rounded-full flex items-center justify-center mx-auto mb-4`}>
                        <i className={`${step.icon} text-2xl text-white`}></i>
                      </div>
                      <div className="absolute -top-2 -right-2 w-8 h-8 bg-white border-2 border-[#E8E4E0] rounded-full flex items-center justify-center text-sm font-bold text-[#5C4B42]">
                        {step.number}
                      </div>
                      {index < steps.length - 1 && (
                        <div className="hidden md:block absolute top-10 left-full w-full h-0.5 bg-[#E8E4E0] transform -translate-y-1/2"></div>
                      )}
                    </div>
                    <h3 className="text-xl font-semibold text-[#5C4B42] mb-3">{step.title}</h3>
                    <p className="text-[#8B7355] leading-relaxed">{step.description}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* Benefits Section */}
          <section className="py-20 bg-white">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
              <header className="text-center mb-16">
                <h2 className="text-3xl font-bold text-[#5C4B42] mb-4">Why Choose MAULUNA?</h2>
                <p className="text-[#8B7355] text-lg">The advantages that make us different</p>
              </header>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {benefits.map((benefit, index) => (
                  <article key={index} className="bg-[#F5F7FA] rounded-lg p-6 hover:shadow-md transition-shadow">
                    <div className="w-12 h-12 bg-[#D97860] rounded-lg flex items-center justify-center mb-4">
                      <i className={`${benefit.icon} text-white text-xl`}></i>
                    </div>
                    <h3 className="text-lg font-semibold text-[#5C4B42] mb-2">{benefit.title}</h3>
                    <p className="text-[#8B7355]">{benefit.description}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* FAQ Section */}
          <section className="py-20">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
              <header className="text-center mb-16">
                <h2 className="text-3xl font-bold text-[#5C4B42] mb-4">Frequently Asked Questions</h2>
              </header>

              <div className="space-y-6">
                <article className="bg-white rounded-lg border border-[#E8E4E0] p-6">
                  <h3 className="text-lg font-semibold text-[#5C4B42] mb-3">
                    <strong>How is MAULUNA different from other real estate platforms?</strong>
                  </h3>
                  <p className="text-[#8B7355]">
                    We charge <strong>0% commission</strong> and connect buyers directly with property owners. 
                    No agents, no middlemen, no hidden fees. You keep 100% of your sale price.
                  </p>
                </article>

                <article className="bg-white rounded-lg border border-[#E8E4E0] p-6">
                  <h3 className="text-lg font-semibold text-[#5C4B42] mb-3">
                    <strong>How long does it take for my listing to go live?</strong>
                  </h3>
                  <p className="text-[#8B7355]">
                    We review all listings within <strong>24 hours</strong> to ensure quality and authenticity. 
                    Once approved, your property is immediately visible to potential buyers.
                  </p>
                </article>

                <article className="bg-white rounded-lg border border-[#E8E4E0] p-6">
                  <h3 className="text-lg font-semibold text-[#5C4B42] mb-3">
                    <strong>Do you only cover Rome?</strong>
                  </h3>
                  <p className="text-[#8B7355]">
                    Yes, we focus exclusively on <strong>Rome properties</strong>. This allows us to provide 
                    specialized local knowledge and better service for both buyers and sellers in the Roman market.
                  </p>
                </article>

                <article className="bg-white rounded-lg border border-[#E8E4E0] p-6">
                  <h3 className="text-lg font-semibold text-[#5C4B42] mb-3">
                    <strong>How do buyers contact me?</strong>
                  </h3>
                  <p className="text-[#8B7355]">
                    Interested buyers can contact you directly via <strong>WhatsApp or email</strong> using 
                    the contact information you provide. You maintain full control over all communications.
                  </p>
                </article>

                <article className="bg-white rounded-lg border border-[#E8E4E0] p-6">
                  <h3 className="text-lg font-semibold text-[#5C4B42] mb-3">
                    <strong>Is there really no cost to use MAULUNA?</strong>
                  </h3>
                  <p className="text-[#8B7355]">
                    Absolutely! There are <strong>no listing fees, no commission fees, and no hidden charges</strong>. 
                    Our platform is completely free for property owners and buyers.
                  </p>
                </article>
              </div>
            </div>
          </section>

          {/* CTA Section */}
          <section className="py-20 bg-[#F0E6D6]">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
              <h2 className="text-3xl font-bold text-[#5C4B42] mb-4">Ready to Get Started?</h2>
              <p className="text-[#8B7355] text-lg mb-8">
                Join thousands of property owners who have successfully sold and rented their properties with 0% commission.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a 
                  href="/add-listing"
                  className="px-8 py-3 bg-[#D97860] text-white rounded-lg hover:bg-[#C86B52] transition-colors font-medium whitespace-nowrap cursor-pointer"
                >
                  List Your Property
                </a>
                <a 
                  href="/properties"
                  className="px-8 py-3 border border-[#D97860] text-[#D97860] rounded-lg hover:bg-[#D97860] hover:text-white transition-colors font-medium whitespace-nowrap cursor-pointer"
                >
                  Browse Properties
                </a>
              </div>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </>
  );
}