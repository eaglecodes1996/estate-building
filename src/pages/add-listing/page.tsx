import { useState } from 'react';
import Header from '../../components/feature/Header';
import Footer from '../../components/feature/Footer';

interface ListingData {
  title: string;
  type: string;
  zone: string;
  price: string;
  sqm: string;
  rooms: string;
  bathrooms: string;
  photos: File[];
  contact: {
    phone: string;
    email: string;
  };
}

export default function AddListingPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [listingData, setListingData] = useState<ListingData>({
    title: '',
    type: '',
    zone: '',
    price: '',
    sqm: '',
    rooms: '',
    bathrooms: '',
    photos: [],
    contact: {
      phone: '',
      email: ''
    }
  });

  const steps = [
    { number: 1, title: 'Base Info', icon: 'ri-information-line' },
    { number: 2, title: 'Details', icon: 'ri-list-check-line' },
    { number: 3, title: 'Photos', icon: 'ri-camera-line' },
    { number: 4, title: 'Contact', icon: 'ri-phone-line' },
    { number: 5, title: 'Preview', icon: 'ri-eye-line' }
  ];

  const zones = [
    'Centro Storico', 'Trastevere', 'Testaccio', 'Prati', 'Vatican',
    'Monti', 'Campo de\' Fiori', 'Pantheon', 'Spanish Steps', 'Colosseum',
    'EUR', 'Flaminio', 'Parioli', 'Aventino', 'Ostiense'
  ];

  const handleNext = () => {
    if (currentStep < 5) setCurrentStep(currentStep + 1);
  };

  const handlePrev = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    setListingData(prev => ({
      ...prev,
      photos: [...prev.photos, ...files].slice(0, 10)
    }));
  };

  const removePhoto = (index: number) => {
    setListingData(prev => ({
      ...prev,
      photos: prev.photos.filter((_, i) => i !== index)
    }));
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            "name": "Add Property Listing - MAULUNA IMMOBILIARE",
            "description": "List your property for sale or rent in Rome with 0% commission. Add photos, details, and contact information to reach potential buyers and renters.",
            "url": "https://mauluna-immobiliare.com/add-listing"
          })
        }}
      />

      <div className="min-h-screen bg-[#F5F7FA]">
        <Header />
        
        <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <header className="text-center mb-8">
            <h1 className="text-3xl font-bold text-[#5C4B42] mb-2">Add Your Property</h1>
            <p className="text-[#8B7355]">List your property with 0% commission</p>
          </header>

          <div className="flex gap-8">
            {/* Main Form */}
            <div className="flex-1">
              {/* Progress Steps */}
              <div className="bg-white rounded-lg shadow-sm border border-[#E8E4E0] p-6 mb-6">
                <div className="flex items-center justify-between">
                  {steps.map((step, index) => (
                    <div key={step.number} className="flex items-center">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        currentStep >= step.number 
                          ? 'bg-[#D97860] text-white' 
                          : 'bg-gray-200 text-gray-500'
                      }`}>
                        <i className={step.icon}></i>
                      </div>
                      <div className="ml-3">
                        <div className="text-sm font-medium text-[#5C4B42]">{step.title}</div>
                      </div>
                      {index < steps.length - 1 && (
                        <div className={`w-16 h-0.5 mx-4 ${
                          currentStep > step.number ? 'bg-[#D97860]' : 'bg-gray-200'
                        }`}></div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Form Content */}
              <div className="bg-white rounded-lg shadow-sm border border-[#E8E4E0] p-6">
                {/* Step 1: Base Info */}
                {currentStep === 1 && (
                  <div>
                    <h2 className="text-xl font-semibold text-[#5C4B42] mb-6">Basic Information</h2>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-[#5C4B42] mb-2">Property Title</label>
                        <input
                          type="text"
                          value={listingData.title}
                          onChange={(e) => setListingData(prev => ({ ...prev, title: e.target.value }))}
                          placeholder="e.g., Beautiful apartment in Centro Storico"
                          className="w-full px-4 py-3 border border-[#E8E4E0] rounded-lg focus:ring-2 focus:ring-[#D97860] focus:border-transparent text-sm"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-[#5C4B42] mb-2">Property Type</label>
                          <select 
                            value={listingData.type}
                            onChange={(e) => setListingData(prev => ({ ...prev, type: e.target.value }))}
                            className="w-full px-4 py-3 border border-[#E8E4E0] rounded-lg focus:ring-2 focus:ring-[#D97860] focus:border-transparent text-sm pr-8"
                          >
                            <option value="">Select type</option>
                            <option value="apartment">Apartment</option>
                            <option value="villa">Villa</option>
                            <option value="penthouse">Penthouse</option>
                            <option value="studio">Studio</option>
                            <option value="loft">Loft</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-[#5C4B42] mb-2">Zone</label>
                          <select 
                            value={listingData.zone}
                            onChange={(e) => setListingData(prev => ({ ...prev, zone: e.target.value }))}
                            className="w-full px-4 py-3 border border-[#E8E4E0] rounded-lg focus:ring-2 focus:ring-[#D97860] focus:border-transparent text-sm pr-8"
                          >
                            <option value="">Select zone</option>
                            {zones.map(zone => (
                              <option key={zone} value={zone}>{zone}</option>
                            ))}
                          </select>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Step 2: Details */}
                {currentStep === 2 && (
                  <div>
                    <h2 className="text-xl font-semibold text-[#5C4B42] mb-6">Property Details</h2>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-[#5C4B42] mb-2">Price (€)</label>
                        <input
                          type="number"
                          value={listingData.price}
                          onChange={(e) => setListingData(prev => ({ ...prev, price: e.target.value }))}
                          placeholder="450000"
                          className="w-full px-4 py-3 border border-[#E8E4E0] rounded-lg focus:ring-2 focus:ring-[#D97860] focus:border-transparent text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-[#5C4B42] mb-2">Square Meters</label>
                        <input
                          type="number"
                          value={listingData.sqm}
                          onChange={(e) => setListingData(prev => ({ ...prev, sqm: e.target.value }))}
                          placeholder="85"
                          className="w-full px-4 py-3 border border-[#E8E4E0] rounded-lg focus:ring-2 focus:ring-[#D97860] focus:border-transparent text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-[#5C4B42] mb-2">Rooms (Locali)</label>
                        <select 
                          value={listingData.rooms}
                          onChange={(e) => setListingData(prev => ({ ...prev, rooms: e.target.value }))}
                          className="w-full px-4 py-3 border border-[#E8E4E0] rounded-lg focus:ring-2 focus:ring-[#D97860] focus:border-transparent text-sm pr-8"
                        >
                          <option value="">Select rooms</option>
                          <option value="1">1 locale</option>
                          <option value="2">2 locali</option>
                          <option value="3">3 locali</option>
                          <option value="4">4 locali</option>
                          <option value="5">5+ locali</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-[#5C4B42] mb-2">Bathrooms (Bagni)</label>
                        <select 
                          value={listingData.bathrooms}
                          onChange={(e) => setListingData(prev => ({ ...prev, bathrooms: e.target.value }))}
                          className="w-full px-4 py-3 border border-[#E8E4E0] rounded-lg focus:ring-2 focus:ring-[#D97860] focus:border-transparent text-sm pr-8"
                        >
                          <option value="">Select bathrooms</option>
                          <option value="1">1 bagno</option>
                          <option value="2">2 bagni</option>
                          <option value="3">3 bagni</option>
                          <option value="4">4+ bagni</option>
                        </select>
                      </div>
                    </div>
                  </div>
                )}

                {/* Step 3: Photos */}
                {currentStep === 3 && (
                  <div>
                    <h2 className="text-xl font-semibold text-[#5C4B42] mb-6">Property Photos</h2>
                    <div className="space-y-4">
                      <div className="border-2 border-dashed border-[#E8E4E0] rounded-lg p-8 text-center">
                        <i className="ri-camera-line text-4xl text-[#8B7355] mb-4"></i>
                        <p className="text-[#8B7355] mb-4">Upload at least 3 photos (max 10)</p>
                        <input
                          type="file"
                          multiple
                          accept="image/*"
                          onChange={handlePhotoUpload}
                          className="hidden"
                          id="photo-upload"
                        />
                        <label
                          htmlFor="photo-upload"
                          className="inline-block px-6 py-3 bg-[#D97860] text-white rounded-lg hover:bg-[#C86B52] transition-colors cursor-pointer"
                        >
                          Choose Photos
                        </label>
                      </div>
                      
                      {listingData.photos.length > 0 && (
                        <div className="grid grid-cols-3 gap-4">
                          {listingData.photos.map((photo, index) => (
                            <div key={index} className="relative">
                              <img
                                src={URL.createObjectURL(photo)}
                                alt={`Property photo ${index + 1}`}
                                className="w-full h-24 object-cover rounded-lg"
                              />
                              <button
                                onClick={() => removePhoto(index)}
                                className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600 cursor-pointer"
                              >
                                <i className="ri-close-line text-xs"></i>
                              </button>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Step 4: Contact */}
                {currentStep === 4 && (
                  <div>
                    <h2 className="text-xl font-semibold text-[#5C4B42] mb-6">Contact Information</h2>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-[#5C4B42] mb-2">Phone Number</label>
                        <input
                          type="tel"
                          value={listingData.contact.phone}
                          onChange={(e) => setListingData(prev => ({ 
                            ...prev, 
                            contact: { ...prev.contact, phone: e.target.value }
                          }))}
                          placeholder="+39 123 456 7890"
                          className="w-full px-4 py-3 border border-[#E8E4E0] rounded-lg focus:ring-2 focus:ring-[#D97860] focus:border-transparent text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-[#5C4B42] mb-2">Email Address</label>
                        <input
                          type="email"
                          value={listingData.contact.email}
                          onChange={(e) => setListingData(prev => ({ 
                            ...prev, 
                            contact: { ...prev.contact, email: e.target.value }
                          }))}
                          placeholder="your@email.com"
                          className="w-full px-4 py-3 border border-[#E8E4E0] rounded-lg focus:ring-2 focus:ring-[#D97860] focus:border-transparent text-sm"
                        />
                      </div>
                      <p className="text-sm text-[#8B7355]">
                        <strong>Note:</strong> At least one contact method (phone or email) is required.
                      </p>
                    </div>
                  </div>
                )}

                {/* Step 5: Preview */}
                {currentStep === 5 && (
                  <div>
                    <h2 className="text-xl font-semibold text-[#5C4B42] mb-6">Preview Your Listing</h2>
                    <div className="bg-gray-50 rounded-lg p-6">
                      <h3 className="text-lg font-semibold text-[#5C4B42] mb-4">{listingData.title}</h3>
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div><strong>Type:</strong> {listingData.type}</div>
                        <div><strong>Zone:</strong> {listingData.zone}</div>
                        <div><strong>Price:</strong> €{listingData.price}</div>
                        <div><strong>Size:</strong> {listingData.sqm} m²</div>
                        <div><strong>Rooms:</strong> {listingData.rooms}</div>
                        <div><strong>Bathrooms:</strong> {listingData.bathrooms}</div>
                      </div>
                      <div className="mt-4">
                        <strong>Photos:</strong> {listingData.photos.length} uploaded
                      </div>
                      <div className="mt-4">
                        <strong>Contact:</strong> {listingData.contact.phone || listingData.contact.email}
                      </div>
                    </div>
                    
                    <div className="mt-6">
                      <button className="w-full px-6 py-3 bg-[#D97860] text-white rounded-lg hover:bg-[#C86B52] transition-colors font-medium whitespace-nowrap cursor-pointer">
                        Publish Listing
                      </button>
                    </div>
                  </div>
                )}

                {/* Navigation Buttons */}
                <div className="flex justify-between mt-8">
                  <button
                    onClick={handlePrev}
                    disabled={currentStep === 1}
                    className={`px-6 py-3 rounded-lg font-medium whitespace-nowrap cursor-pointer ${
                      currentStep === 1
                        ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                        : 'bg-gray-200 text-[#5C4B42] hover:bg-gray-300'
                    }`}
                  >
                    Previous
                  </button>
                  
                  {currentStep < 5 && (
                    <button
                      onClick={handleNext}
                      className="px-6 py-3 bg-[#D97860] text-white rounded-lg hover:bg-[#C86B52] transition-colors font-medium whitespace-nowrap cursor-pointer"
                    >
                      Next
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Trust Box */}
            <div className="w-80">
              <div className="bg-white rounded-lg shadow-sm border border-[#E8E4E0] p-6 sticky top-8">
                <h3 className="text-lg font-semibold text-[#5C4B42] mb-4">Why Choose MAULUNA?</h3>
                <div className="space-y-4">
                  <div className="flex items-start">
                    <i className="ri-shield-check-line text-[#D97860] mt-1 mr-3"></i>
                    <div>
                      <div className="font-medium text-[#5C4B42]">0% Commission</div>
                      <div className="text-sm text-[#8B7355]">No fees, keep all your money</div>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <i className="ri-user-heart-line text-[#D97860] mt-1 mr-3"></i>
                    <div>
                      <div className="font-medium text-[#5C4B42]">Direct Contact</div>
                      <div className="text-sm text-[#8B7355]">Connect directly with buyers</div>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <i className="ri-map-pin-line text-[#D97860] mt-1 mr-3"></i>
                    <div>
                      <div className="font-medium text-[#5C4B42]">Rome Only</div>
                      <div className="text-sm text-[#8B7355]">Focused on local market</div>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <i className="ri-time-line text-[#D97860] mt-1 mr-3"></i>
                    <div>
                      <div className="font-medium text-[#5C4B42]">Quick Approval</div>
                      <div className="text-sm text-[#8B7355]">Live within 24 hours</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
}