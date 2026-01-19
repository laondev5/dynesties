
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useFadeUp, useStaggerReveal } from '../animations/useAnimations';
import CTAButton from '../components/CTAButton';
import { TrendingUp, ShieldAlert, MapPin, BarChart3, Info } from 'lucide-react';

const Investment: React.FC = () => {
  const navigate = useNavigate();
  const headerRef = useFadeUp(0.2);
  const contentRef = useStaggerReveal('.insight-card', 0.15);

  const insights = [
    {
      title: 'Market Trends in Abuja',
      desc: 'Real-time analysis of price fluctuations across Gwarinpa, Maitama, and emerging districts like Idu and Lugbe.',
      icon: <TrendingUp className="w-6 h-6" />
    },
    {
      title: 'Risk vs Reward Analysis',
      desc: 'Comprehensive feasibility studies to ensure your capital is protected while maximizing ROI potential.',
      icon: <ShieldAlert className="w-6 h-6" />
    },
    {
      title: 'Emerging Locations',
      desc: 'Identify the next high-growth zones before infrastructure developments drive prices up.',
      icon: <MapPin className="w-6 h-6" />
    },
    {
      title: 'Long-term Value Planning',
      desc: 'Strategic portfolio management designed for multi-generational wealth through property assets.',
      icon: <BarChart3 className="w-6 h-6" />
    }
  ];

  return (
    <div className="pt-32 pb-20">
      {/* Hero */}
      <section className="px-6 mb-24" ref={headerRef}>
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-serif mb-8 leading-tight">Real Estate Investment Advisory</h1>
          <p className="text-xl text-zinc-500 font-light leading-relaxed">
            Make confident property decisions with market-backed insights.
          </p>
          <div className="mt-8 flex items-center justify-center space-x-3 text-zinc-400">
            <Info size={18} className="text-zinc-300" />
            <span className="italic">Good investments start with the right information.</span>
          </div>
        </div>
      </section>

      {/* Insight Grid */}
      <section className="px-6 py-20 bg-zinc-50" ref={contentRef}>
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            {insights.map((item, i) => (
              <div key={i} className="insight-card p-12 bg-white rounded-3xl border border-zinc-100 shadow-sm hover:shadow-xl transition-all duration-500 group">
                <div className="w-14 h-14 bg-zinc-50 rounded-2xl flex items-center justify-center mb-8 text-black group-hover:bg-black group-hover:text-white transition-colors duration-500">
                  {item.icon}
                </div>
                <h3 className="text-2xl font-serif mb-4">{item.title}</h3>
                <p className="text-zinc-500 leading-relaxed text-lg">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-32 text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-4xl font-serif mb-12">Navigate the Market with Precision</h2>
          <CTAButton onClick={() => navigate('/schedule')}>
            Speak to an Investment Advisor
          </CTAButton>
        </div>
      </section>
    </div>
  );
};

export default Investment;
