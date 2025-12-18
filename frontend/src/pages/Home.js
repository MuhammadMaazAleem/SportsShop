
import HeroSection from '../components/HeroSection';
import FeaturedProducts from '../components/FeaturedProducts';
import CategoryCards from '../components/CategoryCards';

function Home() {
  return (
    <>
      <HeroSection />
      <FeaturedProducts />
      <CategoryCards />
      {/* TODO: Add best sellers, brand showcase, etc. */}
    </>
  );
}

export default Home;
