import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import DashboardShowcase from "@/components/DashboardShowcase";
import RevenueCalculator from "@/components/RevenueCalculator";
import Features from "@/components/Features";
import HowItWorks from "@/components/HowItWorks";
import Pricing from "@/components/Pricing";
import FAQ from "@/components/FAQ";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-neutral-950 text-white selection:bg-blue-500/30">
      <Navbar />
      <Hero />
      <DashboardShowcase />

      <section id="calculator" className="py-20 px-4 relative">
        <RevenueCalculator />
      </section>

      <Features />
      <HowItWorks />
      <Pricing />
      <FAQ />
      <CTA />
      <Footer />
    </main>
  );
}
