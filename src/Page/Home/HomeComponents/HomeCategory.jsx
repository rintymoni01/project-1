import React from 'react';
import img1 from "../../../assets/Image/footer.webp";
import img2 from "../../../assets/Image/header.webp";
import img3 from '../../../assets/Image/mobile.webp';
import img4 from '../../../assets/Image/tablet.webp';
import SectionHeader from '../../../Components/Sheard/SectionHeader';
import { AiOutlineSafetyCertificate } from "react-icons/ai";


const HomeCategory = () => {
    return (
      <div className=''>
          <div className='items-center container mx-auto px-18 justify-center py-10'>
            <div className='flex gap-4  pl-15'>
                <img className='h-60 w-130' src={img2} alt="" />
                <img className='h-60 w-130' src={img1} alt="" />
            </div>
            <div className='flex gap-4  pl-15 pt-6'>
                <img className='h-100 w-130' src={img3} alt="" />
                <img className='h-100 w-130' src={img4} alt="" />
            </div>


            <div className='items-center text-center pt-30'>
                <SectionHeader colorHeadding={"Popular packages"} heading={"Popular Travel Destinations Available Worldwide"}></SectionHeader>
            </div>
            <div className='flex gap-6 w-190  h-115 pt-40 items-center container mx-auto  '>
                <div className='border border-gray-300 pt-3 rounded-2xl  px-7'>
                <h3 className='text-xl text-black py-4 '>Basic</h3>
                <p className='text-xs text-gray-700'>Namvel lacus eu nisl bibendum accu magna hendrerit sagittis</p>
               
                <h1 className='font-semibold text-black py-4'>$ <span className='text-4xl font-bold'>299</span><span className='text-xs text-gray-700'>/month *</span> </h1>
               <div className=' bg-[#560CE3] border border-gray-300 duration-900 cursor-pointer rounded-md text-white hover:text-[#560CE3] py-2 px-12 hover hover:bg-white'>
                <p>BUY NOW</p>
               </div>
               <div className=''>
               <div>
                  <div className='flex gap-2  pt-4'>
                    <AiOutlineSafetyCertificate  className='tc'/>
                    <p className='text-xs text-gray-700 '>Advanced Segmentation</p>
                </div>
                <div className='flex gap-2 py-4'>
                    <AiOutlineSafetyCertificate className='tc'/>
                    <p className='text-xs text-gray-700'>Travel Tour Guideline</p>
                </div>
                
                <div className='flex gap-2'>
                    <AiOutlineSafetyCertificate className='tc'/>
                    <p className='text-xs text-gray-700'>Comparative Reporting</p>
                    </div>
                <div className='flex gap-2 py-4'>
                    <AiOutlineSafetyCertificate className='tc'/>
                    <p className='text-xs text-gray-700'>Insurance Travel Quote</p>
                </div>
                <div className='flex gap-2'>
                    <AiOutlineSafetyCertificate className='tc'/>
                    <p className='text-xs text-gray-700'>Ticket Booking Area</p>
                </div>
                <div className='flex gap-2 pt-4 pb-7'>
                    <AiOutlineSafetyCertificate className='tc'/>
                    <p className='text-xs text-gray-700'>24/7 Customer Support</p>
               
               </div>
                </div>
               </div>
            </div>
          <div className='border border-gray-300 pt-3 rounded-2xl  px-7'>
                <h3 className='text-xl text-black py-4 '>Basic</h3>
                <p className='text-xs text-gray-700'>Namvel lacus eu nisl bibendum accu magna hendrerit sagittis</p>
               
                <h1 className='font-semibold text-black py-4'>$ <span className='text-4xl font-bold'>299</span><span className='text-xs text-gray-700'>/month *</span> </h1>
               <div className=' bg-[#560CE3] border rounded-md duration-900 cursor-pointer text-white hover:text-[#560CE3] border-gray-300 py-2 px-12 hover hover:bg-white'>
                <p>BUY NOW</p>
               </div>
               <div className=''>
               <div>
                  <div className='flex gap-2  pt-4'>
                    <AiOutlineSafetyCertificate  className='tc'/>
                    <p className='text-xs text-gray-700 '>Advanced Segmentation</p>
                </div>
                <div className='flex gap-2 py-4'>
                    <AiOutlineSafetyCertificate className='tc'/>
                    <p className='text-xs text-gray-700'>Travel Tour Guideline</p>
                </div>
                
                <div className='flex gap-2'>
                    <AiOutlineSafetyCertificate className='tc'/>
                    <p className='text-xs text-gray-700'>Comparative Reporting</p>
                    </div>
                <div className='flex gap-2 py-4'>
                    <AiOutlineSafetyCertificate className='tc'/>
                    <p className='text-xs text-gray-700'>Insurance Travel Quote</p>
                </div>
                <div className='flex gap-2'>
                    <AiOutlineSafetyCertificate className='tc'/>
                    <p className='text-xs text-gray-700'>Ticket Booking Area</p>
                </div>
                <div className='flex gap-2 pt-4 pb-7'>
                    <AiOutlineSafetyCertificate className='tc'/>
                    <p className='text-xs text-gray-700'>24/7 Customer Support</p>
               
               </div>
                </div>
               </div>
            </div>
              <div className='border border-gray-300 pt-3 rounded-2xl  px-7'>
                <h3 className='text-xl text-black py-4 '>Basic</h3>
                <p className='text-xs text-gray-700'>Namvel lacus eu nisl bibendum accu magna hendrerit sagittis</p>
               
                <h1 className='font-semibold text-black py-4'>$ <span className='text-4xl font-bold'>299</span><span className='text-xs text-gray-700'>/month *</span> </h1>
               <div className=' bg-[#560CE3] border rounded-md text-white hover:text-[#560CE3] duration-900 cursor-pointer  border-gray-300 py-2 px-12 hover hover:bg-white'>
                <p>BUY NOW</p>
               </div>
               <div className=''>
               <div>
                  <div className='flex gap-2  pt-4'>
                    <AiOutlineSafetyCertificate  className='tc'/>
                    <p className='text-xs text-gray-700 '>Advanced Segmentation</p>
                </div>
                <div className='flex gap-2 py-4'>
                    <AiOutlineSafetyCertificate className='tc'/>
                    <p className='text-xs text-gray-700'>Travel Tour Guideline</p>
                </div>
                
                <div className='flex gap-2'>
                    <AiOutlineSafetyCertificate className='tc'/>
                    <p className='text-xs text-gray-700'>Comparative Reporting</p>
                    </div>
                <div className='flex gap-2 py-4'>
                    <AiOutlineSafetyCertificate className='tc'/>
                    <p className='text-xs text-gray-700'>Insurance Travel Quote</p>
                </div>
                <div className='flex gap-2'>
                    <AiOutlineSafetyCertificate className='tc'/>
                    <p className='text-xs text-gray-700'>Ticket Booking Area</p>
                </div>
                <div className='flex gap-2 pt-4 pb-7'>
                    <AiOutlineSafetyCertificate className='tc'/>
                    <p className='text-xs text-gray-700'>24/7 Customer Support</p>
               
               </div>
                </div>
               </div>
            </div>
            </div>
        </div>
      </div>
    );
};

export default HomeCategory;