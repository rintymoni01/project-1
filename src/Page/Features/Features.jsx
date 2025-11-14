import React from 'react';
import SectionFeatures from './FeaturesComponents/SectionFeatures';
import HomeTour from '../Home/HomeComponents/HomeTour';
import FeaturesHome from './FeaturesComponents/FeaturesHome';
import BlogComponents from '../Blogs/BlogComponrnts/BlogComponents';
import ContactCategory from '../Contact/ContactComponents/ContactCategory';

const Features = () => {
    return (
        <div>
           <SectionFeatures></SectionFeatures>
           <ContactCategory></ContactCategory>
           <FeaturesHome></FeaturesHome>
           <HomeTour></HomeTour>
        </div>
    );
};

export default Features;