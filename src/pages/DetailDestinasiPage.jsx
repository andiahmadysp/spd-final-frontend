import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import HeroGallery from '../components/detail/HeroGallery';
import DestinationHeader from '../components/detail/DestinationHeader';
import AboutSection from '../components/detail/AboutSection';
import InfoCards from '../components/detail/InfoCards';
import TipsList from '../components/detail/TipsList';
import ReviewsSection from '../components/detail/ReviewsSection';
import MapEmbed from '../components/detail/MapEmbed';
import DestinationSidebar from '../components/detail/DestinationSidebar';
import RelatedDestinations from '../components/detail/RelatedDestinations';
import { api } from '../services/api';
import styles from '../components/detail/detail.module.css';

function formatDate(iso) {
  if (!iso) return '';
  return new Date(iso).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });
}

export default function DetailDestinasiPage() {
  const { id } = useParams();
  const [dest, setDest] = useState(null);
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    setDest(null);
    setReviews([]);
    api.get(`/destinations/${id}`)
      .then(({ destination }) => setDest(destination))
      .catch(() => {});
    api.get(`/destinations/${id}/reviews`)
      .then(({ reviews: r }) =>
        setReviews(r.map((rev) => ({ ...rev, id: rev._id, date: formatDate(rev.createdAt) })))
      )
      .catch(() => {});
  }, [id]);

  if (!dest) return null;

  return (
    <div style={{ background: '#ffffff' }}>
      <Navbar />
      <HeroGallery name={dest.name} category={dest.category} images={dest.images} videoUrl={dest.videoUrl} />
      <DestinationHeader destination={dest} />
      <div className={styles.mainLayout}>
        <div className={styles.mainInner}>
          <div className={styles.mainContent}>
            <AboutSection about={dest.about} howToGet={dest.howToGet} />
            <InfoCards
              hours={dest.hours}
              price={dest.priceLabel}
              bestTime={dest.bestTime}
              duration={dest.duration}
            />
            <TipsList tips={dest.tips} />
            <MapEmbed lat={dest.lat} lng={dest.lng} name={dest.name} />
            <ReviewsSection
              rating={dest.rating}
              reviewCount={dest.reviews}
              ratingBreakdown={dest.ratingBreakdown}
              reviews={reviews}
            />
          </div>
          <DestinationSidebar destination={dest} />
        </div>
      </div>
      <RelatedDestinations related={dest.related || []} />
      <Footer />
    </div>
  );
}
