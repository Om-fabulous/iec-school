"use client";

import { motion } from "framer-motion";

const FEATURES = [
  {
    title: "Practical Learning Approach",
    description: "Hands-on project-based training instead of only theoretical teaching.",
    imageSrc: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=600"
  },
  {
    title: "Modern Tech Learning Environment",
    description: "Learn in a creative, technology-focused atmosphere.",
    imageSrc: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=600"
  },
  {
    title: "Industry-Oriented Skill Development",
    description: "Training aligned with modern digital industry needs.",
    imageSrc: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&q=80&w=600"
  },
  {
    title: "Mentorship & Guidance",
    description: "Learn from experienced mentors and professionals.",
    imageSrc: "https://images.unsplash.com/photo-1531497865144-0464ef8fb9a9?auto=format&fit=crop&q=80&w=600"
  },
  {
    title: "Career-Focused Education",
    description: "Programs designed to help students build real career opportunities.",
    imageSrc: "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?auto=format&fit=crop&q=80&w=600"
  }
];

export default function Features() {
  return (
    <section id="why-iec" className="py-24 relative overflow-hidden bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Why Students Choose <span className="bg-gradient-to-r from-red-400 to-red-600 bg-clip-text text-transparent">IEC</span>
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            A trusted environment built for practical learning and real-world success.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {FEATURES.map((feature, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className={`glass p-6 rounded-2xl border-white/5 relative overflow-hidden group ${
                idx === FEATURES.length - 1 ? "md:col-span-2 lg:col-span-1" : ""
              }`}
            >
              <div className="w-full h-48 mb-6 rounded-xl overflow-hidden relative bg-black/50">
                <img 
                  src={feature.imageSrc} 
                  alt={feature.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
              <p className="text-gray-400">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
