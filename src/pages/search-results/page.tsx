import { useState } from 'react';
import Header from '../../components/feature/Header';
import Footer from '../../components/feature/Footer';

const SearchResults = () => {
  const [showMap, setShowMap] = useState(false); // For mobile map toggle
  const [showContactForm, setShowContactForm] = useState(false);
  const [selectedProperty, setSelectedProperty] = useState<any>(null);

  const properties = [
    {
      id: 1,
      title: "Elegant Apartment in Trastevere",
      price: "€450,000",
      pricePerSqm: "€6,250/m²",
      location: "Trastevere, Roma",
      rooms: "3 locali",
      surface: "72 m²",
      bathrooms: "2 bagni",
      floor: "2° piano",
      description: "Beautiful renovated apartment in the heart of Trastevere. Features modern kitchen, hardwood floors, and charming balcony overlooking cobblestone streets.",
      image: "https://readdy.ai/api/search-image?query=modern%20apartment%20interior%20trastevere%20rome%20with%20balcony%20hardwood%20floors%20contemporary%20kitchen%20bright%20natural%20light&width=400&height=300&seq=prop1&orientation=landscape",
      photos: 15,
      agency: "Roma Properties",
      ref: "RP001",
      status: "Available",
      energy: "B",
      condition: "Renovated"
    },
    {
      id: 2,
      title: "Luxury Villa with Garden",
      price: "€850,000",
      pricePerSqm: "€4,250/m²",
      location: "EUR, Roma",
      rooms: "5 locali",
      surface: "200 m²",
      bathrooms: "3 bagni",
      floor: "Villa",
      description: "Stunning villa with private garden and swimming pool. Perfect for families, featuring spacious living areas and modern amenities in prestigious EUR district.",
      image: "https://readdy.ai/api/search-image?query=luxury%20villa%20with%20garden%20swimming%20pool%20modern%20architecture%20EUR%20rome%20elegant%20exterior%20design&width=400&height=300&seq=prop2&orientation=landscape",
      photos: 25,
      agency: "Roma Properties",
      ref: "RP002",
      status: "Available",
      energy: "A",
      condition: "New"
    },
    {
      id: 3,
      title: "Historic Apartment near Colosseum",
      price: "€380,000",
      pricePerSqm: "€7,600/m²",
      location: "Monti, Roma",
      rooms: "2 locali",
      surface: "50 m²",
      bathrooms: "1 bagno",
      floor: "3° piano",
      description: "Charming apartment in historic building near Colosseum. Original features preserved with modern updates. Walking distance to major attractions.",
      image: "https://readdy.ai/api/search-image?query=historic%20apartment%20rome%20near%20colosseum%20original%20features%20exposed%20beams%20modern%20updates%20cozy%20interior&width=400&height=300&seq=prop3&orientation=landscape",
      photos: 12,
      agency: "Roma Properties",
      ref: "RP003",
      status: "Available",
      energy: "C",
      condition: "Restored"
    },
    {
      id: 4,
      title: "Modern Penthouse with Terrace",
      price: "€1,200,000",
      pricePerSqm: "€8,000/m²",
      location: "Parioli, Roma",
      rooms: "4 locali",
      surface: "150 m²",
      bathrooms: "2 bagni",
      floor: "Attico",
      description: "Exclusive penthouse with panoramic terrace overlooking Rome. High-end finishes, smart home technology, and breathtaking city views.",
      image: "https://readdy.ai/api/search-image?query=modern%20penthouse%20terrace%20panoramic%20rome%20city%20views%20luxury%20interior%20high%20end%20finishes%20contemporary%20design&width=400&height=300&seq=prop4&orientation=landscape",
      photos: 30,
      agency: "Roma Properties",
      ref: "RP004",
      status: "Available",
      energy: "A+",
      condition: "New"
    },
    {
      id: 5,
      title: "Cozy Studio in Testaccio",
      price: "€220,000",
      pricePerSqm: "€6,111/m²",
      location: "Testaccio, Roma",
      rooms: "1 locale",
      surface: "36 m²",
      bathrooms: "1 bagno",
      floor: "1° piano",
      description: "Perfect studio for young professionals or investment. Recently renovated with efficient layout and modern amenities in vibrant Testaccio neighborhood.",
      image: "https://readdy.ai/api/search-image?query=cozy%20studio%20apartment%20testaccio%20rome%20efficient%20layout%20modern%20amenities%20compact%20design%20bright%20interior&width=400&height=300&seq=prop5&orientation=landscape",
      photos: 8,
      agency: "Roma Properties",
      ref: "RP005",
      status: "Available",
      energy: "B",
      condition: "Renovated"
    }
  ];

  const handleContactClick = (property: any) => {
    setSelectedProperty(property);
    setShowContactForm(true);
  };

  const handleSubmitContact = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    
    try {
      const response = await fetch('https://readdy.ai/api/form/d46uc5jhnd8fvojd2a50', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: new URLSearchParams(formData as any).toString()
      });
      
      if (response.ok) {
        alert('Message sent successfully! The property owner will contact you soon.');
        setShowContactForm(false);
      } else {
        alert('Failed to send message. Please try again.');
      }
    } catch (error) {
      alert('Error sending message. Please try again.');
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Filter Bar - Fixed positioning */}
      <div className="bg-white border-b border-gray-200 fixed top-0 left-0 right-0 z-[60] shadow-sm">
        <div className="max-w-full px-4 py-3 pt-20">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2 md:space-x-4 overflow-x-auto flex-1">
              <button className="flex items-center space-x-2 px-3 md:px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50 whitespace-nowrap">
                <i className="ri-filter-line text-gray-600"></i>
                <span className="text-xs md:text-sm font-medium">Tutti i filtri</span>
                <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full">3</span>
              </button>
              
              <select className="px-2 md:px-3 py-2 border border-gray-300 rounded-md text-xs md:text-sm pr-6 md:pr-8">
                <option>Compra</option>
                <option>Affitta</option>
              </select>
              
              <select className="px-2 md:px-3 py-2 border border-gray-300 rounded-md text-xs md:text-sm pr-6 md:pr-8 hidden sm:block">
                <option>Tipo di immobile</option>
                <option>Appartamento</option>
                <option>Villa</option>
                <option>Attico</option>
              </select>
              
              <select className="px-2 md:px-3 py-2 border border-gray-300 rounded-md text-xs md:text-sm pr-6 md:pr-8 hidden md:block">
                <option>Prezzo</option>
                <option>Fino a €300,000</option>
                <option>€300,000 - €500,000</option>
                <option>Oltre €500,000</option>
              </select>
              
              <select className="px-2 md:px-3 py-2 border border-gray-300 rounded-md text-xs md:text-sm pr-6 md:pr-8 hidden lg:block">
                <option>Superficie</option>
                <option>Fino a 50 m²</option>
                <option>50-100 m²</option>
                <option>Oltre 100 m²</option>
              </select>
            </div>
            
            <div className="flex items-center space-x-2 ml-2">
              <button className="bg-red-500 text-white px-3 md:px-6 py-2 rounded-md text-xs md:text-sm font-medium hover:bg-red-600 whitespace-nowrap">
                SALVA RICERCA
              </button>
            </div>
          </div>
          
          {/* Mobile Map Button - Separate row to avoid conflicts */}
          <div className="md:hidden mt-3 flex justify-center">
            <button 
              onClick={() => setShowMap(!showMap)}
              className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700 whitespace-nowrap flex items-center space-x-2"
            >
              <i className="ri-map-pin-line"></i>
              <span>Visualizza Mappa</span>
            </button>
          </div>
        </div>
      </div>

      {/* Add top margin to account for fixed filter bar and header */}
      <div className="mt-32">
        {/* Breadcrumb */}
        <div className="bg-gray-50 px-4 py-2">
          <div className="max-w-full">
            <nav className="text-xs md:text-sm">
              <a href="/" className="text-blue-600 hover:underline">Immobiliare.it</a>
              <span className="mx-2 text-gray-400">&gt;</span>
              <a href="#" className="text-blue-600 hover:underline">Provincia di Roma</a>
              <span className="mx-2 text-gray-400">&gt;</span>
              <a href="#" className="text-blue-600 hover:underline">Roma</a>
              <span className="mx-2 text-gray-400">&gt;</span>
              <span className="text-gray-600">Scegli la zona</span>
            </nav>
          </div>
        </div>

        {/* Results Header */}
        <div className="px-4 py-4 border-b border-gray-200">
          <div className="max-w-full">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-lg md:text-xl font-semibold text-gray-900">
                  Immobili in vendita a Roma
                </h1>
                <p className="text-gray-600 mt-1 text-sm md:text-base">
                  Trovati <strong>1.247</strong> immobili in vendita
                </p>
              </div>
              
              <div className="flex items-center space-x-4">
                <select className="px-2 md:px-3 py-2 border border-gray-300 rounded-md text-xs md:text-sm pr-6 md:pr-8">
                  <option>Più rilevanti</option>
                  <option>Più recenti</option>
                  <option>Prezzo crescente</option>
                  <option>Prezzo decrescente</option>
                  <option>Superficie crescente</option>
                  <option>Superficie decrescente</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Map Modal */}
        {showMap && (
          <div className="md:hidden fixed inset-0 bg-black bg-opacity-50 z-50">
            <div className="bg-white h-full flex flex-col">
              <div className="flex items-center justify-between p-4 border-b">
                <h3 className="text-lg font-semibold">Mappa</h3>
                <button 
                  onClick={() => setShowMap(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <i className="ri-close-line text-xl"></i>
                </button>
              </div>
              <div className="flex-1 relative">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d387190.2799160891!2d12.227681!3d41.8933203!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x132f6196f9928ebb%3A0xb90f770693656e38!2sRome%2C%20Metropolitan%20City%20of%20Rome%2C%20Italy!5e0!3m2!1sen!2sus!4v1635789012345!5m2!1sen!2sus&zoom=10"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
                
                {/* Rome boundary indicator overlay */}
                <div className="absolute top-4 left-4 bg-white bg-opacity-90 rounded-lg p-3 shadow-md">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 border-2 border-red-500 rounded-full"></div>
                    <span className="text-sm font-medium text-gray-700">Rome City Area</span>
                  </div>
                  <div className="text-xs text-gray-500 mt-1">
                    {properties.length} properties found
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Main Content */}
        <div className="flex">
          {/* Properties List */}
          <div className="w-full md:w-1/2 bg-white">
            <div className="p-2 md:p-4 space-y-3 md:space-y-4">
              {properties.map((property) => (
                <div key={property.id} className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="flex flex-col md:flex-row">
                    {/* Property Image */}
                    <div className="relative w-full md:w-80 h-48 md:h-60 flex-shrink-0">
                      <img 
                        src={property.image} 
                        alt={property.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute top-3 left-3 bg-blue-600 text-white px-2 py-1 text-xs font-medium rounded">
                        SKY
                      </div>
                      <div className="absolute top-3 right-3 bg-black bg-opacity-60 text-white px-2 py-1 text-xs rounded">
                        {property.photos} foto
                      </div>
                      <button className="absolute bottom-3 right-3 w-8 h-8 bg-white rounded-full flex items-center justify-center hover:bg-gray-100">
                        <i className="ri-heart-line text-gray-600"></i>
                      </button>
                    </div>
                    
                    {/* Property Details */}
                    <div className="flex-1 p-4 md:p-6">
                      <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-3">
                        <div className="mb-2 md:mb-0">
                          <div className="text-xl md:text-2xl font-bold text-gray-900 mb-1">
                            {property.price}
                          </div>
                          <div className="text-sm text-gray-500">
                            {property.pricePerSqm}
                          </div>
                        </div>
                        <div className="flex space-x-2">
                          <span className="bg-green-100 text-green-800 px-2 py-1 text-xs rounded">
                            {property.energy}
                          </span>
                          <span className="bg-blue-100 text-blue-800 px-2 py-1 text-xs rounded">
                            {property.condition}
                          </span>
                        </div>
                      </div>
                      
                      <h3 className="text-base md:text-lg font-semibold text-gray-900 mb-2 hover:text-blue-600 cursor-pointer">
                        {property.title}
                      </h3>
                      
                      <div className="flex items-center text-gray-600 mb-3">
                        <i className="ri-map-pin-line mr-1"></i>
                        <span className="text-sm">{property.location}</span>
                      </div>
                      
                      <div className="flex flex-wrap items-center gap-2 md:space-x-4 text-sm text-gray-600 mb-3">
                        <span>{property.rooms}</span>
                        <span className="hidden md:inline">•</span>
                        <span>{property.surface}</span>
                        <span className="hidden md:inline">•</span>
                        <span>{property.bathrooms}</span>
                        <span className="hidden md:inline">•</span>
                        <span>{property.floor}</span>
                      </div>
                      
                      <p className="text-gray-700 text-sm mb-4 line-clamp-2 hidden md:block">
                        {property.description}
                      </p>
                      
                      <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-3 md:space-y-0">
                        <div className="flex space-x-3">
                          <button 
                            onClick={() => handleContactClick(property)}
                            className="bg-blue-600 text-white px-4 md:px-6 py-2 rounded-md text-sm font-medium hover:bg-blue-700 whitespace-nowrap"
                          >
                            Contact Owner
                          </button>
                        </div>
                        
                        <div className="text-left md:text-right">
                          <div className="text-sm font-medium text-gray-900">{property.agency}</div>
                          <div className="text-xs text-gray-500">Ref: {property.ref}</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Desktop Map - Hidden on mobile */}
          <div className="hidden md:block w-1/2 h-screen sticky top-32">
            <div className="relative w-full h-full">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d387190.2799160891!2d12.227681!3d41.8933203!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x132f6196f9928ebb%3A0xb90f770693656e38!2sRome%2C%20Metropolitan%20City%20of%20Rome%2C%20Italy!5e0!3m2!1sen!2sus!4v1635789012345!5m2!1sen!2sus&zoom=10"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              
              {/* Rome boundary indicator overlay */}
              <div className="absolute top-4 left-4 bg-white bg-opacity-90 rounded-lg p-3 shadow-md">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 border-2 border-red-500 rounded-full"></div>
                  <span className="text-sm font-medium text-gray-700">Rome City Area</span>
                </div>
                <div className="text-xs text-gray-500 mt-1">
                  {properties.length} properties found
                </div>
              </div>
              
              {/* Map controls overlay */}
              <div className="absolute bottom-4 right-4 bg-white rounded-lg shadow-md">
                <button className="p-2 hover:bg-gray-50 border-b border-gray-200">
                  <i className="ri-add-line text-gray-600"></i>
                </button>
                <button className="p-2 hover:bg-gray-50">
                  <i className="ri-subtract-line text-gray-600"></i>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Contact Form Modal */}
      {showContactForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold">Contact Property Owner</h3>
                <button 
                  onClick={() => setShowContactForm(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <i className="ri-close-line text-xl"></i>
                </button>
              </div>
              
              {selectedProperty && (
                <div className="mb-4 p-3 bg-gray-50 rounded-lg">
                  <h4 className="font-medium text-sm">{selectedProperty.title}</h4>
                  <p className="text-sm text-gray-600">{selectedProperty.location}</p>
                  <p className="text-sm font-semibold text-blue-600">{selectedProperty.price}</p>
                </div>
              )}
              
              <form id="property-contact-form" data-readdy-form onSubmit={handleSubmitContact}>
                <input type="hidden" name="property_id" value={selectedProperty?.id} />
                <input type="hidden" name="property_title" value={selectedProperty?.title} />
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="full_name"
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                      placeholder="Enter your full name"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Email *
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                      placeholder="Enter your email"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                      placeholder="Enter your phone number"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Preferred Contact Method
                    </label>
                    <select
                      name="contact_method"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm pr-8"
                    >
                      <option value="email">Email</option>
                      <option value="phone">Phone Call</option>
                      <option value="whatsapp">WhatsApp</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Message *
                    </label>
                    <textarea
                      name="message"
                      required
                      maxLength={500}
                      rows={4}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm resize-none"
                      placeholder="I'm interested in this property. Please contact me with more information..."
                      defaultValue={`I'm interested in ${selectedProperty?.title} located in ${selectedProperty?.location}. Please contact me with more information about viewing arrangements and additional details.`}
                    />
                    <div className="text-xs text-gray-500 mt-1">Maximum 500 characters</div>
                  </div>
                </div>
                
                <div className="flex space-x-3 mt-6">
                  <button
                    type="button"
                    onClick={() => setShowContactForm(false)}
                    className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 text-sm whitespace-nowrap"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 text-sm whitespace-nowrap"
                  >
                    Send Message
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
};

export default SearchResults;
