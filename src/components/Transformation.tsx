import { ArrowRight, XCircle, CheckCircle2 } from "lucide-react";

export default function Transformation() {
  return (
    <section className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            From Curious Learner to <span className="bg-gradient-to-r from-red-400 to-red-600 bg-clip-text text-transparent">Future-Ready Professional</span>
          </h2>
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* Connecting line */}
          <div className="hidden md:block absolute top-1/2 left-1/4 right-1/4 h-1 bg-gradient-to-r from-red-500/20 via-red-500/50 to-green-500/50 -translate-y-1/2 rounded-full"></div>
          
          <div className="grid md:grid-cols-2 gap-8 md:gap-24 relative z-10">
            {/* Before */}
            <div className="glass p-8 rounded-2xl border-red-500/20 bg-red-950/10">
              <h3 className="text-xl font-semibold mb-6 flex items-center gap-2 text-red-400">
                Before Joining
              </h3>
              <ul className="space-y-4">
                {[
                  "Confused about tech careers",
                  "No technical portfolio",
                  "No AI exposure",
                  "Limited career direction"
                ].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-3 text-gray-400">
                    <XCircle className="w-5 h-5 text-red-500/50 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Arrow for mobile */}
            <div className="md:hidden flex justify-center py-4">
              <ArrowRight className="w-8 h-8 text-red-500 rotate-90" />
            </div>

            {/* After */}
            <div className="glass p-8 rounded-2xl border-green-500/20 bg-green-950/10 relative">
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-green-500/20 blur-2xl rounded-full"></div>
              <h3 className="text-xl font-semibold mb-6 flex items-center gap-2 text-green-400">
                After Learning at IEC
              </h3>
              <ul className="space-y-4 relative z-10">
                {[
                  "Practical AI skills",
                  "Real-world projects",
                  "Portfolio development",
                  "Career confidence",
                  "Future-ready mindset"
                ].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-3 text-gray-300 font-medium">
                    <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
