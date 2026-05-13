"use client";

import { motion } from "framer-motion";

const HIGHLIGHTS = [
  {
    title: "Future-Proof Career Skills",
    description: "Learn technologies shaping the future job market.",
    imageSrc: "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?auto=format&fit=crop&q=80&w=600"
  },
  {
    title: "Practical Industry Projects",
    description: "Build real-world projects and practical portfolios.",
    imageSrc: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=600"
  },
  {
    title: "Career-Oriented Learning",
    description: "Focus on employability, freelancing, and career growth.",
    imageSrc: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=600"
  },
  {
    title: "Industry-Relevant Curriculum",
    description: "Learn modern tools and technologies used in real businesses.",
    imageSrc: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=600"
  }
];

export default function WhyAI() {
  return (
    <section id="why-ai" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Why Learn <span className="bg-gradient-to-r from-red-400 to-red-600 bg-clip-text text-transparent">AI & Machine Learning?</span>
          </h2>
          <p className="text-lg text-gray-400 max-w-3xl mx-auto leading-relaxed">
            Artificial Intelligence is transforming industries across the world — from business and healthcare to marketing, automation, finance, design, and technology. Students with AI skills are becoming some of the most in-demand professionals globally. At IEC School of Analytics, students learn practical AI & ML skills designed for modern career opportunities.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {HIGHLIGHTS.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass p-6 rounded-2xl hover:bg-white/[0.02] transition-colors group relative overflow-hidden"
            >
              <div className="w-full h-40 mb-6 rounded-xl overflow-hidden relative bg-black/50">
                <img
                  src={item.imageSrc}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-white">{item.title}</h3>
              <p className="text-gray-400 leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
