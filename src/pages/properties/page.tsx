
import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import Header from '../../components/feature/Header';
import Footer from '../../components/feature/Footer';
import PropertyCard from '../home/components/PropertyCard';
import Select from '../../components/base/Select';
import { featuredProperties, romeZones, propertyTypes } from '../../mocks/properties';

export default function PropertiesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [filters, setFilters] = useState({
    type: searchParams.get('type') || '',
    zone: searchParams.get('zone') || '',
    propertyType: searchParams.get('propertyType') || '',
    minPrice: searchParams.get('minPrice') || '',
    maxPrice: searchParams.get('maxPrice') || '',
    minSqm: '',
    maxSqm: '',
    rooms: '',
    condition: ''
  });
  const [sortBy, setSortBy] = useState('newest');
  const [filteredProperties, setFilteredProperties] = useState(featuredProperties);

  useEffect(() => {
    let filtered = [...featuredProperties];

    // Apply filters
    if (filters.type) {
      filtered = filtered.filter(p =>
        filters.type === 'buy' ? p.forSale : !p.forSale
      );
    }
    if (filters.zone) {
      filtered = filtered.filter(p => p.zone === filters.zone);
    }
    if (filters.propertyType) {
      filtered = filtered.filter(p => p.type === filters.propertyType);
    }
    if (filters.minPrice) {
      filtered = filtered.filter(p => p.price >= parseInt(filters.minPrice));
    }
    if (filters.maxPrice) {
      filtered = filtered.filter(p => p.price <= parseInt(filters.maxPrice));
    }
    if (filters.minSqm) {
      filtered = filtered.filter(p => p.sqm >= parseInt(filters.minSqm));
    }
    if (filters.maxSqm) {
      filtered = filtered.filter(p => p.sqm <= parseInt(filters.maxSqm));
    }
    if (filters.rooms) {
      filtered = filtered.filter(p => p.rooms >= parseInt(filters.rooms));
    }
    if (filters.condition) {
      filtered = filtered.filter(p => p.condition === filters.condition);
    }

    // Apply sorting
    if (sortBy === 'price-low') {
      filtered.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high') {
      filtered.sort((a, b) => b.price - a.price);
    } else {
      filtered.sort((a, b) => b.id - a.id); // newest first
    }

    setFilteredProperties(filtered);

    // Update URL
    const params = new URLSearchParams();
    Object.entries(filters).forEach(([key, value]) => {
      if (value) params.set(key, value);
    });
    setSearchParams(params);
  }, [filters, sortBy, setSearchParams]);

  const updateFilter = (key: string, value: string) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const clearFilters = () => {
    setFilters({
      type: '',
      zone: '',
      propertyType: '',
      minPrice: '',
      maxPrice: '',
      minSqm: '',
      maxSqm: '',
      rooms: '',
      condition: ''
    });
  };

  const zoneOptions = romeZones.map(zone => ({ value: zone, label: zone }));
  const typeOptions = propertyTypes.map(type => ({ value: type, label: type }));
  const conditionOptions = [
    { value: 'New', label: 'New' },
    { value: 'Excellent', label: 'Excellent' },
    { value: 'Good', label: 'Good' },
    { value: 'Renovated', label: 'Renovated' },
    { value: 'Restored', label: 'Restored' }
  ];

  return (
    <div className="min-h-screen bg-[#FAF7F2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-[#3D2817] mb-4">Properties in Rome</h1>
          <p className="text-[#5C4B42]">Find your perfect home from our collection of premium properties</p>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl p-6 shadow-sm mb-8" style={{ boxShadow: 'rgba(61, 40, 23, 0.08) 0px 4px 12px' }}>
          <div className="lg:w-80 flex-shrink-0">
            <div className="bg-white rounded-xl shadow-md p-6 sticky top-8">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-gray-900">Filters</h3>
                <button
                  onClick={clearFilters}
                  className="text-sm text-[#C9B8A7] hover:text-[#B8A596] cursor-pointer"
                >
                  Clear all
                </button>
              </div>

              <div className="space-y-6">
                {/* Type */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Type</label>
                  <div className="flex bg-gray-100 rounded-lg p-1">
                    <button
                      onClick={() => updateFilter('type', 'buy')}
                      className={`flex-1 px-3 py-2 rounded-md text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
                        filters.type === 'buy'
                          ? 'bg-[#C9B8A7] text-white'
                          : 'text-gray-600 hover:text-gray-800'
                      }`}
                    >
                      Buy
                    </button>
                    <button
                      onClick={() => updateFilter('type', 'rent')}
                      className={`flex-1 px-3 py-2 rounded-md text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
                        filters.type === 'rent'
                          ? 'bg-[#C9B8A7] text-white'
                          : 'text-gray-600 hover:text-gray-800'
                      }`}
                    >
                      Rent
                    </button>
                  </div>
                </div>

                {/* Zone */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Zone</label>
                  <Select
                    options={zoneOptions}
                    placeholder="Any zone"
                    value={filters.zone}
                    onChange={(value) => updateFilter('zone', value)}
                  />
                </div>

                {/* Property Type */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Property Type</label>
                  <Select
                    options={typeOptions}
                    placeholder="Any type"
                    value={filters.propertyType}
                    onChange={(value) => updateFilter('propertyType', value)}
                  />
                </div>

                {/* Price Range */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Price Range (€)</label>
                  <div className="flex space-x-2">
                    <input
                      type="number"
                      placeholder="Min"
                      value={filters.minPrice}
                      onChange={(e) => updateFilter('minPrice', e.target.value)}
                      className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C9B8A7] focus:border-transparent"
                    />
                    <input
                      type="number"
                      placeholder="Max"
                      value={filters.maxPrice}
                      onChange={(e) => updateFilter('maxPrice', e.target.value)}
                      className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C9B8A7] focus:border-transparent"
                    />
                  </div>
                </div>

                {/* Square Meters */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Square Meters</label>
                  <div className="flex space-x-2">
                    <input
                      type="number"
                      placeholder="Min"
                      value={filters.minSqm}
                      onChange={(e) => updateFilter('minSqm', e.target.value)}
                      className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C9B8A7] focus:border-transparent"
                    />
                    <input
                      type="number"
                      placeholder="Max"
                      value={filters.maxSqm}
                      onChange={(e) => updateFilter('maxSqm', e.target.value)}
                      className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C9B8A7] focus:border-transparent"
                    />
                  </div>
                </div>

                {/* Rooms */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Min Rooms</label>
                  <Select
                    options={[
                      { value: '1', label: '1+' },
                      { value: '2', label: '2+' },
                      { value: '3', label: '3+' },
                      { value: '4', label: '4+' },
                      { value: '5', label: '5+' }
                    ]}
                    placeholder="Any"
                    value={filters.rooms}
                    onChange={(value) => updateFilter('rooms', value)}
                  />
                </div>

                {/* Condition */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Condition</label>
                  <Select
                    options={conditionOptions}
                    placeholder="Any condition"
                    value={filters.condition}
                    onChange={(value) => updateFilter('condition', value)}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Properties Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" data-product-shop>
          <div className="flex-1">
            {/* Sort Controls */}
            <div className="flex items-center justify-between mb-6">
              <p className="text-gray-600">
                Showing {filteredProperties.length} of {featuredProperties.length} properties
              </p>
              <Select
                options={[
                  { value: 'newest', label: 'Newest First' },
                  { value: 'price-low', label: 'Price: Low to High' },
                  { value: 'price-high', label: 'Price: High to Low' }
                ]}
                value={sortBy}
                onChange={setSortBy}
                className="w-48"
              />
            </div>

            {/* Properties Grid */}
            {filteredProperties.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredProperties.map((property) => (
                  <PropertyCard key={property.id} property={property} />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <i className="ri-home-4-line text-6xl text-gray-300 mb-4"></i>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">No properties found</h3>
                <p className="text-gray-600 mb-4">Try adjusting your filters to see more results</p>
                <button
                  onClick={clearFilters}
                  className="px-6 py-2 bg-[#C9B8A7] text-white rounded-lg hover:bg-[#B8A596] transition-colors cursor-pointer whitespace-nowrap"
                >
                  Clear Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
