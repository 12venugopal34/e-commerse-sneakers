import HeroBanner from "@/components/HeroBanner";
import BrandMarquee from "@/components/BrandMarquee";
import LifestyleSection from "@/components/LifestyleSection";
import StatsBar from "@/components/StatsBar";
import NewArrivalsCarousel from "@/components/NewArrivalsCarousel";
import NewsletterCTA from "@/components/NewsletterCTA";
import { mockProducts } from "@/lib/data";

export default function Home() {
  const featuredProducts = mockProducts.filter((p) => p.isFeatured).slice(0, 8); // Get a few more for the carousel

  return (
    <div className="flex flex-col bg-zinc-950">
      {/* 1. Parallax Hero */}
      <HeroBanner />

      {/* 2. Infinite Marquee */}
      <BrandMarquee />

      {/* 3. New Arrivals (Horizontal Carousel) */}
      <NewArrivalsCarousel products={featuredProducts} />

      {/* 4. Split-Screen Lifestyle */}
      <LifestyleSection />

      {/* 5. Animated Stats */}
      <StatsBar />

      {/* 6. Newsletter with Magnetic Button */}
      <NewsletterCTA />
    </div>
  );
}
