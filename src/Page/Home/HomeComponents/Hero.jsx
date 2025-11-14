import React from 'react';
import img1 from "../../../assets/Image/h1-about-thumb.png";
import SectionHeader from '../../../Components/Sheard/SectionHeader';
import img2 from "../../../assets/Image/h1-fun-1.png";
import img3 from "../../../assets/Image/h1-fun-2.png";
import img4 from "../../../assets/Image/h1-fun-3.png";
import img5 from "../../../assets/Image/h1-about-author.jpg"

const Hero = () => {
    return (
       <div className='  container mx-auto py-10 px-18'>
         <div className='flex items-center justify-center  '>
            <div className='gap-10'>
                <img className='w-120 pl-10' src={img1} alt="" />
            </div>
            <div>
                <div className=' w-150 container px-30 pt-20 '>
                <SectionHeader colorHeadding={"Who we are"} heading={"Here is Great opportunity for adventure & travels"} discription={"Dorem ipsum dolor sit amet consectetur adipiscing elit. Mauris nullam the Loremipsum dolor sit amet consectetur adipiscing elit consectetur adipiscing elit Mauris nullam the Lorem ipsum dolor"}></SectionHeader>
                 <div className='flex pt-7 gap-4 items-center justify-center'>
                <div className='pt-3' >
                  <img src={img2} alt="" />
                  <p className='text-xl text-gray-800 font-bold pt-2'>5,000+</p>
                  <p className='text-xs'>Top Destination</p>
                </div>
                <div className='pt-3'>
                    <img src={img3} alt="" />
                    <p className='text-xl text-gray-800 font-bold pt-2'>3,000+</p>
                    <p className='text-xs'>Booking Completed</p>
                    
                </div>
                <div >
                    <img src={img4} alt="" />
                    <p className='text-xl text-gray-800 font-bold pt-2'>11,000+</p>
                    <p className='text-xs'>Satisfied Clients</p>
                </div>
           
            </div>
                <div className='flex gap-6 items-center py-3'>
                 <div className='btn bg-[#560CE3] text-white hover hover:bg-black'>
                    <p className=''>More About us</p>
                </div>
                <div className='flex gap-1'>
<img className='rounded-full w-9 h-9' src={img5} alt="" />
                   <div>
                     <h3 className='font-bold'>Richard Kemel</h3>
<p className='text-gray-500 text-xs'>Ceo & Founder</p>
                   </div>
               </div>
                </div>
           
            </div>
            </div>
       </div>
           
        </div>
    );
};

export default Hero;