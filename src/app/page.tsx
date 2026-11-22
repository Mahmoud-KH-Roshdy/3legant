import HeroSection from "../components/HeroSection";
import FeaturesGrid from "../components/FeaturesGrid";
import SaleBanner from "../components/SaleBanner";
import NewArrivals from "../feat/products/components/NewArrivals";

export default function Home() {
  return (
    <>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <HeroSection/>
        <FeaturesGrid/>
        <NewArrivals/>
      </div>
      <SaleBanner/>
    </>
  );
}