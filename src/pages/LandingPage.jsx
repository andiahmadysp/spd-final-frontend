import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import HeroSection from '../components/landing/HeroSection';
import TrustStats from '../components/landing/TrustStats';
import CategoryGrid from '../components/landing/CategoryGrid';
import PopularDestinations from '../components/landing/PopularDestinations';
import WhySection from '../components/landing/WhySection';
import CtaSection from '../components/landing/CtaSection';

export default function LandingPage() {
  return (
    <>
      <Navbar />
      <HeroSection />
      <TrustStats />
      {/*<CategoryGrid />*/}
      <PopularDestinations />
      <WhySection />
      <CtaSection />
      <Footer />
    </>
  );
}
