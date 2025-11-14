import React from 'react';
import img4 from '../../../assets/Image/h1-fun-1.png';
import img1 from "../../../assets/Image/h1-fun-2.png";
import img2 from "../../../assets/Image/h1-fun-3.png";
import img5 from "../../../assets/Image/h2-test-avatar-01 (1).png";
import img6 from '../../../assets/Image/h2-test-avatar-02.png';
import img7 from "../../../assets/Image/h2-test-avatar-03 (1).png";
import { IoStar } from "react-icons/io5";
import { IoStarOutline } from "react-icons/io5";

const HomeTour = () => {
    return (
        <div className='items-center container mx-auto px-18 my-30'>
            <div className='flex justify-center gap-7'>
               <div className='flex items-center gap-3 '>
                 <img src={img4} alt="" />
               <p className=''>Country Tour</p>
               </div>
               
<div className='flex items-center gap-3 '>
    <img src={img1} alt="" />
 <p className=''>Happy Clients</p>
</div>
<div className='flex items-center gap-3 '>
    <img src={img2} alt="" />
<p className='p'>Tourism Award</p>
</div>

            </div>
<div className='flex gap-4 pt-20'>
    
           <div className='border border-gray-300 px-8 py-3'>
             <div className='flex gap-5 items-center'>
                <img className='w-9 h-9' src={img5} alt="" />
                <div>
                    <h3 className='font-semibold text-black'>ployd Miles</h3>
                <p className='text-xs text-gray-500'>CEO, Traveller</p>
           </div>
                </div>
                <p className='text-xs text-gray-500 py-3'>"Lorem ipsum dolor sit amet, consectetur  adipiscing <br /> elit. Sed ut perspiciatis unde omnis <br /> iste natus error sit voluptatem"</p>
               <div className='flex  text-orange-400'>
                 <IoStar /><IoStar /><IoStar /><IoStar /><IoStarOutline className='text-gray-500' />
               </div>
            </div>
            <div className='border border-gray-300 px-8 py-3'>
             <div className='flex gap-5 items-center'>
                <img className='w-9 h-9' src={img6} alt="" />
                <div>
                    <h3 className='font-semibold text-black'>Esther Houerd</h3>
                <p className='text-xs text-gray-500'>CEO, Traveller</p>
           </div>
                </div>
                <p className='text-xs text-gray-500 py-3'>"Lorem ipsum dolor sit amet, consectetur  adipiscing <br /> elit. Sed ut perspiciatis unde omnis <br /> iste natus error sit voluptatem"</p>
               <div className='flex  text-orange-400'>
                 <IoStar /><IoStar /><IoStar /><IoStar /><IoStarOutline className='text-gray-500' />
               </div>
            </div>
            <div className='border border-gray-300 px-8 py-3'>
             <div className='flex gap-5 items-center'>
                <img className='w-9 h-9' src={img7} alt="" />
                <div>
                    <h3 className='font-semibold text-black'>ployd Miles</h3>
                <p className='text-xs text-gray-500'>CEO, Traveller</p>
           </div>
                </div>
                <p className='text-xs text-gray-500 py-3'>"Lorem ipsum dolor sit amet, consectetur  adipiscing <br /> elit. Sed ut perspiciatis unde omnis <br /> iste natus error sit voluptatem"</p>
               <div className='flex  text-orange-400'>
                 <IoStar /><IoStar /><IoStar /><IoStar /><IoStarOutline className='text-gray-500' />
               </div>
            </div>
            
                
        </div>
</div>
    );
};

export default HomeTour;