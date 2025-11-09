
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../../../components/base/Button';
import Input from '../../../components/base/Input';
import { romeZones } from '../../../mocks/properties';

export default function HeroSection() {
  const navigate = useNavigate();
  const [selectedAction, setSelectedAction] = useState<'rent' | 'buy' | null>(null);
  const [searchData, setSearchData] = useState({
    location: '',
    mainCategory: '',
    subCategory: ''
  });

  const propertyCategories = {
    'Residenziale': {
      'Appartamento': [
        'Monolocale',
        'Bilocale', 
        'Trilocale',
        'Quadrilocale',
        '5 locali o più / Loft'
      ],
      'Attico / Mansarda': [],
      'Casa indipendente': [],
      'Villetta a schiera': [],
      'Villa / Villino': [],
      'Rustico / Casale': []
    },
    'Commerciale / Professionale': {
      'Ufficio / Studio professionale': [],
      'Negozio / Locale commerciale': [],
      'Laboratorio / Showroom': [],
      'Capannone / Magazzino / Deposito': [],
      'Attività / Licenza commerciale': [
        'Bar',
        'Ristorante', 
        'Parrucchiere',
        'Palestra'
      ]
    },
    'Terreni': {
      'Terreno edificabile': [],
      'Terreno agricolo': []
    },
    'Box / Garage / Posto auto': {
      'Box singolo': [],
      'Box doppio': [],
      'Posto auto / moto': []
    },
    'Nuove Costruzioni': {
      'Residenziali': [],
      'Commerciali': []
    }
  };

  // Get 8 featured zones for quick browse
  const featuredZones = romeZones.slice(0, 8);

  const handleActionClick = (action: 'rent' | 'buy') => {
    setSelectedAction(action);
  };

  const handleAddProperty = () => {
    navigate('/add-listing');
  };

  const handleMainCategoryChange = (category: string) => {
    setSearchData({
      ...searchData,
      mainCategory: category,
      subCategory: '' // Reset subcategory when main category changes
    });
  };

  const handleSearch = (e?: React.FormEvent) => {
    if (e) {
      e.preventDefault();
    }
    
    if (!selectedAction) return;
    
    // Build search URL with parameters
    const params = new URLSearchParams();
    params.set('type', selectedAction);
    
    if (searchData.location.trim()) {
      params.set('location', searchData.location.trim());
    }
    
    if (searchData.mainCategory) {
      params.set('mainCategory', searchData.mainCategory);
    }
    
    if (searchData.subCategory) {
      params.set('subCategory', searchData.subCategory);
    }
    
    navigate(`/search-results?${params.toString()}`);
  };

  const handleZoneClick = (zone: string) => {
    if (!selectedAction) return;
    
    // Navigate to search results with zone filter
    const params = new URLSearchParams();
    params.set('type', selectedAction);
    params.set('zone', zone);
    
    navigate(`/search-results?${params.toString()}`);
  };

  const getSubCategories = () => {
    if (!searchData.mainCategory) return [];
    return Object.keys(propertyCategories[searchData.mainCategory as keyof typeof propertyCategories] || {});
  };

  const getSubSubCategories = () => {
    if (!searchData.mainCategory || !searchData.subCategory) return [];
    const mainCat = propertyCategories[searchData.mainCategory as keyof typeof propertyCategories];
    if (!mainCat) return [];
    return mainCat[searchData.subCategory as keyof typeof mainCat] || [];
  };

  return (
    <section 
      className="relative min-h-[600px] flex items-center justify-center bg-cover bg-center"
      style={{
        backgroundImage: `linear-gradient(rgba(61, 40, 23, 0.25), rgba(61, 40, 23, 0.25)), url('https://readdy.ai/api/search-image?query=Elegant%20luxury%20apartment%20interior%20in%20Rome%20with%20classical%20architecture%20features%2C%20high%20ceilings%2C%20marble%20floors%2C%20and%20warm%20natural%20lighting%20streaming%20through%20large%20windows%2C%20sophisticated%20Italian%20design%20with%20neutral%20warm%20tones%2C%20minimalist%20modern%20furniture%2C%20creating%20an%20inviting%20atmosphere%20perfect%20for%20real%20estate%20photography&width=1200&height=600&seq=hero-bg-1&orientation=landscape')`
      }}
      aria-labelledby="hero-heading"
    >
      {/* Structured Data for Property Search */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SearchAction",
            "target": {
              "@type": "EntryPoint",
              "urlTemplate": "https://mauluna-immobiliare.com/properties?action={action}&location={location}&type={type}",
              "actionPlatform": [
                "http://schema.org/DesktopWebPlatform",
                "http://schema.org/MobileWebPlatform"
              ]
            },
            "query-input": [
              "required name=action description=Choose rent or buy",
              "required name=location description=Location in Rome",
              "required name=type description=Property type"
            ],
            "object": {
              "@type": "RealEstateListing",
              "name": "Rome Real Estate Search",
              "description": "Search for apartments, houses, and villas for sale or rent in Rome"
            }
          })
        }}
      />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 id="hero-heading" className="text-4xl md:text-6xl font-bold text-white mb-8 leading-tight">
          Find Your Perfect Home<br />
          <span className="text-[#D97860]">in Rome</span>
        </h1>
        
        <p className="text-xl text-white mb-12 max-w-2xl mx-auto">
          Discover premium properties directly from owners with 0% commission
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8" role="group" aria-label="Property actions">
          <Button
            variant="primary"
            size="lg"
            onClick={handleAddProperty}
            className="min-w-[140px] whitespace-nowrap"
            aria-label="Add your property to our listings"
          >
            Aggiungi
          </Button>
          <Button
            variant="cta"
            size="lg"
            onClick={() => handleActionClick('rent')}
            className={`min-w-[140px] whitespace-nowrap ${selectedAction === 'rent' ? 'ring-2 ring-white' : ''}`}
            aria-label="Search for rental properties in Rome"
            aria-pressed={selectedAction === 'rent'}
          >
            Affitta
          </Button>
          <Button
            variant="cta"
            size="lg"
            onClick={() => handleActionClick('buy')}
            className={`min-w-[140px] whitespace-nowrap ${selectedAction === 'buy' ? 'ring-2 ring-white' : ''}`}
            aria-label="Search for properties to buy in Rome"
            aria-pressed={selectedAction === 'buy'}
          >
            Acquista
          </Button>
        </div>

        {/* Search Bar - appears when action is selected */}
        {selectedAction && (
          <div className="space-y-6 animate-in slide-in-from-top-4 duration-300">
            {/* Search Bar */}
            <div className="bg-white/95 backdrop-blur-sm rounded-xl p-6 shadow-lg">
              <form onSubmit={handleSearch} role="search" aria-label={`Search for properties to ${selectedAction === 'rent' ? 'rent' : 'buy'} in Rome`}>
                <div className="flex flex-col lg:flex-row gap-4 items-end">
                  <div className="flex-1">
                    <label htmlFor="location-search" className="sr-only">
                      Location in Rome
                    </label>
                    <Input
                      id="location-search"
                      placeholder="Where in Rome"
                      value={searchData.location}
                      onChange={(e) => setSearchData({ ...searchData, location: e.target.value })}
                      className="text-[#3D2817]"
                      aria-describedby="location-help"
                    />
                    <div id="location-help" className="sr-only">
                      Enter a neighborhood, zone, or area in Rome
                    </div>
                  </div>
                  
                  {/* Main Category Dropdown */}
                  <div className="flex-1">
                    <label htmlFor="main-category" className="sr-only">
                      Property Category
                    </label>
                    <select
                      id="main-category"
                      value={searchData.mainCategory}
                      onChange={(e) => handleMainCategoryChange(e.target.value)}
                      className="w-full px-3 py-2 pr-8 border border-[#E8E4E0] rounded-lg bg-white text-[#3D2817] focus:border-[#D97860] focus:ring-2 focus:ring-[#D97860]/20 transition-colors"
                      aria-describedby="category-help"
                    >
                      <option value="">Tutte le categorie</option>
                      {Object.keys(propertyCategories).map((category) => (
                        <option key={category} value={category}>
                          {category}
                        </option>
                      ))}
                    </select>
                    <div id="category-help" className="sr-only">
                      Choose the main property category
                    </div>
                  </div>

                  {/* Sub Category Dropdown */}
                  {searchData.mainCategory && getSubCategories().length > 0 && (
                    <div className="flex-1">
                      <label htmlFor="sub-category" className="sr-only">
                        Property Type
                      </label>
                      <select
                        id="sub-category"
                        value={searchData.subCategory}
                        onChange={(e) => setSearchData({ ...searchData, subCategory: e.target.value })}
                        className="w-full px-3 py-2 pr-8 border border-[#E8E4E0] rounded-lg bg-white text-[#3D2817] focus:border-[#D97860] focus:ring-2 focus:ring-[#D97860]/20 transition-colors"
                        aria-describedby="type-help"
                      >
                        <option value="">Tutti i tipi</option>
                        {getSubCategories().map((subCategory) => (
                          <option key={subCategory} value={subCategory}>
                            {subCategory}
                          </option>
                        ))}
                      </select>
                      <div id="type-help" className="sr-only">
                        Choose the specific property type
                      </div>
                    </div>
                  )}

                  {/* Sub-Sub Category Dropdown for Appartamento */}
                  {searchData.subCategory && getSubSubCategories().length > 0 && (
                    <div className="flex-1">
                      <label htmlFor="sub-sub-category" className="sr-only">
                        Room Configuration
                      </label>
                      <select
                        id="sub-sub-category"
                        className="w-full px-3 py-2 pr-8 border border-[#E8E4E0] rounded-lg bg-white text-[#3D2817] focus:border-[#D97860] focus:ring-2 focus:ring-[#D97860]/20 transition-colors"
                        aria-describedby="rooms-help"
                      >
                        <option value="">Tutti</option>
                        {getSubSubCategories().map((subSubCategory) => (
                          <option key={subSubCategory} value={subSubCategory}>
                            {subSubCategory}
                          </option>
                        ))}
                      </select>
                      <div id="rooms-help" className="sr-only">
                        Choose the room configuration
                      </div>
                    </div>
                  )}

                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    className="whitespace-nowrap"
                    aria-label={`Search for properties to ${selectedAction} in ${searchData.location || 'Rome'}`}
                  >
                    <i className="ri-search-line mr-2" aria-hidden="true"></i>
                    Search
                  </Button>
                </div>
              </form>
            </div>

            {/* Quick Browse Zones */}
            <div className="bg-white/95 backdrop-blur-sm rounded-xl p-6 shadow-lg">
              <h3 className="text-lg font-semibold text-[#3D2817] mb-4 text-center">
                Quick Browse by Zone
              </h3>
              <nav aria-label="Browse properties by Rome zones">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3" role="list">
                  {featuredZones.map((zone) => (
                    <button
                      key={zone}
                      onClick={() => handleZoneClick(zone)}
                      className="bg-[#F9F6F3] hover:bg-[#C9A876] hover:text-white text-[#3D2817] px-4 py-3 rounded-lg font-medium transition-all duration-200 text-sm whitespace-nowrap cursor-pointer border border-[#E8E4E0] hover:border-[#C9A876]"
                      aria-label={`Browse ${selectedAction === 'rent' ? 'rental' : 'sale'} properties in ${zone}, Rome`}
                      role="listitem"
                    >
                      {zone}
                    </button>
                  ))}
                </div>
              </nav>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
