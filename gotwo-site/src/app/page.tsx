import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Features from "../components/Features";
import HowItWorks from "../components/HowItWorks";
import AdditionalSections from "../components/AdditionalSections";
import AppSection from "../components/AppSection";
import Stores from "../components/Stores";
import Waitlist from "../components/Waitlist";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <main className="bg-black text-white overflow-x-hidden">
      <Navbar />
      <Hero />
      <Features />
      <HowItWorks />
      <AdditionalSections />
      <AppSection />
      <Stores />
      <Waitlist />
      <Footer />
    </main>
  );
}