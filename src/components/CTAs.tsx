"use client";

import { Calendar, MapPin, Clock, PhoneCall, MessageCircle, ArrowRight } from "lucide-react";

export default function CTAs() {
  return (
    <section id="apply" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-red-900/10"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16">
          
          {/* Left Column - Info & Intake */}
          <div className="space-y-12">
            
            {/* Free Career Counseling CTA */}
            <div>
              <h2 className="text-3xl font-bold mb-4">
                Interested in AI but <span className="bg-gradient-to-r from-red-400 to-red-600 bg-clip-text text-transparent">Not Sure Where to Start?</span>
              </h2>
              <p className="text-gray-400 mb-6">
                Book a free counseling session and explore AI career opportunities, future job trends, course roadmap, learning pathways, and industry opportunities.
              </p>
              <div className="flex flex-wrap gap-4">
                <button className="bg-white text-black px-6 py-3 rounded-lg font-semibold hover:bg-gray-200 transition-colors flex items-center gap-2">
                  <PhoneCall className="w-4 h-4" /> Talk to a Counselor
                </button>
                <button className="bg-[#25D366] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#20bd5a] transition-colors flex items-center gap-2">
                  <MessageCircle className="w-4 h-4" /> WhatsApp Us
                </button>
              </div>
            </div>

            {/* Upcoming Intake */}
            <div className="glass p-8 rounded-2xl border-red-500/30 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-red-500/10 rounded-bl-full transition-transform group-hover:scale-110"></div>
              <h3 className="text-xl font-bold text-white mb-2">Upcoming Intake Now Open</h3>
              <p className="text-sm text-red-400 mb-6 font-medium">Limited seats available for the upcoming batch.</p>
              
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-gray-300">
                  <Calendar className="w-5 h-5 text-gray-500" />
                  <span><strong>Dates:</strong> Contact for next batch</span>
                </div>
                <div className="flex items-center gap-3 text-gray-300">
                  <Clock className="w-5 h-5 text-gray-500" />
                  <span><strong>Duration:</strong> Comprehensive Program</span>
                </div>
                <div className="flex items-center gap-3 text-gray-300">
                  <MapPin className="w-5 h-5 text-gray-500" />
                  <span><strong>Location:</strong> IEC School of Analytics</span>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column - Lead Form */}
          <div className="glass p-8 rounded-2xl border-white/10 shadow-2xl relative">
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-red-500/20 rounded-full blur-3xl"></div>
            
            <h3 className="text-2xl font-bold mb-6 text-white text-center">
              Start Your AI Learning Journey
            </h3>
            
            <form className="space-y-4 relative z-10" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-1">Full Name</label>
                <input 
                  type="text" 
                  className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-all"
                  placeholder="John Doe"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-1">Phone Number</label>
                  <input 
                    type="tel" 
                    className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-all"
                    placeholder="+977 ..."
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-1">City</label>
                  <input 
                    type="text" 
                    className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-all"
                    placeholder="Kathmandu"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-400 mb-1">Email Address</label>
                <input 
                  type="email" 
                  className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-all"
                  placeholder="john@example.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-400 mb-1">Preferred Counseling Time</label>
                <select className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-3 text-gray-300 focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-all appearance-none">
                  <option>Morning (10 AM - 12 PM)</option>
                  <option>Afternoon (1 PM - 4 PM)</option>
                  <option>Evening (4 PM - 6 PM)</option>
                </select>
              </div>

              <button className="w-full bg-red-600 hover:bg-red-500 text-white font-bold py-4 rounded-lg mt-6 flex items-center justify-center gap-2 transition-colors shadow-[0_0_20px_rgba(237,32,36,0.4)]">
                Submit Application <ArrowRight className="w-5 h-5" />
              </button>
              <p className="text-xs text-center text-gray-500 mt-4">
                By submitting this form, you agree to receive communication from IEC School of Analytics.
              </p>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
}
