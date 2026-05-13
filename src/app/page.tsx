import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import WhyAI from "@/components/WhyAI";
import Curriculum from "@/components/Curriculum";
import CareerOutcomes from "@/components/CareerOutcomes";
import Features from "@/components/Features";
import Transformation from "@/components/Transformation";
import SocialProof from "@/components/SocialProof";
import TrustSection from "@/components/TrustSection";
import CTAs from "@/components/CTAs";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <WhyAI />
        <Curriculum />
        <CareerOutcomes />
        <Features />
        <Transformation />
        <SocialProof />
        <TrustSection />
        <CTAs />
      </main>
      <Footer />
    </>
  );
}
