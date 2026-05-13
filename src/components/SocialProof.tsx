"use client";

import { useState } from "react";
import { Star, Play } from "lucide-react";
import { motion } from "framer-motion";

export default function SocialProof() {
  const [muted, setMuted] = useState(true);

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_center,rgba(237,32,36,0.1)_0%,transparent_70%)]"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Student Projects & <span className="bg-gradient-to-r from-red-400 to-red-600 bg-clip-text text-transparent">Learning Experience</span>
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            See what our students are building and hear about their journey.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          {/* Project Showcase Video */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass rounded-2xl overflow-hidden border-white/10 group relative min-h-[350px]"
          >
            <iframe
  src={`https://www.youtube.com/embed/UXubDkwddeY?autoplay=1&mute=${muted ? 1 : 0}&controls=0&loop=1&playlist=UXubDkwddeY&modestbranding=1&showinfo=0`}
  className="absolute inset-0 w-full h-full object-cover pointer-events-none"
  allow="autoplay; encrypted-media"
  title="Real-time Sentiment Engine Video"
></iframe>
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent"></div>

            <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between">
              <div>
                <h4 className="font-semibold text-white text-lg drop-shadow-md">Real-time Sentiment Engine</h4>
                <p className="text-sm text-gray-300">Built by Batch 4 Student</p>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => setMuted(!muted)}
                  className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-white hover:scale-110 transition-transform"
                >
                  {muted ? "🔇" : "🔊"}
                </button>
                <a
                  href="https://youtu.be/UXubDkwddeY"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-red-600 flex items-center justify-center text-white hover:scale-110 transition-transform"
                >
                  <Play className="w-5 h-5" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Testimonials */}
          <div className="flex flex-col gap-4">
            {[1, 2].map((item, idx) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.2 }}
                className="glass p-6 rounded-2xl border-white/5 flex-1 flex flex-col justify-center"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-red-400 text-red-400" />
                  ))}
                </div>
                <p className="text-gray-300 italic mb-4 leading-relaxed text-sm">
                  "The hands-on approach completely changed my perspective. I wasn't just learning theory; I was building real models that I could show to employers."
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-red-500 to-red-300 p-[2px]">
                    <div className="w-full h-full rounded-full bg-black/50"></div>
                  </div>
                  <div>
                    <h5 className="font-semibold text-sm">Student Name</h5>
                    <p className="text-xs text-red-400">Junior Data Analyst</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
