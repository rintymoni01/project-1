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
      <div className="container mx-auto my-20 px-4 md:px-10 lg:px-18">

  {/* Top Icons Row */}
  <div className="flex flex-wrap justify-center gap-6">
    <div className="flex items-center gap-3">
      <img src={img4} alt="" />
      <p>Country Tour</p>
    </div>

    <div className="flex items-center gap-3">
      <img src={img1} alt="" />
      <p>Happy Clients</p>
    </div>

    <div className="flex items-center gap-3">
      <img src={img2} alt="" />
      <p>Tourism Award</p>
    </div>
  </div>

  {/* Testimonial Cards */}
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 pt-16">

    {/* Card 1 */}
    <div className="border border-gray-300 px-8 py-4 rounded-xl">
      <div className="flex gap-5 items-center">
        <img className="w-9 h-9 rounded-full" src={img5} alt="" />
        <div>
          <h3 className="font-semibold text-black">Ployd Miles</h3>
          <p className="text-xs text-gray-500">CEO, Traveller</p>
        </div>
      </div>

      <p className="text-xs text-gray-500 py-3 leading-5">
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit.  
        Sed ut perspiciatis unde omnis iste natus error sit voluptatem"
      </p>

      <div className="flex text-orange-400">
        <IoStar /><IoStar /><IoStar /><IoStar />
        <IoStarOutline className="text-gray-500" />
      </div>
    </div>

    {/* Card 2 */}
    <div className="border border-gray-300 px-8 py-4 rounded-xl">
      <div className="flex gap-5 items-center">
        <img className="w-9 h-9 rounded-full" src={img6} alt="" />
        <div>
          <h3 className="font-semibold text-black">Esther Houerd</h3>
          <p className="text-xs text-gray-500">CEO, Traveller</p>
        </div>
      </div>

      <p className="text-xs text-gray-500 py-3 leading-5">
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit.  
        Sed ut perspiciatis unde omnis iste natus error sit voluptatem"
      </p>

      <div className="flex text-orange-400">
        <IoStar /><IoStar /><IoStar /><IoStar />
        <IoStarOutline className="text-gray-500" />
      </div>
    </div>

    {/* Card 3 */}
    <div className="border border-gray-300 px-8 py-4 rounded-xl">
      <div className="flex gap-5 items-center">
        <img className="w-9 h-9 rounded-full" src={img7} alt="" />
        <div>
          <h3 className="font-semibold text-black">Ployd Miles</h3>
          <p className="text-xs text-gray-500">CEO, Traveller</p>
        </div>
      </div>

      <p className="text-xs text-gray-500 py-3 leading-5">
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit.  
        Sed ut perspiciatis unde omnis iste natus error sit voluptatem"
      </p>

      <div className="flex text-orange-400">
        <IoStar /><IoStar /><IoStar /><IoStar />
        <IoStarOutline className="text-gray-500" />
      </div>
    </div>

  </div>
</div>

    );
};

export default HomeTour;