import { Hero } from "@/components/landing/Hero";
import { Ticker } from "@/components/landing/Ticker";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { Benefits } from "@/components/landing/Benefits";
import { CalendarSection } from "@/components/landing/CalendarSection";
import { Portfolio } from "@/components/landing/Portfolio";
import { Pricing } from "@/components/landing/Pricing";
import { FAQ } from "@/components/landing/FAQ";
import { CTA } from "@/components/landing/CTA";

export default function LandingPage() {
  return (
    <>
      <Hero />
      <Ticker />
      <HowItWorks />
      <Benefits />
      <CalendarSection />
      <Portfolio />
      <Pricing />
      <FAQ />
      <CTA />
    </>
  );
}
