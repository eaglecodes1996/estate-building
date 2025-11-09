import React, { useState } from 'react';
import Header from '../../components/feature/Header';
import Footer from '../../components/feature/Footer';
import HeroSection from './components/HeroSection';
import FeaturedProperties from './components/FeaturedProperties';

export default function HomePage() {
  const [selectedAction, setSelectedAction] = useState<'rent' | 'buy' | null>(null);
  const [searchLocation, setSearchLocation] = useState('');
  const [searchPropertyType, setSearchPropertyType] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Build search parameters
    const params = new URLSearchParams();
    
    if (selectedAction === 'rent') {
      params.set('type', 'rent');
    } else if (selectedAction === 'buy') {
      params.set('type', 'buy');
    }
    
    if (searchLocation) {
      params.set('zone', searchLocation);
    }
    
    if (searchPropertyType) {
      params.set('propertyType', searchPropertyType);
    }
    
    // Navigate to search results with parameters
    window.REACT_APP_NAVIGATE(`/search-results?${params.toString()}`);
  };

  const handleZoneClick = (zone: string) => {
    const params = new URLSearchParams();
    
    if (selectedAction === 'rent') {
      params.set('type', 'rent');
    } else if (selectedAction === 'buy') {
      params.set('type', 'buy');
    }
    
    params.set('zone', zone);
    
    // Navigate to search results with zone filter
    window.REACT_APP_NAVIGATE(`/search-results?${params.toString()}`);
  };

  return (
    <>
      {/* Structured Data for HomePage */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            "name": "MAULUNA IMMOBILIARE - Premium Real Estate in Rome",
            "description": "Find apartments, houses, and villas for sale and rent in Rome with 0% commission. Browse properties by zone or search by preferences.",
            "url": "https://mauluna-immobiliare.com/",
            "mainEntity": {
              "@type": "ItemList",
              "name": "Featured Properties in Rome",
              "description": "Premium real estate listings in Rome including apartments, villas, and penthouses for sale and rent",
              "numberOfItems": 12,
              "itemListElement": [
                {
                  "@type": "RealEstateListing",
                  "name": "Luxury Properties for Sale in Rome",
                  "description": "Premium apartments, villas, and penthouses for sale in Rome's best neighborhoods"
                },
                {
                  "@type": "RealEstateListing", 
                  "name": "Rental Properties in Rome",
                  "description": "Quality apartments and houses for rent in Rome with flexible terms"
                }
              ]
            },
            "breadcrumb": {
              "@type": "BreadcrumbList",
              "itemListElement": [
                {
                  "@type": "ListItem",
                  "position": 1,
                  "name": "Home",
                  "item": "https://mauluna-immobiliare.com/"
                }
              ]
            }
          })
        }}
      />
      
      <div className="min-h-screen bg-[#F5F7FA]">
        <Header />
        
        <main>
          <header>
            <h1 className="sr-only">MAULUNA IMMOBILIARE - Premium Real Estate in Rome</h1>
          </header>
          
          <HeroSection />
          
          {/* Search Bar */}
          {selectedAction && (
            <div className="mt-8 animate-fade-in">
              <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-4 max-w-4xl mx-auto">
                <div className="flex-1">
                  <select 
                    value={searchLocation}
                    onChange={(e) => setSearchLocation(e.target.value)}
                    className="w-full px-4 py-3 text-lg border border-white/20 rounded-lg bg-white/10 backdrop-blur-sm text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/30 pr-8"
                  >
                    <option value="" className="text-gray-800">Where in Rome</option>
                    {romeZones.map(zone => (
                      <option key={zone} value={zone} className="text-gray-800">{zone}</option>
                    ))}
                  </select>
                </div>
                <div className="flex-1">
                  <select 
                    value={searchPropertyType}
                    onChange={(e) => setSearchPropertyType(e.target.value)}
                    className="w-full px-4 py-3 text-lg border border-white/20 rounded-lg bg-white/10 backdrop-blur-sm text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/30 pr-8"
                  >
                    <option value="" className="text-gray-800">Property Type</option>
                    {propertyTypes.map(type => (
                      <option key={type} value={type} className="text-gray-800">{type}</option>
                    ))}
                  </select>
                </div>
                <button 
                  type="submit"
                  className="whitespace-nowrap cursor-pointer font-medium transition-all duration-200 flex items-center justify-center bg-[#C9A876] hover:bg-[#B8956A] text-white px-6 py-3 text-lg rounded-lg"
                >
                  <i className="ri-search-line mr-2" aria-hidden="true"></i>
                  Search
                </button>
              </form>
            </div>
          )}

          {/* Quick Browse Zones */}
          {selectedAction && (
            <div className="mt-12 animate-fade-in">
              <h3 className="text-2xl font-semibold text-white text-center mb-8">Quick Browse Zones</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
                {romeZones.slice(0, 8).map((zone) => (
                  <button
                    key={zone}
                    onClick={() => handleZoneClick(zone)}
                    className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg p-4 text-white hover:bg-white/20 transition-all duration-200 cursor-pointer"
                  >
                    <div className="text-center">
                      <i className="ri-map-pin-line text-2xl mb-2"></i>
                      <div className="font-medium">{zone}</div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          <section aria-labelledby="featured-properties-heading">
            <h2 id="featured-properties-heading" className="sr-only">Featured Properties in Rome</h2>
            <FeaturedProperties />
          </section>
        </main>

        <Footer />
      </div>
    </>
  );
}
