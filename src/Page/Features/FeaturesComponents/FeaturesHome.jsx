import React from 'react';
import SectionHeader from '../../../Components/Sheard/SectionHeader';
import img1 from "../../../assets/Image/h1-fun-2.png";
import img2 from "../../../assets/Image/h1-fun-3.png";
import img3 from "../../../assets/Image/download.png";
import { FaArrowRightLong } from "react-icons/fa6";
import { Link } from 'react-router';

const FeaturesHome = () => {
    return (
        <div className='bgp py-30'>
          <div className='flex justify-center gap-20 items-center containe mx-auto p'>
              <div className='text-white'>
              <p className='text-xs'>our Working Process</p>
              <h1 className='text-2xl font-semibold py-4'>Book tickets easily with <br />just a few steps</h1>
              <p className='text-xs pb-4'>Are you tired of the typical tourist destinations and <br />looking to step out of your</p>
          <Link  to="/contact">
           <div className='bg-white text-indigo-600 text-xs font-bold py-2 px-5 w-37  rounded-md hover hover:text-black'>
           
           <div className='flex gap-3 items-center'>
             <p className='pl-2'>Read More</p>
            <FaArrowRightLong />
           </div>
         
           </div>
            </Link>
            </div>
            <div>
                <div className=' flex flex-col  gap-3 '>
              <div className='flex gap-3 items-center border bg-white px-8 py-5 rounded-2xl '>
                
                     <img className='' src={img1} alt="" />
               <div className='text-xs'>
                      
                <h3>Find Your Travel Destination</h3>
                <p>Do you want to relax on the beach, explore a <br /> new city, or go on an adventure?</p>
               </div>
            </div>
                <div>
               <div className='flex gap-3 items-center border bg-white px-8 py-5 rounded-2xl '>
                
                     <img className='' src={img2} alt="" />
               <div className='text-xs'>
                      
                <h3>Find Your Travel Destination</h3>
                <p>Do you want to relax on the beach, explore a <br /> new city, or go on an adventure?</p>
               </div>
            </div>
                </div>
               
            <div className='flex gap-3 items-center border bg-white px-8 py-5 rounded-2xl  '>
                
                    <div className=''>
                         <img className='h-15 rounded-full  w-17' src={img3} alt="" />
                    </div>
               <div className='text-xs'>
                      
                <h3>Find Your Travel Destination</h3>
                <p>Do you want to relax on the beach, explore a <br /> new city, or go on an adventure?</p>
               </div>
            </div>
            </div>
            </div>
            </div>
        </div>
    );
};

export default FeaturesHome;