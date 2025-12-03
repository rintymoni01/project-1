import React from 'react';
import img1 from "../../../assets/Image/turtle-arches-1024x682.jpg"
import img2 from "../../../assets/Image/gallary-trip-01.png"
import img3 from "../../../assets/Image/gallary-trip-02.png"
import img4 from "../../../assets/Image/gallary-trip-03.png"
import { IoLocationOutline } from "react-icons/io5";
import { CiShare2 } from "react-icons/ci";
import { FaRegHeart } from "react-icons/fa6";

const ContactComponents = () => {
  return (
  <div className='py-20 sm:py-30 container mx-auto px-4 md:px-10 lg:px-18'>
  {/* Image Gallery */}
  <div className='flex flex-col lg:flex-row gap-3'>
    
    {/* Large left image */}
    <div className='overflow-hidden flex-1'>
      <img
        className='w-full h-64 sm:h-80 lg:h-105 object-cover transform duration-500 hover:scale-110 rounded-2xl'
        src={img1}
        alt=""
      />
    </div>

    {/* Right smaller images */}
    <div className='flex flex-col gap-3 flex-1'>
      <div className='overflow-hidden rounded-2xl'>
        <img
          className='w-full h-48 sm:h-50 lg:h-52 object-cover transform duration-500 hover:scale-110 rounded-2xl'
          src={img2}
          alt=""
        />
      </div>

      <div className='flex gap-3'>
        <div className='overflow-hidden rounded-2xl flex-1'>
          <img
            className='w-full h-48 sm:h-50 lg:h-52 object-cover transform duration-500 hover:scale-110 rounded-2xl'
            src={img3}
            alt=""
          />
        </div>
        <div className='overflow-hidden rounded-2xl flex-1'>
          <img
            className='w-full h-48 sm:h-50 lg:h-52 object-cover transform duration-500 hover:scale-110 rounded-2xl'
            src={img4}
            alt=""
          />
        </div>
      </div>
    </div>

  </div>

  {/* Location & Actions */}
  <div className='flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mt-3 px-2 sm:px-0'>
    <div className='flex items-center text-xs gap-1'>
      <IoLocationOutline />
      <p>51 Dekor Land, Thailand</p>
    </div>
    <div className='flex flex-col sm:flex-row gap-2 sm:gap-8'>
      <div className='flex items-center text-xs gap-1 hover:bg-gray-100 px-2 sm:px-4 py-1 sm:py-2 rounded-md cursor-pointer'>
        <CiShare2 />
        <p>Share</p>
      </div>
      <div className='flex items-center text-xs gap-1 hover:text-indigo-600 cursor-pointer'>
        <FaRegHeart />
        <p>Add to Wishlist</p>
      </div>
    </div>
  </div>
</div>

  );
};

export default ContactComponents;