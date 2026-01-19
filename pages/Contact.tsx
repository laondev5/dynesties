
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useFadeUp } from '../animations/useAnimations';
import CTAButton from '../components/CTAButton';
import { MapPin, Phone, Clock, Mail, MessageSquare } from 'lucide-react';

const Contact: React.FC = () => {
  const navigate = useNavigate();
  const headerRef = useFadeUp(0.2);
  const infoRef = useFadeUp(0.4);

  const contactDetails = [
    {
      icon: <MapPin className="w-6 h-6" />,
      label: 'Visit Us',
      value: 'Vickbalkon Towers, Utako, Abuja 900108',
      link: 'https://maps.google.com/?q=Vickbalkon+Towers+Utako+Abuja',
    },
    {
      icon: <Phone className="w-6 h-6" />,
      label: 'Call Us',
      value: '+234 703 728 3250',
      link: 'tel:+2347037283250',
    },
    {
      icon: <Clock className="w-6 h-6" />,
      label: 'Availability',
      value: 'Open 24 Hours',
      link: null,
    },
    {
      icon: <Mail className="w-6 h-6" />,
      label: 'Email',
      value: 'concierge@abujadynasties.com',
      link: 'mailto:concierge@abujadynasties.com',
    },
  ];

  return (
    <div className="pt-32 pb-20 min-h-screen bg-white">
      {/* Hero Header */}
      <section className="px-6 mb-24" ref={headerRef}>
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-serif mb-8 leading-tight">Contact Abuja Dynasties</h1>
          <p className="text-xl text-zinc-500 font-light leading-relaxed">
            We’re available whenever you’re ready.
          </p>
        </div>
      </section>

      {/* Info Cards */}
      <section className="px-6 mb-32" ref={infoRef}>
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {contactDetails.map((item, i) => (
            <div 
              key={i} 
              className="p-10 bg-zinc-50 rounded-[2rem] border border-zinc-100 hover:bg-white hover:shadow-2xl hover:shadow-zinc-200 transition-all duration-500 group"
            >
              <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center mb-8 text-black shadow-sm group-hover:bg-black group-hover:text-white transition-colors duration-500">
                {item.icon}
              </div>
              <h3 className="text-sm font-bold uppercase tracking-widest text-zinc-400 mb-2">{item.label}</h3>
              {item.link ? (
                <a 
                  href={item.link} 
                  target={item.link.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  className="text-lg font-medium text-black hover:text-zinc-600 transition-colors leading-tight block"
                >
                  {item.value}
                </a>
              ) : (
                <p className="text-lg font-medium text-black leading-tight">{item.value}</p>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Map Placeholder / Visual Element */}
      <section className="px-6 mb-32">
        <div className="max-w-7xl mx-auto h-[400px] md:h-[600px] bg-zinc-100 rounded-[3rem] overflow-hidden relative grayscale hover:grayscale-0 transition-all duration-1000 border border-zinc-200">
          <img 
            src="https://images.unsplash.com/photo-1526772662000-3f88f10405ff?auto=format&fit=crop&q=80&w=1600" 
            alt="Abuja Aerial View"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/10" />
          <div className="absolute bottom-10 left-10 bg-white p-6 rounded-2xl shadow-2xl flex items-center space-x-4">
            <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center text-white">
              <MapPin size={24} />
            </div>
            <div>
              <p className="font-bold">Our Headquarters</p>
              <p className="text-sm text-zinc-500">Utako, Abuja</p>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="px-6 py-20 bg-zinc-50 rounded-[3rem] mx-6">
        <div className="max-w-4xl mx-auto text-center">
          <MessageSquare className="w-12 h-12 mx-auto text-zinc-300 mb-8" />
          <h2 className="text-4xl md:text-5xl font-serif mb-12">Looking for a deeper conversation?</h2>
          <CTAButton onClick={() => navigate('/schedule')}>
            Schedule a Free 15-Minute Call
          </CTAButton>
          <p className="mt-8 text-zinc-400 font-medium tracking-wide text-sm uppercase">Quick. Direct. Informative.</p>
        </div>
      </section>
    </div>
  );
};

export default Contact;
