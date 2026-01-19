
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useFadeUp, useStaggerReveal } from '../animations/useAnimations';
import CTAButton from '../components/CTAButton';
import { Map, Home as HomeIcon, Building2, Users, TrendingUp, Key, ChevronDown } from 'lucide-react';

const Services: React.FC = () => {
  const navigate = useNavigate();
  const [activeAccordion, setActiveAccordion] = useState<number | null>(null);

  const headerRef = useFadeUp(0.2);
  const servicesRef = useStaggerReveal('.service-section', 0.2);

  const servicesDetailed = [
    {
      title: 'Large-Scale Lands & Projects',
      desc: 'Ideal for developers and institutions seeking land for estates, commercial projects, or infrastructure.',
      icon: <Map className="w-8 h-8" />
    },
    {
      title: 'Residential Properties',
      desc: 'Carefully selected homes for purchase at competitive market prices.',
      icon: <HomeIcon className="w-8 h-8" />
    },
    {
      title: 'Commercial Properties',
      desc: 'Warehouses, fuel stations, hotels, hospitals, gardens, and other income-generating assets.',
      icon: <Building2 className="w-8 h-8" />
    },
    {
      title: 'Joint Venture Partnerships',
      desc: 'Structured partnerships that align landowners and investors for mutual growth.',
      icon: <Users className="w-8 h-8" />
    },
    {
      title: 'Investment Advisory',
      desc: 'Market insights, risk assessment, and location analysis.',
      icon: <TrendingUp className="w-8 h-8" />
    },
    {
      title: 'Rentals & Property Acquisition',
      desc: 'Assistance with secure rental options and seamless acquisition processes.',
      icon: <Key className="w-8 h-8" />
    }
  ];

  return (
    <div className="pt-32 pb-20">
      {/* Header */}
      <section className="px-6 mb-24" ref={headerRef}>
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-serif mb-8">Our Real Estate Services</h1>
          <p className="text-xl text-zinc-500 leading-relaxed">
            Comprehensive property solutions tailored to Abuja’s real estate market.
          </p>
        </div>
      </section>

      {/* Services Detailed Sections */}
      <section className="px-6 py-12" ref={servicesRef}>
        <div className="max-w-5xl mx-auto space-y-6">
          {servicesDetailed.map((service, index) => (
            <div 
              key={index} 
              className="service-section bg-white border border-zinc-100 rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300"
            >
              <button 
                onClick={() => setActiveAccordion(activeAccordion === index ? null : index)}
                className="w-full flex items-center justify-between p-8 md:p-12 text-left"
              >
                <div className="flex items-center space-x-6">
                  <div className="w-16 h-16 bg-zinc-50 rounded-2xl flex items-center justify-center text-black">
                    {service.icon}
                  </div>
                  <h3 className="text-2xl md:text-3xl font-serif">{service.title}</h3>
                </div>
                <ChevronDown 
                  className={`transition-transform duration-300 ${activeAccordion === index ? 'rotate-180' : ''}`} 
                  size={24} 
                />
              </button>
              
              <div 
                className={`transition-all duration-500 ease-in-out overflow-hidden ${
                  activeAccordion === index ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                <div className="px-8 md:px-12 pb-12 pt-0 border-t border-zinc-50">
                  <p className="text-lg text-zinc-500 leading-relaxed max-w-2xl mb-8">
                    {service.desc}
                  </p>
                  <CTAButton 
                    variant="outline" 
                    className="text-sm px-6 py-3"
                    onClick={() => navigate('/schedule')}
                  >
                    Discuss This Service
                  </CTAButton>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer CTA */}
      <section className="px-6 py-32 text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-4xl font-serif mb-10">Let's Discuss Your Needs</h2>
          <CTAButton onClick={() => navigate('/schedule')}>
            Discuss Your Needs in 15 Minutes
          </CTAButton>
        </div>
      </section>
    </div>
  );
};

export default Services;
