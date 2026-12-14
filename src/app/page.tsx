import AnnouncementBar from '@/components/layout/AnnouncementBar';
import Navbar from '@/components/layout/Navbar';
import Hero from '@/components/sections/Hero';
import CategoryShowcase from '@/components/sections/CategoryShowcase';
import FeaturedProducts from '@/components/sections/FeaturedProducts';
import BridalEditorial from '@/components/sections/BridalEditorial';
import CraftsmanshipStory from '@/components/sections/CraftsmanshipStory';
import Testimonials from '@/components/sections/Testimonials';
import MaisonGallery from '@/components/sections/MaisonGallery';
import Footer from '@/components/layout/Footer';

export default function Home() {
  return (
    <main className="relative min-h-screen bg-[#0a0908] text-[#faf7f2] flex flex-col overflow-x-clip">
      {/* Top Bar & Private Showroom Navigation */}
      <AnnouncementBar />
      <Navbar />

      {/* 1. Cinematic Full-Bleed Hero */}
      <Hero />

      {/* 2. Curated Universes */}
      <CategoryShowcase />

      {/* 3. High Jewelry Creations */}
      <FeaturedProducts />

      {/* 4. Bespoke Bridal & Solitaire Studio */}
      <BridalEditorial />

      {/* 5. L'Atelier Savoir-Faire & Heritage */}
      <CraftsmanshipStory />

      {/* 6. Collector Voices & Private Salons */}
      <Testimonials />
      <MaisonGallery />

      {/* 7. La Gazette Privée & Showroom Footer */}
      <Footer />
    </main>
  );
}
