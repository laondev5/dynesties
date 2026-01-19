
import React, { useState } from 'react';
import { useFadeUp } from '../animations/useAnimations';
import CTAButton from '../components/CTAButton';
import { CheckCircle2, Calendar, Clock, Phone, Mail } from 'lucide-react';

const ScheduleCall: React.FC = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    interest: 'Sales',
    dateTime: '',
    message: '',
  });

  const headerRef = useFadeUp(0.2);
  const formRef = useFadeUp(0.4);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call
    setIsSubmitted(true);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen pt-40 pb-20 px-6 flex flex-col items-center justify-center text-center">
        <div className="w-24 h-24 bg-green-50 text-green-500 rounded-full flex items-center justify-center mb-8">
          <CheckCircle2 size={48} />
        </div>
        <h1 className="text-4xl md:text-5xl font-serif mb-6">Appointment Requested!</h1>
        <p className="text-xl text-zinc-500 max-w-md mb-12">
          Thank you for reaching out. One of our consultants will confirm your 15-minute call shortly.
        </p>
        <CTAButton onClick={() => window.location.hash = '/'}>Return Home</CTAButton>
      </div>
    );
  }

  return (
    <div className="pt-40 pb-20 px-6 min-h-screen bg-zinc-50">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-5 gap-16">
        <div className="lg:col-span-2" ref={headerRef}>
          <h1 className="text-5xl font-serif mb-8">Schedule a Free <br />15-Minute Call</h1>
          <p className="text-xl text-zinc-500 mb-12 leading-relaxed">
            Let's discuss your real estate objectives. Whether you're looking to acquire, invest, or partner, our specialists are ready to provide expert insights.
          </p>
          
          <div className="space-y-8">
            <div className="flex items-start">
              <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center mr-4 text-zinc-400">
                <Calendar size={20} />
              </div>
              <div>
                <h4 className="font-bold">Flexible Timing</h4>
                <p className="text-zinc-500">Book at your convenience.</p>
              </div>
            </div>
            <div className="flex items-start">
              <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center mr-4 text-zinc-400">
                <Clock size={20} />
              </div>
              <div>
                <h4 className="font-bold">15-Minute Intro</h4>
                <p className="text-zinc-500">Quick, efficient, and informative.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-3" ref={formRef}>
          <form 
            onSubmit={handleSubmit}
            className="bg-white p-10 rounded-3xl shadow-xl shadow-zinc-200/50 border border-zinc-100"
          >
            <div className="grid md:grid-cols-2 gap-8 mb-8">
              <div className="space-y-2">
                <label className="text-sm font-bold uppercase tracking-wider text-zinc-400">Full Name</label>
                <input 
                  required
                  type="text" 
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="John Doe"
                  className="w-full px-5 py-4 bg-zinc-50 border border-zinc-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-black/5 transition-all"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold uppercase tracking-wider text-zinc-400">Email Address</label>
                <input 
                  required
                  type="email" 
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="john@example.com"
                  className="w-full px-5 py-4 bg-zinc-50 border border-zinc-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-black/5 transition-all"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-8 mb-8">
              <div className="space-y-2">
                <label className="text-sm font-bold uppercase tracking-wider text-zinc-400">Phone Number</label>
                <input 
                  required
                  type="tel" 
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+234 800 000 0000"
                  className="w-full px-5 py-4 bg-zinc-50 border border-zinc-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-black/5 transition-all"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold uppercase tracking-wider text-zinc-400">Area of Interest</label>
                <select 
                  name="interest"
                  value={formData.interest}
                  onChange={handleChange}
                  className="w-full px-5 py-4 bg-zinc-50 border border-zinc-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-black/5 transition-all appearance-none"
                >
                  <option value="Sales">Buying a Property</option>
                  <option value="Lease">Leasing / Rental</option>
                  <option value="Investment">Investment Advisory</option>
                  <option value="JV">Joint Venture Partnership</option>
                </select>
              </div>
            </div>

            <div className="space-y-2 mb-8">
              <label className="text-sm font-bold uppercase tracking-wider text-zinc-400">Preferred Date & Time</label>
              <input 
                required
                type="datetime-local" 
                name="dateTime"
                value={formData.dateTime}
                onChange={handleChange}
                className="w-full px-5 py-4 bg-zinc-50 border border-zinc-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-black/5 transition-all"
              />
            </div>

            <div className="space-y-2 mb-10">
              <label className="text-sm font-bold uppercase tracking-wider text-zinc-400">Message (Optional)</label>
              <textarea 
                rows={4}
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell us a bit about what you are looking for..."
                className="w-full px-5 py-4 bg-zinc-50 border border-zinc-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-black/5 transition-all resize-none"
              />
            </div>

            <CTAButton className="w-full py-5">
              Request Appointment
            </CTAButton>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ScheduleCall;
