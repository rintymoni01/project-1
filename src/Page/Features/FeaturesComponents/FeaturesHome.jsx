import React from 'react';
import SectionHeader from '../../../Components/Sheard/SectionHeader';
import img1 from "../../../assets/Image/h1-fun-2.png";
import img2 from "../../../assets/Image/h1-fun-3.png";
import img3 from "../../../assets/Image/download.png";
import { FaArrowRightLong } from "react-icons/fa6";
import { Link } from 'react-router';

const FeaturesHome = () => {
    return (
        <div className='bgp py-20 sm:py-30'>
  <div className='container mx-auto px-4 flex flex-col lg:flex-row justify-center lg:justify-between gap-10 items-center'>
    
    {/* Left Text Section */}
    <div className='text-center lg:text-left text-white flex-1'>
      <p className='text-xs'>Our Working Process</p>
      <h1 className='text-xl sm:text-2xl font-semibold py-4'>
        Book tickets easily with <br />just a few steps
      </h1>
      <p className='text-xs pb-4'>
        Are you tired of the typical tourist destinations and <br />
        looking to step out of your comfort zone?
      </p>
      <Link to="/contact">
        <div className='bg-white text-indigo-600 text-xs font-bold py-2 px-4 sm:px-5 rounded-md inline-block hover:text-black'>
          <div className='flex gap-2 items-center'>
            <p>Read More</p>
            <FaArrowRightLong />
          </div>
        </div>
      </Link>
    </div>

    {/* Right Cards Section */}
    <div className='flex flex-col gap-5 flex-1 w-full lg:w-auto'>
      {[img1, img2, img3].map((img, index) => (
        <div key={index} className='flex gap-3 items-center border bg-white px-4 sm:px-8 py-4 sm:py-5 rounded-2xl'>
          <img className='h-12 w-12 sm:h-15 sm:w-15 rounded-full' src={img} alt={`Step ${index + 1}`} />
          <div className='text-xs'>
            <h3 className='font-semibold'>Find Your Travel Destination</h3>
            <p>Do you want to relax on the beach, explore a <br /> new city, or go on an adventure?</p>
          </div>
        </div>
      ))}
    </div>
    
  </div>
</div>

    );
};

export default FeaturesHome;