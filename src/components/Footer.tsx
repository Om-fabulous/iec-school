import { BrainCircuit } from "lucide-react";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-black py-12 border-t border-white/5 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(37,99,235,0.05)_0%,transparent_50%)]"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <Image src="/images/logo.png" alt="IEC Analytics" width={150} height={50} className="h-10 w-auto" />
            </div>
            <p className="text-gray-500 text-sm max-w-sm mb-6">
              Empowering the next generation of tech professionals with practical, industry-oriented Artificial Intelligence and Machine Learning education.
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-gray-500">
              <li><a href="#why-ai" className="hover:text-red-400 transition-colors">Why AI & ML?</a></li>
              <li><a href="#curriculum" className="hover:text-red-400 transition-colors">Curriculum</a></li>
              <li><a href="#career" className="hover:text-red-400 transition-colors">Career Outcomes</a></li>
              <li><a href="#why-iec" className="hover:text-red-400 transition-colors">Why IEC</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">Contact</h4>
            <ul className="space-y-2 text-sm text-gray-500">
              <li>Kathmandu, Nepal</li>
              <li>info@iecanalytics.com</li>
              <li>+977-1-2345678</li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-gray-600">
          <p>© {new Date().getFullYear()} IEC School of Analytics. All rights reserved.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
