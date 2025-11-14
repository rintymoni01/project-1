import React from 'react';
import SectionPage from './PageComponents/SectionPage';
import HomeCategory from '../Home/HomeComponents/HomeCategory';
import PageCategory from './PageComponents/PageCategory';
import HomeTour from '../Home/HomeComponents/HomeTour';

const Pages = () => {
    return (
        <div>
            <SectionPage></SectionPage>
           <PageCategory></PageCategory>
           <HomeTour></HomeTour>
        </div>
    );
};

export default Pages;