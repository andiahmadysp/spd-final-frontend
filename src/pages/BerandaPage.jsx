import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import HeroSearch from '../components/beranda/HeroSearch';
import EditorPick from '../components/beranda/EditorPick';
import BerandaCategorySection from '../components/beranda/BerandaCategorySection';
import PopularWeek from '../components/beranda/PopularWeek';
import RegionSection from '../components/beranda/RegionSection';
import ArticleSection from '../components/beranda/ArticleSection';

export default function BerandaPage() {
  return (
    <div style={{ background: '#ffffff' }}>
      <Navbar />
      <HeroSearch />
      <EditorPick />
      <BerandaCategorySection />
      <PopularWeek />
      <RegionSection />
      <ArticleSection />
      <Footer />
    </div>
  );
}
