import React from 'react';
import { AiFillMacCommand } from "react-icons/ai";
import { FaViruses } from "react-icons/fa";
import { FaCloudMeatball } from "react-icons/fa";
import { FaClock } from "react-icons/fa6";
import { IoMan } from "react-icons/io5";
import { MdOutlineManageAccounts } from "react-icons/md";
import { FaTableCellsColumnLock } from "react-icons/fa6";
import { MdWbIncandescent } from "react-icons/md";
import { MdElderlyWoman } from "react-icons/md";
import { CiWifiOn } from "react-icons/ci";
import { SiMediamarkt } from "react-icons/si";
import { CiCreditCardOff } from "react-icons/ci";
import { FaBus } from "react-icons/fa6";
import { IoWoman } from "react-icons/io5";

const ContactCategory = () => {
    return (
       <div className='container mx-auto px-4 md:px-10 lg:px-18 pb-20'>
  <div className='flex flex-col lg:flex-row gap-8'>
    {/* Left Section */}
    <div className='flex-1'>
      <div className='flex flex-col gap-5'>
        <div className='flex flex-col md:flex-row gap-5 items-center justify-between pb-5'>
          <h1 className='text-xl sm:text-2xl font-semibold'>Molokini and Turtle Arches Snorkeling Trip</h1>
          <div className='border border-indigo-600 h-16 w-14 rounded-md text-center'>
            <p className='text-2xl font-semibold py-1 bg-indigo-600 text-white'>7</p>
            <p className='text-xs'>Days</p>
          </div>
        </div>
        <hr className='border-gray-300' />

        <h3 className='text-xl sm:text-2xl font-semibold py-5'>Trip Info</h3>

        {/* Info Grid */}
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'>
          <div className='flex items-center gap-2'>
            <MdOutlineManageAccounts className='text-indigo-600 text-xl' />
            <div>
              <p className='text-xs'>Accommodation</p>
              <p className='font-bold text-xs'>Not Included</p>
            </div>
          </div>

          <div className='flex items-center gap-2'>
            <FaViruses className='text-indigo-600 text-xl' />
            <div>
              <p className='text-xs'>Departure City</p>
              <p className='font-bold text-xs'>Kahului, Maui, USA</p>
            </div>
          </div>

          <div className='flex items-center gap-2'>
            <FaCloudMeatball className='text-indigo-600 text-xl' />
            <div>
              <p className='text-xs'>Meals</p>
              <p className='font-bold text-xs'>Not Included</p>
            </div>
          </div>

          {/* Add other info items similarly */}
        </div>
      </div>
    </div>

    {/* Right Section */}
    <div className='w-full lg:w-1/3'>
      <div className='border border-gray-300 rounded-md p-4 flex flex-col gap-4'>
        <div>
          <p className='text-xs text-gray-400'>From</p>
          <h3 className='text-xl font-semibold'>$244 <span className='text-xs text-gray-500'>/ Adult</span></h3>
        </div>
        <hr className='border-gray-300' />
        <div className='flex flex-col items-center gap-2'>
          <button className='bg-indigo-700 text-white hover:border-indigo-800 hover:bg-gray-100 hover:text-indigo-800 w-full py-2 rounded-md'>
            Check Availability
          </button>
          <p className='text-xs text-gray-500 text-center'>
            Need help with booking? Send Us A <br />Message
          </p>
        </div>
      </div>
    </div>
  </div>
</div>

    );
};

export default ContactCategory;