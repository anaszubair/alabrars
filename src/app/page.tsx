import HeroSection from "@/components/HeroSection";
import PrayerTimes from "@/components/PrayerTimes";
import LatestBayans from "@/components/LatestBayans";
import FeaturedVideo from "@/components/FeaturedVideo";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <HeroSection />
      <PrayerTimes />
      <LatestBayans />
      <FeaturedVideo />
    </div>
  );
}
