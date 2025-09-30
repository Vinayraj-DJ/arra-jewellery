import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/common/Header';
import Footer from '../../components/common/Footer';
import HeroSection from './HeroSection';
import ProductCategories from './ProductCategories';
import FeaturedJewelry from './FeaturedJewelry';
import DiamondTypes from './DiamondTypes';
import GiftJewelry from './GiftJewelry';
import RingShapes from './RingShapes';
import CustomerReviews from './CustomerReviews';
import EducationalContent from './EducationalContent';

const Home = () => {
  // Add padding to body when header becomes fixed
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const body = document.body;
      
      if (scrollTop > 50) {
        // Add padding when header is fixed
        body.style.paddingTop = '120px';
      } else {
        // Remove padding when header is not fixed
        body.style.paddingTop = '0px';
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      // Clean up padding on unmount
      document.body.style.paddingTop = '0px';
    };
  }, []);

  return (
    <>
      <Helmet>
        <title>Luxury Diamond Jewelry & Engagement Rings | Arira Jewels - Premium Collection</title>
        <meta 
          name="description" 
          content="Discover exquisite diamond rings, necklaces & luxury jewelry at Arira Jewels. Premium engagement rings, lab-grown diamonds & natural stones with expert craftsmanship. Shop our featured collections & find your perfect piece today." 
        />
        <meta property="og:title" content="Luxury Diamond Jewelry & Engagement Rings | Arira Jewels - Premium Collection" />
        <meta property="og:description" content="Discover exquisite diamond rings, necklaces & luxury jewelry at Arira Jewels. Premium engagement rings, lab-grown diamonds & natural stones with expert craftsmanship. Shop our featured collections & find your perfect piece today." />
      </Helmet>

      <main className="bg-[#fffffff9] min-h-screen">
        <Header className="" />
        <div className="w-full">
          <HeroSection />
          <ProductCategories />
          <FeaturedJewelry />
          <DiamondTypes />
          <GiftJewelry />
          <RingShapes />
          <CustomerReviews />
          <EducationalContent />
          
          {/* Logo Section before Footer */}
          <section className="w-full py-6 lg:py-[36px]">
            <div className="flex justify-center">
              <div className="bg-[#f5ebf5] rounded-[42px] px-3 py-3 lg:py-[6px] hover:bg-[#f0e0f0] transition-colors cursor-pointer">
                <img 
                  src="/images/img_image_6.png" 
                  alt="Arira Jewels Logo" 
                  className="w-[60px] h-[40px] sm:w-[75px] sm:h-[50px] lg:w-[90px] lg:h-[62px]"
                  onClick={() => console.log('Footer logo section clicked')}
                />
              </div>
            </div>
          </section>
        </div>
        
        <Footer className="" />
      </main>
    </>
  );
};

export default Home;