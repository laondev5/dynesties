import React, { useRef } from "react";
import { useNavigate } from "react-router-dom";
import {
  useFadeUp,
  useStaggerReveal,
  useMouseFollow,
  useVideoScrub,
} from "../animations/useAnimations";
import { PROPERTIES, SERVICES } from "../constants";
import PropertyCard from "../components/PropertyCard";
import CTAButton from "../components/CTAButton";
import {
  ArrowRight,
  MapPin,
  CheckCircle2,
  Map,
  Home as HomeIcon,
  Building2,
  Users,
  TrendingUp,
  Key,
} from "lucide-react";

const Home: React.FC = () => {
  const navigate = useNavigate();
  useMouseFollow();

  const heroContainerRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useVideoScrub(videoRef, heroContainerRef);

  const heroContentRef = useFadeUp(0.2);
  const valuePropRef = useStaggerReveal(".value-item", 0.1);
  const servicesRef = useStaggerReveal(".service-card", 0.1);
  const insightRef = useFadeUp(0.3);

  const getIcon = (title: string) => {
    switch (title) {
      case "Lands & Large-Scale Projects":
        return <Map size={24} />;
      case "Residential Properties":
        return <HomeIcon size={24} />;
      case "Commercial Properties":
        return <Building2 size={24} />;
      case "Joint Venture Partnerships":
        return <Users size={24} />;
      case "Investment Advisory":
        return <TrendingUp size={24} />;
      case "Rentals & Property Acquisition":
        return <Key size={24} />;
      default:
        return <ArrowRight size={24} />;
    }
  };

  return (
    <div className="pt-0">
      {/* Hero Section */}
      <section
        ref={heroContainerRef}
        className="relative h-screen w-full flex items-center bg-black overflow-hidden"
      >
        <div className="absolute inset-0 z-0">
          <video
            ref={videoRef}
            muted
            playsInline
            className="w-full h-full object-cover opacity-50"
            src="https://res.cloudinary.com/laon/video/upload/v1768865986/Create_a_1520_202512300410_wwfjm_skfang.mp4"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
        </div>

        <div className="max-w-7xl mx-auto w-full px-6 z-10">
          <div className="max-w-3xl" ref={heroContentRef}>
            <h1 className="text-5xl md:text-8xl font-serif leading-tight text-white mb-8">
              Smart Real Estate <br />
              <span className="italic font-light text-zinc-400 text-4xl md:text-6xl block mt-2">
                Investments in Abuja
              </span>
            </h1>
            <p className="text-xl text-zinc-300 mb-10 leading-relaxed max-w-xl">
              We help individuals, investors, and developers acquire premium
              lands, homes, and commercial properties while identifying Abuja’s
              next high-growth investment locations.
            </p>
            <div className="flex flex-wrap gap-4 mb-10">
              <CTAButton onClick={() => navigate("/schedule")}>
                Schedule a Free 15-Minute Call
              </CTAButton>
              <CTAButton
                variant="outline"
                className="!border-white !text-white hover:!bg-white hover:!text-black"
                onClick={() => navigate("/properties")}
              >
                View Available Properties
              </CTAButton>
            </div>
            <div className="flex items-center space-x-6 text-zinc-400 text-xs uppercase tracking-widest font-semibold border-t border-white/10 pt-8">
              <span className="flex items-center">
                <MapPin size={14} className="mr-2 text-zinc-500" /> Vickbalkon
                Towers, Utako
              </span>
              <span>•</span>
              <span>Open 24 Hours</span>
              <span>•</span>
              <span>Abuja-Based Experts</span>
            </div>
          </div>
        </div>
      </section>

      {/* Why Abuja Dynasties */}
      <section className="py-32 bg-white relative z-20" ref={valuePropRef}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-serif mb-8">
                Why Abuja Dynasties
              </h2>
              <div className="space-y-6">
                {[
                  "Strategic land acquisition for large-scale projects",
                  "Transparent joint venture partnerships",
                  "Verified residential & commercial properties",
                  "Investment guidance based on Abuja market trends",
                  "Access to emerging high-value locations before price surges",
                ].map((item, i) => (
                  <div
                    key={i}
                    className="value-item flex items-start space-x-4"
                  >
                    <CheckCircle2
                      className="text-black mt-1 flex-shrink-0"
                      size={20}
                    />
                    <p className="text-lg text-zinc-600">{item}</p>
                  </div>
                ))}
              </div>
              <p className="mt-12 text-zinc-400 italic font-medium">
                We don’t just sell property — we help you make informed
                decisions.
              </p>
            </div>
            <div className="relative">
              <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80&w=1000"
                  alt="Modern Abuja Development"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-10 -left-10 bg-black text-white p-10 rounded-2xl hidden md:block">
                <p className="text-4xl font-serif mb-2">15+</p>
                <p className="text-xs uppercase tracking-widest font-bold text-zinc-400">
                  Years of Local Mastery
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Snapshot */}
      <section className="py-32 bg-zinc-50 relative z-20" ref={servicesRef}>
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-serif mb-16">
            Our Services
          </h2>
          <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-4 mb-16">
            {SERVICES.slice(0, 5).map((service) => (
              <div
                key={service.id}
                className="service-card group p-8 bg-white border border-zinc-100 rounded-2xl hover:shadow-xl transition-all duration-500 cursor-pointer"
                onClick={() => navigate("/services")}
              >
                <div className="w-12 h-12 bg-zinc-50 rounded-xl flex items-center justify-center mb-6 text-black group-hover:bg-black group-hover:text-white transition-all">
                  {getIcon(service.title)}
                </div>
                <h3 className="text-lg font-bold text-left mb-2 leading-tight">
                  {service.title}
                </h3>
              </div>
            ))}
          </div>
          <CTAButton variant="outline" onClick={() => navigate("/services")}>
            Explore Our Services
          </CTAButton>
        </div>
      </section>

      {/* Investment Insight Section */}
      <section
        className="py-32 bg-zinc-950 text-white relative z-20 overflow-hidden"
        ref={insightRef}
      >
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <img
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1200"
            className="w-full h-full object-cover"
            alt="City Background"
          />
        </div>
        <div className="max-w-5xl mx-auto px-6 text-center relative z-10">
          <h2 className="text-4xl md:text-6xl font-serif mb-8">
            Identifying Abuja’s Next <br />
            <span className="text-zinc-400">Gold Mine Locations</span>
          </h2>
          <p className="text-xl text-zinc-400 mb-12 max-w-2xl mx-auto leading-relaxed">
            Our market research and on-ground insights help investors discover
            areas with strong growth potential before they become saturated.
          </p>
          <CTAButton onClick={() => navigate("/schedule")}>
            Speak to an Investment Advisor
          </CTAButton>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-32 bg-white relative z-20">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-serif mb-10">
            Let’s Talk About Your Property Goals
          </h2>
          <div className="flex flex-col items-center">
            <CTAButton onClick={() => navigate("/schedule")}>
              Schedule a Free 15-Minute Call
            </CTAButton>
            <p className="mt-6 text-zinc-400 font-medium">
              No pressure. No long meetings. Just clarity.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
