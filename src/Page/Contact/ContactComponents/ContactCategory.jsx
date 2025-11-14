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
        <div className='items-center container mx-auto px-18 pb-20'>
          <div className='flex  gap-12'>
              <div className=' pl-30'>
                <div>
                    <div className='flex gap-5 items-center pb-10'>
                        <h1 className='text-2xl font-semibold '>Molokini and Turtle Arches Snorkeling Trip</h1>

                        <div className='border border-indigo-600 h-16 w-14 rounded-md text-center '>
                            <p className='text-2xl font-semibold py-1 bg-indigo-600 '>7</p>
                            <p className='text-xs  '>Days</p>

                        </div>
                    </div>
                    <hr className='w-145 text-gray-300' />
                </div>
               
                 <h3 className='text-2xl font-semibold py-5'>Trip Info</h3>
                 <div className='flex items-center gap-10'> 
                <div className='flex flex-col gap-5'>

                    <div className='flex items-center gap-2 '>
                        <MdOutlineManageAccounts className='text-indigo-600 text-xl' />
                        <div >
                            <p className='text-xs'> Accomodation</p>
                            <p className='font-bold text-xs'>Not Included</p>
                        </div>
                    </div>

                    <div className='flex items-center gap-2'>
                        <FaViruses className='text-indigo-600 text-xl' />
                        <div >
                            <p className='text-xs'>Departure City</p>
                            <p className='font-bold text-xs'>Kahului, Maui, USA</p>
                        </div>
                    </div>
                    <div className='flex items-center gap-2'>
                        <FaCloudMeatball className='text-indigo-600 text-xl' />
                        <div >
                            <p className='text-xs'>Meals</p>
                            <p className='font-bold text-xs'> Kahului, Maui, USA</p>
                        </div>
                    </div>
                    <div className='flex items-center gap-2'>
                        <FaClock className='text-indigo-600 text-xl' />
                        <div >
                            <p className='text-xs'>Walking Hours</p>
                            <p className='font-bold text-xs'>Not Applicable</p>
                        </div>
                    </div>
                    <div className='flex items-center gap-2'>
                        <IoMan className='text-indigo-600 text-xl' />
                        <div >
                            <p className='text-xs'>Not Applicable</p>
                            <p className='font-bold text-xs'>65</p>
                        </div>
                    </div>
                </div>
                <div className='grid grid-col gap-5'>
                    <div className='flex items-center gap-2'>
                        <FaTableCellsColumnLock className='text-indigo-600 text-xl'/>
                       <div>
                         <p className='text-xs'>Arrival City</p>
                        <p className='font-bold text-xs'>Kahului, Maui, USA</p>
                       </div>
                    </div>
                  
                        <div className='flex items-center gap-2'>
                            <MdWbIncandescent className='text-indigo-600 text-xl'/>
                            <div>
                            <p className='text-xs' >Guide</p>
                        <p className='font-bold text-xs'>Guided</p>
                        </div>
                    </div>
                    <div className='flex items-center gap-2'>
                        <MdElderlyWoman className='text-indigo-600 text-xl'/>
                        <div>
                            <p className='text-xs' >Tour Availability</p>
                        <p className='font-bold text-xs'> Available</p>
                        </div>
                    </div>
                    <div className='flex items-center gap-2'>
                        <CiWifiOn className='text-indigo-600 text-xl'/>
                       <div>
                         <p className='text-xs'>Wifi</p>
                        <p className='font-bold text-xs'>Unavailable</p>
                       </div>
                    </div>
                    <div className='flex items-center gap-2'>
                        <MdElderlyWoman className='text-indigo-600 text-xl'/>
                       <div >
                         <p className='text-xs'>  Destinations</p>
                        <p className='font-bold text-xs'>51 Dekor Land, Thailand</p>
                    </div>
                       </div>
                </div>
                 <div className='grid grid-col gap-5'>
                    <div className='flex items-center gap-2'>
<SiMediamarkt className='text-indigo-600 text-xl'/>
                       <div>
                         <p className='text-xs'>Arrival City</p>
                        <p className='font-bold text-xs'>Kahului, Maui, USA</p>
                       </div>
                    </div>
                    
                        <div className='flex items-center gap-2'>
                            <CiCreditCardOff className='text-indigo-600 text-xl'/>
                            <div>
                            <p className='text-xs' >Guide</p>
                        <p className='font-bold text-xs'>Guided</p>
                        </div>
                    </div>
                    <div className='flex items-center gap-2'>
                        <FaBus className='text-indigo-600 text-xl'/>
                        <div>
                            <p className='text-xs' >Tour Availability</p>
                        <p className='font-bold text-xs'> Available</p>
                        </div>
                    </div>
                    <div className='flex items-center gap-2'>
                        <IoWoman className='text-indigo-600 text-xl'/>
                       <div>
                         <p className='text-xs'>Wifi</p>
                        <p className='font-bold text-xs'>Unavailable</p>
                       </div>
                    </div>
                   
                </div>
               </div>
                <div className=''>
ff
                </div>
            </div>
            <div> 
                <div className='border border-gray-300 h-50 w-65 rounded-md'>
<div className='pl-3'>
    <p className='pt-6 text-xs text-gray-400'>From</p>
<h3 className='text-xl font-semibold pb-2'>$244
<span className='text-xs text-gray-500'>/ Adult</span></h3>
</div>
<hr  className='py-2 text-gray-300'/>
<div className='text-center flex flex-col items-center'>
  <div className='bg-indigo-700 text-white hover:border-indigo-800 hover:bg-gray-100 hover:text-indigo-800 w-40 rounded-md text-center'>
    <p className='text-xs py-2 px-4'>Check Availability</p>
  </div>
  <p className='text-xs text-gray-500 mt-2'>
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