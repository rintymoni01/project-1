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
    <div className='py-30 container mx-auto px-18'>
      <div className='flex justify-center  gap-3'>
        
        
        <div className='overflow-hidden '>
          <img
             className='h-105 w-100 object-cover transform duration-500 hover:scale-110 rounded-2xl'
            src={img1}
            alt=""
          />
        </div>

        <div className='flex flex-col gap-3'>
          <div className='overflow-hidden rounded-2xl'>
            <img
              className='h-50 w-122 object-cover transform duration-500 hover:scale-110 rounded-2xl'
              src={img2}
              alt=""
            />
          </div>

          <div className='flex gap-3'>
            <div className='overflow-hidden rounded-2xl'>
              <img
                className='h-50 w-60 object-cover transform duration-500 hover:scale-110 rounded-2xl'
                src={img3}
                alt=""
              />
            </div>

            <div className='overflow-hidden rounded-2xl'>
              <img
                className='h-50 w-60 object-cover transform duration-500 hover:scale-110 rounded-2xl'
                src={img4}
                alt=""
              />
            </div>
          </div>
        </div>

      </div>
      <div className='flex justify-between px-28 pt-3'>
        <div className='flex items-center text-xs gap-1'>
<IoLocationOutline />
            <p> 51 Dekor Land, Thailand</p>
        </div>
        <div className='flex gap-8'>
            <div className='flex items-center text-xs gap-1 hover hover:bg-gray-100 px-4 py-2'>
            <CiShare2 />
        <p>Share</p>
        </div>
        <div className='flex items-center text-xs hover hover:text-indigo-600 gap-1'>
            <FaRegHeart />
        <p>Add to Wishlist</p>
        </div>
        </div>
      </div>
    </div>
  );
};

export default ContactComponents;