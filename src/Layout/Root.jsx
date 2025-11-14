import React from 'react';
import { Outlet } from 'react-router';

import Header from '../Components/Header/Header';
import Footer from '../Components/Footer/Footer';
import HomeTour from '../Page/Home/HomeComponents/HomeTour';

const Root = () => {
    return (
        <div>
            
            <Header></Header>
            <Outlet></Outlet>
            
            <Footer></Footer>
        </div>
    );
};

export default Root;