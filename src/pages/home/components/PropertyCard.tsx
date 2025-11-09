
import { Link } from 'react-router-dom';

interface PropertyCardProps {
  id: string;
  title: string;
  price: string;
  location: string;
  bedrooms: number;
  bathrooms: number;
  area: number;
  image: string;
  type: 'sale' | 'rent';
}

export default function PropertyCard({ property }: PropertyCardProps) {
  const formatPrice = (price: number, forSale: boolean) => {
    if (forSale) {
      return `€${price.toLocaleString()}`;
    } else {
      return `€${price}/month`;
    }
  };

  return (
    <div 
      className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300 cursor-pointer"
      itemScope 
      itemType="https://schema.org/RealEstateListing"
    >
      <Link to={`/property/${property.id}`} className="block">
        <div className="relative">
          <img
            src={property.image}
            alt={`${property.type} for ${property.forSale ? 'sale' : 'rent'} in ${property.zone}, Rome - ${property.sqm} sqm`}
            className="w-full h-48 object-cover object-top"
            itemProp="image"
          />
          <div className="absolute top-4 left-4">
            <span 
              className={`px-3 py-1 rounded-full text-sm font-medium ${
                property.forSale 
                  ? 'bg-[#C9B8A7] text-white' 
                  : 'bg-[#D97860] text-white'
              }`}
              itemProp="category"
            >
              {property.forSale ? 'For Sale' : 'For Rent'}
            </span>
          </div>
          <div className="absolute top-4 right-4">
            <span className="bg-green-500 text-white px-2 py-1 rounded text-xs font-medium">
              {property.commission} commission
            </span>
          </div>
        </div>

        <div className="p-6">
          <div className="flex items-start justify-between mb-3">
            <div className="flex-1">
              <h3 
                className="text-lg font-semibold text-gray-900 mb-1 line-clamp-2"
                itemProp="name"
              >
                {property.title}
              </h3>
              <p 
                className="text-gray-600 text-sm flex items-center"
                itemProp="address"
                itemScope
                itemType="https://schema.org/PostalAddress"
              >
                <i className="ri-map-pin-line mr-1" aria-hidden="true"></i>
                <span itemProp="addressLocality">{property.zone}</span>, 
                <span itemProp="addressRegion">Rome</span>
              </p>
            </div>
            <div 
              className="text-right"
              itemProp="offers"
              itemScope
              itemType="https://schema.org/Offer"
            >
              <div 
                className="text-xl font-bold text-[#C9B8A7]"
                itemProp="price"
                content={property.price.toString()}
              >
                {formatPrice(property.price, property.forSale)}
              </div>
              <meta itemProp="priceCurrency" content="EUR" />
              <meta itemProp="availability" content="https://schema.org/InStock" />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4 text-sm text-gray-600 mb-4">
            <div className="flex items-center">
              <i className="ri-home-4-line mr-1 text-[#C9B8A7]" aria-hidden="true"></i>
              <span itemProp="floorSize" itemScope itemType="https://schema.org/QuantitativeValue">
                <span itemProp="value">{property.sqm}</span>
                <meta itemProp="unitCode" content="MTK" />
                m²
              </span>
            </div>
            <div className="flex items-center">
              <i className="ri-door-open-line mr-1 text-[#C9B8A7]" aria-hidden="true"></i>
              <span itemProp="numberOfRooms">{property.rooms} rooms</span>
            </div>
            <div className="flex items-center">
              <i className="ri-drop-line mr-1 text-[#C9B8A7]" aria-hidden="true"></i>
              <span itemProp="numberOfBathroomsTotal">{property.bathrooms} bath</span>
            </div>
          </div>

          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600">
              <strong>Energy:</strong> <span itemProp="energyEfficiencyRating">{property.energy}</span>
            </span>
            <span className="text-gray-600">
              <strong>Floor:</strong> {property.floor}
            </span>
            <span className="text-gray-600">
              <strong>Condition:</strong> {property.condition}
            </span>
          </div>

          {/* Hidden structured data */}
          <div style={{ display: 'none' }}>
            <span itemProp="description">
              {property.type} in {property.zone}, Rome - {property.sqm} sqm, {property.rooms} rooms, {property.bathrooms} bathrooms, {property.condition} condition, Energy class {property.energy}
            </span>
            <span itemProp="url">https://mauluna-immobiliare.com/property/{property.id}</span>
          </div>
        </div>
      </Link>
    </div>
  );
}
