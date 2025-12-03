
import { MdLocationPin } from "react-icons/md";
import { TbCoinTaka } from "react-icons/tb";
import useData from "../../../Hooks/useData";
import { Link } from "react-router";

const HomeComponents = () => {
   
      const {turest} =useData() 
    return (
   <div className="bg-gray-100">
  <div className="container mx-auto px-4 md:px-10 lg:px-18 py-10">

    {/* Responsive Grid Layout */}
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 py-5">
      {turest.slice(0, 6).map((turest, index) => (
        <div 
          key={index}
          className="border rounded-md border-gray-300 overflow-hidden shadow-sm bg-white"
        >
          {/* Image */}
          <img 
            className="w-full h-52 object-cover" 
            src={turest.image} 
            alt={turest.name} 
          />

          {/* Content */}
          <div className="py-4 px-3">
            <p className="font-semibold text-xl text-gray-800 pb-2">
              {turest.name}
            </p>

            <div className="flex gap-2 items-center">
              <MdLocationPin className="text-gray-500" />
              <p className="text-xs text-gray-500">{turest.location}</p>
            </div>

            <div className="flex gap-7 text-xs items-center font-semibold text-gray-500 py-2">
              <p>{turest.duration}</p>
              <div className="flex gap-1 items-center">
                <TbCoinTaka />
                <p>{turest.price}</p>
              </div>
            </div>

            <div className="flex justify-between pr-2 items-center">
              <p className="text-xs text-gray-500">Rating : {turest.rating}</p>
              <Link to="/contact">
                <div className="btn px-2 py-1 border border-[#560CE3] text-[#560CE3] 
                                hover:bg-[#560CE3] hover:text-white rounded">
                  View Details
                </div>
              </Link>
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