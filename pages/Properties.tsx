
import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useFadeUp, useStaggerReveal } from '../animations/useAnimations';
import { PROPERTIES } from '../constants';
import PropertyCard from '../components/PropertyCard';
import CTAButton from '../components/CTAButton';
import { Phone, Filter, Search } from 'lucide-react';

const Properties: React.FC = () => {
  const navigate = useNavigate();
  const [activeFilter, setActiveFilter] = useState<'All' | 'Sales' | 'Lease' | 'Development'>('All');
  
  const headerRef = useFadeUp(0.2);
  const gridRef = useStaggerReveal('.property-item', 0.1);

  const filteredProperties = useMemo(() => {
    if (activeFilter === 'All') return PROPERTIES;
    return PROPERTIES.filter(p => p.category === activeFilter);
  }, [activeFilter]);

  const filters: ('All' | 'Sales' | 'Lease' | 'Development')[] = ['All', 'Sales', 'Lease', 'Development'];

  return (
    <div className="pt-32 pb-20 min-h-screen">
      {/* Header */}
      <section className="px-6 mb-16" ref={headerRef}>
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-serif mb-8 leading-tight">Available Properties in Abuja</h1>
          <p className="text-xl text-zinc-500 font-light leading-relaxed">
            Verified residential, commercial, and land opportunities.
          </p>
          <div className="mt-6 flex items-center justify-center space-x-2 text-zinc-400 text-sm">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            <p>Every listing is reviewed for authenticity and value.</p>
          </div>
        </div>
      </section>

      {/* Filters & Tools */}
      <section className="px-6 mb-12 sticky top-20 z-30 py-4 bg-white/80 backdrop-blur-md border-b border-zinc-100 lg:static lg:bg-transparent lg:border-none lg:backdrop-blur-none">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center space-x-2 overflow-x-auto pb-2 md:pb-0 scrollbar-hide">
            <Filter size={18} className="text-zinc-400 mr-2 flex-shrink-0" />
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-6 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap ${
                  activeFilter === filter 
                    ? 'bg-black text-white shadow-lg' 
                    : 'bg-zinc-50 text-zinc-500 hover:bg-zinc-100'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
          
          <a 
            href="tel:+2347037283250"
            className="flex items-center justify-center space-x-3 px-6 py-3 bg-zinc-900 text-white rounded-2xl hover:bg-black transition-colors md:w-auto w-full"
          >
            <Phone size={18} />
            <span className="font-medium text-sm">Direct Inquiry</span>
          </a>
        </div>
      </section>

      {/* Grid */}
      <section className="px-6 mb-32" ref={gridRef}>
        <div className="max-w-7xl mx-auto">
          {filteredProperties.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
              {filteredProperties.map((property) => (
                <div key={property.id} className="property-item">
                  <PropertyCard property={property} />
                  <div className="mt-4 flex justify-between items-center px-2">
                    <p className="text-xs text-zinc-400 uppercase tracking-widest font-semibold">{property.category}</p>
                    <button 
                      onClick={() => navigate('/schedule')}
                      className="text-sm font-bold text-black hover:text-zinc-600 transition-colors flex items-center"
                    >
                      Request Details
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="py-32 text-center bg-zinc-50 rounded-3xl border border-dashed border-zinc-200">
              <Search size={48} className="mx-auto text-zinc-300 mb-6" />
              <h3 className="text-2xl font-serif mb-2">No properties found</h3>
              <p className="text-zinc-500">Try adjusting your filters or contact us for off-market listings.</p>
            </div>
          )}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="px-6 py-32 bg-zinc-950 text-white overflow-hidden relative rounded-[3rem] mx-6">
        <div className="absolute inset-0 opacity-10">
          <img 
            src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=1200" 
            className="w-full h-full object-cover"
            alt="Real Estate Background"
          />
        </div>
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-4xl md:text-6xl font-serif mb-10 leading-tight">
            Can't find what you're looking for?
          </h2>
          <p className="text-xl text-zinc-400 mb-12 max-w-2xl mx-auto">
            Many of our most exclusive properties are held in our private portfolio.
          </p>
          <CTAButton onClick={() => navigate('/schedule')}>
            Schedule a Call to Get Full Property Details
          </CTAButton>
        </div>
      </section>
    </div>
  );
};

export default Properties;
