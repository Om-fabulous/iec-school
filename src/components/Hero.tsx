"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";

const HEADLINES = [
  "Build Your Career in Artificial Intelligence & Machine Learning",
  "Learn AI Skills That Companies Actually Need",
  "Become Future-Ready With AI & Machine Learning"
];

export default function Hero() {
  const [headlineIndex, setHeadlineIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setHeadlineIndex((prev) => (prev + 1) % HEADLINES.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-24 pb-12 overflow-hidden">
      {/* Background Video */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute w-full h-full object-cover opacity-40"
        >
          <source src="https://assets.mixkit.co/videos/preview/mixkit-abstract-technology-network-connection-background-27898-large.mp4" type="video/mp4" />
        </video>
        {/* Dark overlay to ensure text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/50 to-background"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(237,32,36,0.15)_0%,transparent_100%)]"></div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full text-center">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border-red-500/30 text-red-400 text-sm font-medium mb-8"
        >
          <Sparkles className="w-4 h-4" />
          <span>Next Batch Intake Open Now</span>
        </motion.div>

        <div className="mb-8 flex justify-center">
          {HEADLINES.map((headline, idx) => (
            headlineIndex === idx && (
              <motion.h1
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="text-4xl sm:text-5xl lg:text-7xl font-bold tracking-tight leading-tight w-full"
              >
                {headline.split("Artificial Intelligence").length > 1 ? (
                  <>
                    {headline.split("Artificial Intelligence")[0]}
                    <span className="bg-gradient-to-r from-red-400 to-red-600 bg-clip-text text-transparent">Artificial Intelligence</span>
                    {headline.split("Artificial Intelligence")[1]}
                  </>
                ) : headline.split("AI").length > 1 ? (
                  <>
                    {headline.split("AI")[0]}
                    <span className="bg-gradient-to-r from-red-400 to-red-600 bg-clip-text text-transparent">AI</span>
                    {headline.split("AI")[1]}
                  </>
                ) : (
                  headline
                )}
              </motion.h1>
            )
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-lg md:text-xl text-gray-300 mb-10 max-w-2xl mx-auto leading-relaxed drop-shadow-md"
        >
          Practical, industry-oriented AI & ML training designed for students who want real-world tech careers, freelancing opportunities, and future-ready skills.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-wrap justify-center gap-4"
        >
          <button className="bg-red-600 hover:bg-red-500 text-white px-8 py-4 rounded-lg font-bold text-lg transition-all shadow-[0_0_20px_rgba(237,32,36,0.5)] hover:shadow-[0_0_30px_rgba(237,32,36,0.8)] flex items-center gap-2 group">
            Apply for Upcoming Intake
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
          <button className="glass hover:bg-white/10 px-8 py-4 rounded-lg font-bold text-lg transition-colors flex items-center gap-2">
            Book Free Career Counseling
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="mt-12 flex justify-center gap-8 text-sm text-gray-400 font-medium"
        >
          <a href="#" className="hover:text-red-400 transition-colors underline underline-offset-4 decoration-white/20">Download Course Brochure</a>
          <a href="#" className="hover:text-red-400 transition-colors underline underline-offset-4 decoration-white/20">Schedule Free Demo Class</a>
        </motion.div>

      </div>
    </section>
  );
}
