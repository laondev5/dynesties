
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useFadeUp, useStaggerReveal } from '../animations/useAnimations';
import CTAButton from '../components/CTAButton';
import { MapPin, Phone, Clock, ShieldCheck, TrendingUp, Users, Award } from 'lucide-react';

const About: React.FC = () => {
  const navigate = useNavigate();
  const headerRef = useFadeUp(0.2);
  const storyRef = useFadeUp(0.4);
  const valuesRef = useStaggerReveal('.value-card', 0.2);
  const contactRef = useFadeUp(0.3);

  const values = [
    { title: 'Integrity & transparency', icon: <ShieldCheck className="w-6 h-6" />, desc: 'Honest dealings in every transaction.' },
    { title: 'Market-driven decisions', icon: <TrendingUp className="w-6 h-6" />, desc: 'Data-backed insights for smart growth.' },
    { title: 'Strategic partnerships', icon: <Users className="w-6 h-6" />, desc: 'Collaborating for mutual success.' },
    { title: 'Long-term value creation', icon: <Award className="w-6 h-6" />, desc: 'Building assets that stand the test of time.' }
  ];

  return (
    <div className="pt-32 pb-20">
      {/* Hero Header */}
      <section className="px-6 mb-24" ref={headerRef}>
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-serif mb-8 leading-tight">About Abuja Dynasties</h1>
          <p className="text-xl md:text-2xl text-zinc-500 font-light leading-relaxed">
            A committed Abuja-based real estate agency focused on smart investments and long-term value.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="px-6 py-24 bg-zinc-50 border-y border-zinc-100" ref={storyRef}>
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl">
            <img 
              src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1200" 
              alt="Abuja Architecture" 
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <h2 className="text-4xl font-serif mb-8">Our Story</h2>
            <div className="space-y-6 text-lg text-zinc-600 leading-relaxed">
              <p>
                Abuja Dynasties is a professional real estate agency dedicated to helping clients buy, sell, invest, and partner strategically within Abuja’s evolving property market.
              </p>
              <p>
                We work with individuals, developers, and organizations seeking secure, well-positioned real estate opportunities. Every property we recommend is evaluated for location, potential, and value.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="px-6 py-32" ref={valuesRef}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-serif mb-4">What We Stand For</h2>
            <p className="text-zinc-500">Our core principles guide every interaction and recommendation.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((v, i) => (
              <div key={i} className="value-card p-10 bg-white border border-zinc-100 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-500">
                <div className="w-12 h-12 bg-zinc-50 rounded-xl flex items-center justify-center mb-6 text-zinc-900">
                  {v.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{v.title}</h3>
                <p className="text-zinc-500 text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Location & Contact Info */}
      <section className="px-6 py-24 bg-zinc-950 text-white overflow-hidden relative" ref={contactRef}>
        <div className="absolute top-0 right-0 w-1/2 h-full bg-zinc-900 -skew-x-12 translate-x-1/3 opacity-50" />
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid lg:grid-cols-3 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-serif mb-4">Location & Availability</h2>
              <p className="text-zinc-400">Always accessible to help you build your legacy.</p>
            </div>
            <div className="lg:col-span-2 grid md:grid-cols-3 gap-8">
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-zinc-800 rounded-lg text-zinc-400">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-bold mb-1">Office</h4>
                  <p className="text-sm text-zinc-400">Vickbalkon Towers, Utako, Abuja</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-zinc-800 rounded-lg text-zinc-400">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-bold mb-1">Call Us</h4>
                  <p className="text-sm text-zinc-400">+234 703 728 3250</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-zinc-800 rounded-lg text-zinc-400">
                  <Clock size={24} />
                </div>
                <div>
                  <h4 className="font-bold mb-1">Working Hours</h4>
                  <p className="text-sm text-zinc-400">Open 24 Hours</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 py-32 text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-serif mb-10 leading-tight">Ready to strategically invest in Abuja?</h2>
          <CTAButton onClick={() => navigate('/schedule')}>
            Schedule a Free 15-Minute Call
          </CTAButton>
        </div>
      </section>
    </div>
  );
};

export default About;
