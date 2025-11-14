import React from 'react';
import { Link } from "react-router-dom";
import { FiPhone } from "react-icons/fi";
import { LuUserRound } from "react-icons/lu";
import { CgMenu } from "react-icons/cg";
import { CiSearch, CiLocationOn } from "react-icons/ci";
import { GiPikeman } from "react-icons/gi";
import { GoClock } from "react-icons/go";
import { PiMoneyWavyThin } from "react-icons/pi";

const TopHeader = () => {
  return (
    <div className='relative h-[700px] bg-center bg-cover bg-[url("src/assets/Image/img.jpg")]'>
      
      {/* ⬇️ Dark overlay (shadow / jhapsa effect) */}
      <div className='absolute inset-0 bg-black/40 z-0'></div>
      
      {/* Top Navbar */}
      <div className='relative z-10 flex justify-between text-gray-100 font-semibold container mx-auto px-10 pt-8'>
        <div>
          <img src="src/assets/Image/logo-white.png" alt="logo" />
        </div>

        <div className='flex pt-3 gap-6'>

          <Link to="/">
            <select className='bg-transparent text-white outline-none'>
              <option className='text-black text-xs '>Home</option>
              <option className='text-black text-xs '>Home 2</option>
              <option className='text-black text-xs '>Home 3</option>
              <option className='text-black text-xs '>Home 4</option>
              <option className='text-black text-xs '>Home 5</option>
            </select>
          </Link>

          <Link to="/features">
            <select className='bg-transparent text-white outline-none'>
              <option className='text-black text-xs '>Features</option>
              <option className='text-black text-xs '>Trip</option>
              <option className='text-black text-xs '>Trip Details</option>
              <option className='text-black text-xs '>Activities</option>
              <option className='text-black text-xs '>Wishlist</option>
            </select>
          </Link>

          <Link to="/pages">
            <select className='bg-transparent text-white outline-none'>
              <option className='text-black text-xs '>Pages</option>
              <option className='text-black text-xs '>About</option>
              <option className='text-black text-xs '>Team</option>
              <option className='text-black text-xs '>Faq</option>
              <option className='text-black text-xs '>Login</option>
              <option className='text-black text-xs '>Error</option>
            </select>
          </Link>

          <Link to="/blog">
            <select className='bg-transparent text-white outline-none'>
              <option className='text-black text-xs '>Blog</option>
              <option className='text-black text-xs '> Blog Grid</option>
              <option className='text-black text-xs '>Details</option>
            </select>
          </Link>

          <Link to="/contact">
            <p>Contact</p>
          </Link>
        </div>

        {/* Right Side */}
        <div className='flex gap-4 items-center'>
          <div className='flex items-center gap-2'>
            <FiPhone className='text-2xl' />
            <div>
              <p className='text-sm'>Call us :</p>
              <p className='text-sm'>+001834688332</p>
            </div>
          </div>

          <select className='bg-transparent text-white outline-none'>
            <option className='text-black text-xs '>English</option>
            <option className='text-black text-xs'>Arabic</option>
            <option className='text-black text-xs'>Dutch</option>
            <option className='text-black text-xs'>French</option>
            <option className='text-black text-xs'>German</option>
            <option className='text-black text-xs'>Italian</option>
            <option className='text-black text-xs'>Russian</option>
            <option className='text-black text-xs'>Spanish</option>
          </select>

          <div className='flex items-center gap-2 border border-gray-300 px-4 py-1 rounded-3xl hover:bg-[#560CE3] cursor-pointer'>
            <LuUserRound />
            <p>Login</p>
          </div>

          <CgMenu className='text-3xl cursor-pointer' />
        </div>
      </div>

      {/* Hero Section */}
      <div className='relative z-10 flex flex-col items-center justify-center text-center text-white mt-20'>
        <h3>* This Offer Valid Till 22 August</h3>
        <h1 className='text-5xl font-bold border-b-4 border-white pb-3 mt-3'>
          Maldives Island
        </h1>
        <p className='py-3 w-[60%]'>
          When An Unknown Printer Took A Galley Of Type And Scrambled It To Make A Type Specimen Book
        </p>
        <h2 className='text-2xl font-semibold pb-3'>
          Booking Start From <span className='text-xl'>$</span>
          <span className='text-4xl font-bold'>299</span> /night
        </h2>
        <Link to="/page">
        <button className='bg-[#560CE3] hover:bg-[#400bbf] text-white px-6 py-3 rounded-md mt-4 shadow-lg'>
          TAKE A TOUR
        </button>
        </Link>
      </div>

      {/* Floating Search Box */}
      <div className='absolute bottom-[-40px] left-1/2 transform -translate-x-1/2 bg-white shadow-2xl rounded-xl flex items-center gap-6 px-3 py-5 text-gray-700 z-20'>
        <div className='flex gap-1 items-center text-xs'>
          <CiLocationOn className='text-xl text-[#560CE3]' />
         <select name="" id="">
            <option value="">Location</option>
            <option value="">East Norway</option>
            <option value="">Maldives City</option>
            <option value="">New York, USA</option>
            <option value="">Rome City</option>
            <option value="">New York City</option>
            



          </select>
        </div>

        <div className='flex gap-1 items-center text-xs'>
          <GiPikeman className='text-xl text-[#560CE3]' />
          <select name="" id="">
            <option value="">Trip Types</option>
            <option value="">Camping</option>
            <option value="">Historic City</option>
            <option value="">Rooftop Dining</option>
            <option value="">Rome City</option>
            <option value="">Dining</option>
            



          </select>
          
        </div>

        <div className='flex gap-1 items-center text-xs'>
          <GoClock className='text-xl text-[#560CE3]' />
          <p>0 Days - 7 Days</p>
        </div>

        <div className='flex gap-2 items-center text-xs'>
          <PiMoneyWavyThin className='text-xl text-[#560CE3]' />
          <p>$11 - $450</p>
        </div>

        <Link to="/blog">
        <button className='flex items-center gap-2 bg-[#FD5631] hover:bg-[#e84a28] text-white px-5 py-3 rounded-md'>
          <CiSearch className='text-xl' />
          Search
        </button>
        </Link>
      </div>
    </div>
  );
};

export default TopHeader;
