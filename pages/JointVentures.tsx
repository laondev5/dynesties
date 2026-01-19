
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useFadeUp, useStaggerReveal } from '../animations/useAnimations';
import CTAButton from '../components/CTAButton';
import { Users, LayoutDashboard, ShieldCheck, ArrowRight } from 'lucide-react';

const JointVentures: React.FC = () => {
  const navigate = useNavigate();
  const headerRef = useFadeUp(0.2);
  const stepsRef = useStaggerReveal('.step-item', 0.2);

  const sections = [
    {
      title: 'Who JV is For',
      desc: 'Landowners with prime locations seeking development capital, and investors looking for high-yield construction projects without the hurdle of land acquisition.',
      icon: <Users className="w-6 h-6" />
    },
    {
      title: 'How Partnerships are Structured',
      desc: 'We facilitate clear legal frameworks, equity sharing models, and project timelines that protect all parties involved.',
      icon: <LayoutDashboard className="w-6 h-6" />
    },
    {
      title: 'Transparency & Risk Management',
      desc: 'Full visibility on construction costs, material sourcing, and sales milestones. We ensure every JV is built on trust.',
      icon: <ShieldCheck className="w-6 h-6" />
    }
  ];

  return (
    <div className="pt-32 pb-20">
      {/* Hero */}
      <section className="px-6 mb-24" ref={headerRef}>
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-serif mb-8 leading-tight">Joint Venture Real Estate Partnerships</h1>
          <p className="text-xl text-zinc-500 font-light leading-relaxed">
            Strategic collaborations that unlock land and capital value.
          </p>
        </div>
      </section>

      {/* Steps/Section Layout */}
      <section className="px-6 py-20" ref={stepsRef}>
        <div className="max-w-5xl mx-auto space-y-12">
          {sections.map((section, i) => (
            <div key={i} className="step-item flex flex-col md:flex-row gap-8 md:gap-16 items-start p-10 md:p-16 bg-zinc-50 rounded-[2.5rem] border border-zinc-100 group hover:bg-white hover:shadow-2xl hover:shadow-zinc-200 transition-all duration-700">
              <div className="w-16 h-16 bg-white border border-zinc-100 rounded-2xl flex flex-shrink-0 items-center justify-center text-black shadow-sm group-hover:scale-110 transition-transform">
                {section.icon}
              </div>
              <div className="flex-grow">
                <div className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-400 mb-4 flex items-center">
                  Phase {i + 1} <ArrowRight size={14} className="ml-2" />
                </div>
                <h3 className="text-3xl font-serif mb-6">{section.title}</h3>
                <p className="text-xl text-zinc-500 leading-relaxed font-light">
                  {section.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Microcopy & CTA */}
      <section className="px-6 py-32 bg-white text-center">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-center space-x-8 mb-16">
            <div className="text-center">
              <p className="text-xs font-bold uppercase tracking-widest text-zinc-400">Clear Terms</p>
            </div>
            <div className="w-1 h-1 bg-zinc-200 rounded-full" />
            <div className="text-center">
              <p className="text-xs font-bold uppercase tracking-widest text-zinc-400">Shared Value</p>
            </div>
            <div className="w-1 h-1 bg-zinc-200 rounded-full" />
            <div className="text-center">
              <p className="text-xs font-bold uppercase tracking-widest text-zinc-400">Structured Growth</p>
            </div>
          </div>
          <h2 className="text-4xl font-serif mb-12">Ready to Build Something Remarkable?</h2>
          <CTAButton onClick={() => navigate('/schedule')}>
            Schedule a JV Discussion Call
          </CTAButton>
        </div>
      </section>
    </div>
  );
};

export default JointVentures;
