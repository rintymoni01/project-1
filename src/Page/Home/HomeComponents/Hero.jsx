import React from 'react';
import img1 from "../../../assets/Image/h1-about-thumb.png";
import SectionHeader from '../../../Components/Sheard/SectionHeader';
import img2 from "../../../assets/Image/h1-fun-1.png";
import img3 from "../../../assets/Image/h1-fun-2.png";
import img4 from "../../../assets/Image/h1-fun-3.png";
import img5 from "../../../assets/Image/h1-about-author.jpg"

const Hero = () => {
    return (
      <div className="container mx-auto py-10 px-4 md:px-10 lg:px-18">

  {/* Parent Responsive Layout */}
  <div className="flex flex-col lg:flex-row items-center gap-10">

    {/* Left Image */}
    <div className="flex justify-center lg:w-1/2">
      <img className="w-full max-w-md lg:max-w-xl" src={img1} alt="" />
    </div>

    {/* Right Content */}
    <div className="lg:w-1/2">
      <div className="pt-5">
        <SectionHeader
          colorHeadding="Who we are"
          heading="Here is Great opportunity for adventure & travels"
          discription="Dorem ipsum dolor sit amet consectetur adipiscing elit. Mauris nullam the Loremipsum dolor sit amet consectetur adipiscing elit consectetur adipiscing elit Mauris nullam the Lorem ipsum dolor"
        />
      </div>

      {/* Stats Section */}
      <div className="flex justify-center lg:justify-start pt-7 gap-6">
        <div className="text-center">
          <img src={img2} alt="" />
          <p className="text-xl font-bold pt-2">5,000+</p>
          <p className="text-xs text-gray-500">Top Destination</p>
        </div>

        <div className="text-center">
          <img src={img3} alt="" />
          <p className="text-xl font-bold pt-2">3,000+</p>
          <p className="text-xs text-gray-500">Booking Completed</p>
        </div>

        <div className="text-center">
          <img src={img4} alt="" />
          <p className="text-xl font-bold pt-2">11,000+</p>
          <p className="text-xs text-gray-500">Satisfied Clients</p>
        </div>
      </div>

      {/* Button + CEO Section */}
      <div className="flex flex-col sm:flex-row items-center gap-6 py-4">
        <button className="btn bg-[#560CE3] text-white hover:bg-black px-6 py-2 rounded">
          More About us
        </button>

        <div className="flex gap-2 items-center">
          <img className="rounded-full w-10 h-10" src={img5} alt="" />
          <div>
            <h3 className="font-bold">Richard Kemel</h3>
            <p className="text-gray-500 text-xs">Ceo & Founder</p>
          </div>
        </div>
      </div>

    </div>

  </div>
</div>

    );
};

export default Hero;