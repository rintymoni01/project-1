import React from 'react';
import SectionHeader from '../../../Components/Sheard/SectionHeader';
import img1 from "../../../assets/Image/h2-about-thumb-02.jpg"
import { GiEarthAmerica } from "react-icons/gi";
import { AiOutlineSafetyCertificate } from 'react-icons/ai';
import { FaJava } from "react-icons/fa";
import img2 from "../../../assets/Image/h2-about-thumb-2.png";

const SectionPage = () => {
    return (
       <div className='pt-40'>
  <div className='container mx-auto px-4 md:px-10 lg:px-18 flex  flex-col lg:flex-row gap-8 lg:gap-15 items-start'>
    
    {/* Left Section - Image */}
    <div className='flex justify-center lg:justify-start pt-35 '>
      <img className='h-40 sm:h-50 w-36 sm:w-45 rounded-2xl object-cover' src={img1} alt="" />
    </div>

    {/* Middle Section - Features */}
    <div className='flex-1 flex flex-col pt-15 gap-6'>
      <SectionHeader
        colorHeadding={"Explore the world"}
        heading={"Here is Great opportunity for adventure & travels"}
        discription={"Are you tired of the typical tourist destinations and looking to step out of your comfort zone? Adventure travel may be the perfect solution for you! Here are four."}
      />

      <div className='flex flex-col gap-5'>
        <div className='flex gap-3 items-start'>
          <GiEarthAmerica className='text-4xl sm:text-5xl text-indigo-700' />
          <div>
            <p className='font-bold text-black'>Best Travel Agency</p>
            <p className='text-xs text-gray-500 py-1'>
              Are you tired of the typical tourist destination? Step out of your comfort zone.
            </p>
          </div>
        </div>

        <div className='flex gap-3 items-start'>
          <FaJava className='text-4xl sm:text-5xl text-indigo-700' />
          <div>
            <p className='font-bold text-black'>Secure Journey With Us</p>
            <p className='text-xs text-gray-500 py-1'>
              Are you tired of the typical tourist destination? Step out of your comfort zone.
            </p>
          </div>
        </div>

        <div className='flex gap-3 items-start'>
          <AiOutlineSafetyCertificate className='text-4xl sm:text-5xl text-indigo-700' />
          <div>
            <p className='font-bold text-black'>Friendly Price</p>
            <p className='text-xs text-gray-500 py-1'>
              Are you tired of the typical tourist destination? Step out of your comfort zone.
            </p>
          </div>
        </div>
      </div>
    </div>

    {/* Right Section - Image */}
    <div className='flex justify-center lg:justify-end mt-6 lg:mt-0'>
      <img src={img2} alt="" className='w-full max-w-xs sm:max-w-sm lg:max-w-md object-cover' />
    </div>

  </div>
</div>

    );
};

export default SectionPage;  