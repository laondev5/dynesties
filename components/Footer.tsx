
import React from 'react';
import { Link } from 'react-router-dom';
import { NAV_LINKS } from '../constants';
import { Instagram, Linkedin, Twitter, MapPin, Mail, Phone } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-gray-100 pt-24 pb-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
          <div className="lg:col-span-1">
            <Link to="/" className="text-2xl font-serif font-bold tracking-tight text-slate-900 mb-6 block">
              Abuja Dynasties<span className="text-zinc-400">.</span>
            </Link>
            <p className="text-zinc-500 mb-8 leading-relaxed">
              Excellence in Abuja's luxury real estate. Providing bespoke advisory, investment management, and premium brokerage services.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="p-2 bg-zinc-50 rounded-full hover:bg-black hover:text-white transition-all">
                <Instagram size={20} />
              </a>
              <a href="#" className="p-2 bg-zinc-50 rounded-full hover:bg-black hover:text-white transition-all">
                <Linkedin size={20} />
              </a>
              <a href="#" className="p-2 bg-zinc-50 rounded-full hover:bg-black hover:text-white transition-all">
                <Twitter size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-bold uppercase tracking-widest text-xs mb-8">Navigation</h4>
            <ul className="space-y-4">
              {NAV_LINKS.map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className="text-zinc-500 hover:text-black transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold uppercase tracking-widest text-xs mb-8">Contact Us</h4>
            <ul className="space-y-6">
              <li className="flex items-start">
                <MapPin size={18} className="mr-3 text-zinc-300 mt-1" />
                <span className="text-zinc-500">Vickbalkon Towers, Utako, Abuja, Nigeria</span>
              </li>
              <li className="flex items-center">
                <Phone size={18} className="mr-3 text-zinc-300" />
                <span className="text-zinc-500">+234 703 728 3250</span>
              </li>
              <li className="flex items-center">
                <Mail size={18} className="mr-3 text-zinc-300" />
                <span className="text-zinc-500">concierge@abujadynasties.com</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold uppercase tracking-widest text-xs mb-8">Newsletter</h4>
            <p className="text-zinc-500 mb-6">Stay updated with exclusive market insights.</p>
            <div className="relative">
              <input 
                type="email" 
                placeholder="Email address"
                className="w-full bg-zinc-50 border border-zinc-100 px-5 py-4 rounded-xl focus:outline-none"
              />
              <button className="absolute right-2 top-2 bottom-2 bg-black text-white px-4 rounded-lg hover:bg-zinc-800 transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between pt-12 border-t border-gray-100 text-sm text-zinc-400">
          <p>© 2024 Abuja Dynasties. All rights reserved.</p>
          <div className="flex space-x-8 mt-4 md:mt-0">
            <a href="#" className="hover:text-black transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-black transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
