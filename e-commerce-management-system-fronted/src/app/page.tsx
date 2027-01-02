import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import HeroSection from "@/app/components/HeroSection";
import CategorySection from "@/app/components/CategorySection";
import FeaturedProducts from "@/app/components/FeaturedProducts";

export default function Home() {
  return (
    <>
      <Navbar />

      <main className="flex-1">
        <HeroSection />
        <CategorySection />
        <FeaturedProducts />
      </main>

      <Footer />
    </>
  );
}