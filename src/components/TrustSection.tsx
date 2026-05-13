import { ShieldCheck } from "lucide-react";

export default function TrustSection() {
  return (
    <section className="py-20 relative bg-red-900/20 border-y border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-red-500/20 mb-6">
          <ShieldCheck className="w-8 h-8 text-red-400" />
        </div>
        <h2 className="text-2xl md:text-3xl font-bold mb-6">
          A Trusted Educational Brand in Nepal
        </h2>
        <div className="max-w-3xl mx-auto space-y-4 text-gray-400 leading-relaxed">
          <p>
            IEC Group Nepal has been involved in career-focused education since 1997, helping students build practical skills for modern industries.
          </p>
          <p>
            The AI & ML program focuses on practical learning, career readiness, and future opportunities, ensuring every student is prepared for the next generation of technological innovation.
          </p>
        </div>
      </div>
    </section>
  );
}
