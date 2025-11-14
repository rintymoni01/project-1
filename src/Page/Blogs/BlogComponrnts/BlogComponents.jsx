import React from 'react';
import useData from '../../../Hooks/useData';
import { MdElderlyWoman } from "react-icons/md";
import { IoLocation } from "react-icons/io5";
import FeaturesHome from '../../Features/FeaturesComponents/FeaturesHome';

const BlogComponents = () => {
    const {turest}=useData()
    return (
       <div>
         <div className='pt-20 items-center container mx-auto px-18'>
            <div className='pl-30'>
                <h1 className='text-3xl font-semibold'>Related trips you might interested in</h1>
                </div >
          <div className='grid grid-cols-3 gap-5 items-center justify-center pt-20 '>
              
            {turest.slice(12,18).map(turest=>(
                <div className='border border-gray-200  rounded-2xl pb-4 overflow-hidden '>
                    <img className='w-120 h-50 rounded-2xl hover hover:scale-110 object-center' src={turest. image} alt="" />
                  <div className='pl-3'>
                      <p className=' font-semibold text-blue-900 pt-4'>{turest.name}</p>
                    <div className='flex  gap-12 items-center'>
                       <div className='flex items-center gap-1 py-2'>
                         <IoLocation className='text-indigo-600 text-xl'/>
                        <p className='text-xs hover hover:text-indigo-600'>{turest.location}</p>
                       </div>
                    <p className='text-xs hover hover:text-indigo-600'>Price : {turest.price}</p>
                    </div>
                    <div className='flex gap-9 items-center '>
<div className='flex items-center gap-1'>
    <MdElderlyWoman className='text-indigo-600 text-xl'/>
                        <p className='text-xs hover hover:text-indigo-600'>{turest.duration}</p>
                        </div>
                    <p className='text-xs hover hover:text-indigo-600 '>Rating : {turest.rating}</p>
                  </div>

                    </div>
                </div>
            ))}
           
          </div>
           
        </div >
        <div className='pt-10'>
            <FeaturesHome></FeaturesHome>
        </div>
       </div>
        
    );
};

export default BlogComponents;