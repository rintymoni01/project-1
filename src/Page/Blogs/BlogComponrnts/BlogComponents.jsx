import React from 'react';
import useData from '../../../Hooks/useData';
import { MdElderlyWoman } from "react-icons/md";
import { IoLocation } from "react-icons/io5";
import FeaturesHome from '../../Features/FeaturesComponents/FeaturesHome';

const BlogComponents = () => {
    const {turest}=useData()
    return (
       <div>
  <div className='pt-20 container mx-auto px-4 md:px-10 lg:px-18'>
    <div className='mb-10'>
      <h1 className='text-2xl sm:text-3xl font-semibold'>Related trips you might be interested in</h1>
    </div>

    <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5'>
      {turest.slice(12,18).map((tour) => (
        <div key={tour.id} className='border border-gray-200 rounded-2xl pb-4 overflow-hidden hover:shadow-lg transition-transform duration-300'>
          <img
            className='w-full h-48 sm:h-50 lg:h-56 rounded-2xl object-cover hover:scale-105 transform transition-transform duration-300'
            src={tour.image}
            alt={tour.name}
          />
          <div className='px-3 pt-4'>
            <p className='font-semibold text-blue-900'>{tour.name}</p>
            <div className='flex flex-col sm:flex-row justify-between items-start sm:items-center py-2 gap-2 sm:gap-12'>
              <div className='flex items-center gap-1'>
                <IoLocation className='text-indigo-600 text-xl' />
                <p className='text-xs hover:text-indigo-600'>{tour.location}</p>
              </div>
              <p className='text-xs hover:text-indigo-600'>Price: {tour.price}</p>
            </div>
            <div className='flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 sm:gap-9'>
              <div className='flex items-center gap-1'>
                <MdElderlyWoman className='text-indigo-600 text-xl' />
                <p className='text-xs hover:text-indigo-600'>{tour.duration}</p>
              </div>
              <p className='text-xs hover:text-indigo-600'>Rating: {tour.rating}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>

  <div className='pt-10'>
    <FeaturesHome />
  </div>
</div>

        
    );
};

export default BlogComponents;