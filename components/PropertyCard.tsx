
import React from 'react';
import { Property } from '../types';
import { MapPin, BedDouble, Bath, Maximize } from 'lucide-react';

interface PropertyCardProps {
  property: Property;
}

const PropertyCard: React.FC<PropertyCardProps> = ({ property }) => {
  return (
    <div className="group bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm transition-all duration-500 hover:shadow-xl hover:-translate-y-2">
      <div className="relative h-64 overflow-hidden">
        <img 
          src={property.image} 
          alt={property.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider text-black">
          {property.category}
        </div>
      </div>
      
      <div className="p-6">
        <h3 className="text-xl font-serif font-bold mb-1 group-hover:text-zinc-600 transition-colors">
          {property.title}
        </h3>
        <div className="flex items-center text-zinc-400 text-sm mb-4">
          <MapPin size={14} className="mr-1" />
          {property.location}
        </div>
        
        <div className="grid grid-cols-3 gap-4 mb-6 py-4 border-y border-gray-50">
          <div className="flex flex-col items-center">
            <BedDouble size={18} className="text-zinc-400 mb-1" />
            <span className="text-xs font-medium">{property.beds} Beds</span>
          </div>
          <div className="flex flex-col items-center border-x border-gray-50">
            <Bath size={18} className="text-zinc-400 mb-1" />
            <span className="text-xs font-medium">{property.baths} Baths</span>
          </div>
          <div className="flex flex-col items-center">
            <Maximize size={18} className="text-zinc-400 mb-1" />
            <span className="text-xs font-medium">{property.sqft}m²</span>
          </div>
        </div>
        
        <div className="flex items-center justify-between">
          <span className="text-lg font-bold text-black">{property.price}</span>
          <button className="text-sm font-semibold underline underline-offset-4 hover:text-zinc-500">
            View Details
          </button>
        </div>
      </div>
    </div>
  );
};

export default PropertyCard;
