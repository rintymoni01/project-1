import React from 'react';
import img1 from "../../assets/Image/logo-white.png";
import { FaSquareFacebook } from "react-icons/fa6";

import { FaSquareInstagram } from "react-icons/fa6";
import { FaTwitter } from "react-icons/fa";
import { FaSquareYoutube } from "react-icons/fa6";
import { FaLocationDot } from "react-icons/fa6";
import { FaPhoneAlt } from "react-icons/fa";
import { FaClock } from "react-icons/fa6";


const Footer = () => {
    return (
        <div className='bg-[#190441] text-white py-10'>
  <div className='container mx-auto px-4 md:px-10 lg:px-18 flex flex-col lg:flex-row gap-10 lg:gap-20'>

    {/* Logo + Social */}
    <div className='flex-1 flex flex-col gap-4'>
      <img src={img1} alt="Logo" className='w-32' />
      <p className='text-xs'>
        Pharetra maecenas felisey vestibulum convallis mollis nullam congue sittle rivers of Finland Quebec.
      </p>
      <input 
        className='text-black px-4 sm:px-8 text-start rounded-3xl py-2 text-xs border bg-white w-full sm:w-72'
        type="text" 
        placeholder='Enter your email' 
      />
      <div className='flex gap-2 pt-5'>
        <FaSquareFacebook className='h-7 w-7 text-gray-400' />
        <FaTwitter className='h-7 w-7 text-gray-400' />
        <FaSquareInstagram className='h-7 w-7 text-gray-400' />
        <FaSquareYoutube className='h-7 w-7 text-gray-400' />
      </div>
    </div>

    {/* Quick Links */}
    <div className='flex-1'>
      <p className='font-semibold text-xl'>Quick Links</p>
      <div className='text-xs pt-5 flex flex-col gap-2'>
        <p className='text-gray-400'>Home</p>
        <p className='text-gray-400'>About Us</p>
        <p className='text-gray-400'>Team</p>
        <p className='text-gray-400'>Pricing</p>
        <p className='text-gray-400'>Contact Us</p>
      </div>
    </div>

    {/* Trip Pages */}
    <div className='flex-1'>
      <p className='font-semibold text-xl'>Trip Pages</p>
      <div className='text-xs pt-5 flex flex-col gap-2'>
        <p className='text-gray-400'>Trip</p>
        <p className='text-gray-400'>Destination</p>
        <p className='text-gray-400'>Activity</p>
        <p className='text-gray-400'>Trip Type</p>
        <p className='text-gray-400'>Wishlist</p>
      </div>
    </div>

    {/* Information */}
    <div className='flex-1'>
      <p className='font-semibold text-xl'>Information</p>
      <div className='text-xs pt-5 flex flex-col gap-3'>
        <div className='flex gap-2 items-start'>
          <FaLocationDot className='text-xl text-gray-400 mt-1' />
          <p className='text-gray-400'>
            Darshona Realget, Rangpur,<br /> Dhaka, Bangladesh
          </p>
        </div>
        <div className='flex gap-2 items-center'>
          <FaPhoneAlt className='text-xl text-gray-400' />
          <p className='text-gray-400'>+001834688332</p>
        </div>
        <div className='flex gap-2 items-start'>
          <FaClock className='text-xl text-gray-400 mt-1' />
          <p className='text-gray-400'>
            Mon – Sat: 8 am – 5 pm,<br />
            Sunday: <span className='text-xl text-indigo-400'>CLOSED</span>
          </p>
        </div>
      </div>
    </div>

  </div>

  <hr className='my-6 border-gray-600' />

  {/* Copyright */}
  <div className='text-center'>
    <p className='text-xs text-gray-500'>Copyright © Tourex | All Rights Reserved</p>
  </div>
</div>

    );
};

export default Footer;