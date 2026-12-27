import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Ecosystem } from "@/components/Ecosystem";
import { EventOverview } from "@/components/EventOverview";
import { WhySponsor } from "@/components/WhySponsor";
import { SponsorPackages } from "@/components/SponsorPackages";
import { FundingBreakdown } from "@/components/FundingBreakdown";
import { ContactCTA } from "@/components/ContactCTA";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#F8F9FC]">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Ecosystem />
        <EventOverview />
        <WhySponsor />
        <SponsorPackages />
        <FundingBreakdown />
        <ContactCTA />
      </main>
      <Footer />
    </div>
  );
}
