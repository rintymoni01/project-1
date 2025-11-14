import React from 'react';
import SectionHeader from '../../../Components/Sheard/SectionHeader';
import img1 from "../../../assets/Image/h2-about-thumb-02.jpg"
import { GiEarthAmerica } from "react-icons/gi";
import { AiOutlineSafetyCertificate } from 'react-icons/ai';
import { FaJava } from "react-icons/fa";
import img2 from "../../../assets/Image/h2-about-thumb-2.png";

const SectionPage = () => {
    return (
        <div className='py-10'>
        <div className='flex items-center container mx-auto px-18 gap-15 pt-7'>
            <div className='pl-10'>
          <div className='w-100'>
               <SectionHeader colorHeadding={"Explore the world"} heading={"Here is Great opportunity for adventure & travels"} discription={"Are you tired of the typical tourist destinations and looking to step out of your comfort zone? Adventure travel may be the perfect solution for you! Here are four."}></SectionHeader> 
          </div>
             <div className='flex gap-9 pt-10'>
                <p className='pt-10'>
                <img className='h-50 w-45 rounded-2xl' src={img1} alt="" />
             </p> 

             <div >
             <div className='flex gap-3 items-center'>
                <GiEarthAmerica  className='text-5xl font-bold text-indigo-700'/>
                <div >
                  <p className=' font-bold text-black'>Best Travel Agency</p>
                <p className='text-xs gray-500 py-3'>Are you tiredthe typical tourist destina <br /> looking step outyour comfort.</p>
                </div>
             </div>
              <div className='flex gap-3 items-center '>
                 <FaJava  className='text-5xl font-bold text-indigo-700'/>
                <div>
                   <p className='font-bold text-black'>Secure Journey With Us</p>
                 <p className='text-xs gray-500 py-3'>Are you tiredthe typical tourist destina <br /> looking step outyour comfort.</p>
                </div>
              </div>
               <div className='flex gap-3 items-center '>
                <AiOutlineSafetyCertificate  className='text-5xl font-bold text-indigo-700'/>
                <div>
                  <p className=' font-bold text-black'>Friendly price</p>
                <p className='text-xs gray-500 py-3'>Are you tiredthe typical tourist destina <br /> looking step outyour comfort.</p>
                </div>
               </div>
             </div>
             </div>
           </div>
           <div>
 <img src={img2} alt="" />
           </div>
        </div>
        </div>
    );
};

export default SectionPage;  