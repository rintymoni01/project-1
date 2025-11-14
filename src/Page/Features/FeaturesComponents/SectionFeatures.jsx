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
        <div className='items-center container mx-auto px-18 pb-20 pt-30'>
            <div className='items-center text-center flex justify-between'>
                <SectionHeader colorHeadding={"Best Places near at you"} heading={"Explore Top Destinations"} />
                <div className='flex gap-4 text-tp'>
                    {categorys?.map(category => (
                        <div key={category.id}>
                            <p className='hover hover:text-indigo-700' onClick={() => handelCategoryId(category.id)}>
                                {category.name}
                            </p>
                        </div>
                    ))}
                </div> 
            </div>

            <div>
                <div className='py-10 grid grid-cols-4 gap-5 px-12'>
                    {filterTurest.slice(0, 12).map(tour => (
                    <div className='border border-gray-200 rounded-3xl overflow-hidden flex flex-col'>
  <div className='overflow-hidden'>
    <img
      className='w-full h-56 object-cover  transform duration-300 hover:scale-110'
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
