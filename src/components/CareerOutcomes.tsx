"use client";

import { ChevronRight } from "lucide-react";
import { motion } from "framer-motion";

const CAREERS = [
  "AI Assistant Specialist",
  "Junior Machine Learning Developer",
  "Data Analyst",
  "AI Content Automation Specialist",
  "Prompt Engineer",
  "Automation Consultant",
  "Freelance AI Specialist",
  "Business Intelligence Assistant",
  "AI Research Support Roles"
];

export default function CareerOutcomes() {
  return (
    <section id="career" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Career Opportunities <span className="bg-gradient-to-r from-red-400 to-red-600 bg-clip-text text-transparent">After This Program</span>
          </h2>
          <p className="text-lg text-gray-400 max-w-3xl mx-auto leading-relaxed">
            AI is no longer the future — it's already transforming industries. Students with practical AI skills will have a major advantage in the modern job market.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {CAREERS.map((career, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="glass p-6 rounded-xl hover:-translate-y-1 transition-all duration-300 hover:shadow-[0_10px_30px_rgba(237,32,36,0.2)] border-white/5"
            >
              <div className="flex items-center justify-between">
                <span className="font-semibold text-white">{career}</span>
                <ChevronRight className="w-5 h-5 text-red-500 opacity-50" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
