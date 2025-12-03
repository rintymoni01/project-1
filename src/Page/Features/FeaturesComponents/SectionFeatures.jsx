import React, { useState } from 'react';
import SectionHeader from '../../../Components/Sheard/SectionHeader';
import useData from '../../../Hooks/useData';
import { IoStar } from "react-icons/io5";
import { Link } from 'react-router';

const SectionFeatures = () => {
    const {categorys, turest} = useData();
    const [categoryId, setCategoryId] = useState( );

    const handelCategoryId = (id) => {
        setCategoryId(id);
    }

    const filterTurest = categoryId ? turest.filter(t => t.category_id == categoryId)  : turest;

    return (
      <div className='items-center container mx-auto px-4 md:px-10 lg:px-18 pb-20 pt-30'>
  <div className='flex flex-col md:flex-row items-center justify-between text-center md:text-left'>
    <SectionHeader colorHeadding={"Best Places near at you"} heading={"Explore Top Destinations"} />
    <div className='grid grid-cols-3 gap-4  text-tp mt-4 md:mt-0'>
      {categorys?.map(category => (
        <div key={category.id}>
          <p
            className='hover:text-indigo-700 cursor-pointer'
            onClick={() => handelCategoryId(category.id)}
          >
            {category.name}
          </p>
        </div>
      ))}
    </div>
  </div>

  <div className='py-10'>
    <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 px-2 sm:px-4 md:px-6 lg:px-12'>
      {filterTurest.slice(0, 12).map(tour => (
        <div key={tour.id} className='border border-gray-200 rounded-3xl overflow-hidden flex flex-col'>
          <div className='overflow-hidden'>
            <img
              className='w-full h-56 object-cover transform duration-300 hover:scale-110'
              src={tour.image}
              alt={tour.name}
            />
          </div>
          <p className='text-xs ps-3 pt-3'>{tour.location}</p>
          <div className='flex justify-between px-3 py-2 items-center'>
            <div className='flex'>
              <IoStar className='text-orange-400 text-xs'/>
              <IoStar className='text-orange-400 text-xs'/>
              <IoStar className='text-orange-400 text-xs'/>
              <IoStar className='text-orange-400 text-xs'/>
              <IoStar className='text-orange-400 text-xs'/>
            </div>
            <Link to="/contact">
              <div className='bg-indigo-700 px-3 py-2 text-xs text-white hover:text-indigo-700 hover:bg-white rounded-3xl'>
                <p>View Details</p>
              </div>
            </Link>
          </div>
        </div>
      ))}
    </div>
  </div>
</div>

    );
};

export default SectionFeatures;
