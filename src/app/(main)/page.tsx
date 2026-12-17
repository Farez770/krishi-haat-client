import Hero from "@/components/home/hero";
import OpenBatches from "@/components/home/open-batches";
import HowItWorks from "@/components/home/how-it-works";
import SeasonalSection from "@/components/home/seasonal-section";

export default function Home() {
  return (
    <>
      <Hero />
      <OpenBatches />
      <HowItWorks />
      <SeasonalSection />
    </>
  );
}
