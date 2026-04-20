import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import ServicesSection from '@/components/ServicesSection';
import PackagesSection from '@/components/PackagesSection';
import PortfolioSection from '@/components/PortfolioSection';
import BookingSection from '@/components/BookingSection';
import FooterSection from '@/components/FooterSection';
import WhatsAppButton from '@/components/WhatsAppButton';

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <ServicesSection />
        <PackagesSection />
        <PortfolioSection />
        <BookingSection />
      </main>
      <FooterSection />
      <WhatsAppButton />
    </>
  );
}
