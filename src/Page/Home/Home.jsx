import React from 'react';
import Hero from './HomeComponents/Hero';
import SectionHome from './HomeComponents/SectionHome';
import HomeComponents from './HomeComponents/HomeComponents';
import HomeSection from './HomeComponents/HomeSection';
import HomeCategory from './HomeComponents/HomeCategory';
import HomeTour from './HomeComponents/HomeTour';


const Home = () => {
    return (
        <div>
            <SectionHome></SectionHome>
            <HomeComponents></HomeComponents>
            <Hero></Hero>
          <HomeSection></HomeSection>
          <HomeCategory></HomeCategory>
          <HomeTour></HomeTour>
        </div>
    );
};

export default Home;