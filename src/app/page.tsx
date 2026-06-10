import BannerMarquee from "@/components/home/BannerMarquee";
import Hero from "@/components/home/Hero";
import OurJourney from "@/components/home/OurJourney";
import OurPrograms from "@/components/home/OurPrograms";
import OurReconization from "@/components/home/OurReconization";
import PartnerInstituteMarquee from "@/components/home/PartnerInstituteMarquee";
import PricingSection from "@/components/home/PricingSection";
import SkillSection from "@/components/home/SkillSection";
import StatsSection from "@/components/home/StatSection";
import { TestoMinal } from "@/components/home/TestoMinal";
import WhyDursikshya from "@/components/home/WhyDursikshya";

export default function page() {
  return (
    <div>
      <Hero />
      <BannerMarquee />
      <StatsSection />
      <OurJourney />

      <PartnerInstituteMarquee />
      <OurPrograms />
      <OurReconization />
      <WhyDursikshya />
      <SkillSection />
      <PricingSection />
      <TestoMinal />
    </div>
  );
}
