
import { MdLocationPin } from "react-icons/md";
import { TbCoinTaka } from "react-icons/tb";
import useData from "../../../Hooks/useData";
import { Link } from "react-router";

const HomeComponents = () => {
   
      const {turest} =useData() 
    return (
       <div className='bg-gray-100'>
         <div className='items-center justify-center container mx-auto px-18 py-10 '>
             <div className='flex gap-5   flex-wrap justify-center py-5'>
                {turest.slice(0,6).map(turest=>(
                   <div className='border rounded-md border-gray-300 h-95'>
                     <div >
                        <img className='w-80 object-cover h-52 rounded-md' src={turest.image} alt="" />
                       <div className=' py-4 pl-3'>
                         <p className='text-semibold text-xl text-gray-800 pb-2'>{turest.name}</p>
                         <div className='flex gap-2 items-center'>
                            <MdLocationPin className='cp'/>
                        <p className='cp text-xs'>{turest.location}</p>
                         </div>
                       <div className='flex gap-7 text-xs items-center font-semibold text-gray-500 text py-2'>
                         <p>{turest.duration}</p>
                         <div className='flex gap-1 items-center'>
                            <TbCoinTaka />
                        <p>{turest.price}</p>
                         </div>
                       </div>
                       <div className='flex justify-between pr-2 items-center'>
                         <p className='text-xs cp'>Rating : {turest.rating}</p>
                       <Link to="/contact">
                        <div className='btn px-2 py-1 hover text-[#560CE3] hover:bg-[#560CE3] hover:text-white'>
                            <p className=''>View Details</p>
                       </div>
                       </Link>
                        </div>
                       </div>
                   </div>
                    </div>
                ))}
             </div>
            
        </div>
       </div>
    );
};

export default HomeComponents;