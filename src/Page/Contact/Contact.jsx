import React from 'react';
import ContactComponents from './ContactComponents/ContactComponents';
import ContactCategory from './ContactComponents/ContactCategory';
import ContactLocation from './ContactComponents/ContactLocation';
import HomeTour from '../Home/HomeComponents/HomeTour';

const Contact = () => {
    return (
        <div>
             <ContactComponents></ContactComponents>
             <ContactCategory></ContactCategory>
             <ContactLocation></ContactLocation>
             <HomeTour></HomeTour>
        </div>
    );
};

export default Contact;