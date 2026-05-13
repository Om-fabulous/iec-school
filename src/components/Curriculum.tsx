import { CheckCircle2 } from "lucide-react";

const MODULES = [
  "Introduction to AI & Machine Learning",
  "Python for AI",
  "Data Analytics Fundamentals",
  "Machine Learning Models",
  "Prompt Engineering",
  "AI Tools & Automation",
  "Real-World AI Applications",
  "Portfolio Project Development",
  "Problem Solving & Logic Building",
  "Career & Freelancing Guidance"
];

export default function Curriculum() {
  return (
    <section id="curriculum" className="py-24 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/2 -right-48 w-96 h-96 bg-red-600/10 rounded-full blur-[100px]"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          <div className="lg:w-1/3">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Skills You'll <span className="bg-gradient-to-r from-red-400 to-red-600 bg-clip-text text-transparent">Learn</span>
            </h2>
            <p className="text-lg text-gray-400 mb-8">
              A comprehensive curriculum designed from the ground up to take you from fundamentals to advanced practical applications.
            </p>
            <div className="glass p-6 rounded-2xl border-red-500/30 bg-red-900/20">
              <p className="font-semibold text-red-300 mb-2">10 Core Modules</p>
              <p className="text-sm text-gray-400">Covering everything you need to start a successful career in AI & ML.</p>
            </div>
          </div>

          <div className="lg:w-2/3 w-full">
            <div className="grid sm:grid-cols-2 gap-4">
              {MODULES.map((mod, idx) => (
                <div 
                  key={idx}
                  className="glass p-4 rounded-xl flex items-center gap-4 hover:bg-white/5 transition-colors border-white/5"
                >
                  <div className="w-8 h-8 rounded-full bg-red-500/20 flex items-center justify-center flex-shrink-0">
                    <CheckCircle2 className="w-5 h-5 text-red-400" />
                  </div>
                  <span className="font-medium text-gray-200">{mod}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
