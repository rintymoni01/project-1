import React from 'react';
import img1 from "../../../assets/Image/footer.webp";
import img2 from "../../../assets/Image/header.webp";
import img3 from '../../../assets/Image/mobile.webp';
import img4 from '../../../assets/Image/tablet.webp';
import SectionHeader from '../../../Components/Sheard/SectionHeader';
import { AiOutlineSafetyCertificate } from "react-icons/ai";


const HomeCategory = () => {
    return (
     <div className="container mx-auto py-10 px-4 md:px-10 lg:px-18">

  {/* Image Grid */}
  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
    <img className="h-60 w-full object-cover rounded-lg" src={img2} alt="" />
    <img className="h-60 w-full object-cover rounded-lg" src={img1} alt="" />

    <img className="h-72 w-full object-cover rounded-lg" src={img3} alt="" />
    <img className="h-72 w-full object-cover rounded-lg" src={img4} alt="" />
  </div>

  {/* Section Header */}
  <div className="text-center mt-16">
    <SectionHeader
      colorHeadding="Popular packages"
      heading="Popular Travel Destinations Available Worldwide"
    />
  </div>

  {/* Pricing Cards */}
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">

    {/* Card */}
    {[1, 2, 3].map((x) => (
      <div
        key={x}
        className="border border-gray-300 rounded-2xl px-7 pt-5 pb-7 shadow-sm bg-white hover:shadow-lg duration-300"
      >
        <h3 className="text-xl font-bold text-black pb-4">Basic</h3>

        <p className="text-xs text-gray-700">
          Namvel lacus eu nisl bibendum accu magna hendrerit sagittis
        </p>

        <h1 className="font-semibold text-black py-4">
          $ <span className="text-4xl font-bold">299</span>
          <span className="text-xs text-gray-700">/month *</span>
        </h1>

        <button className="w-full bg-[#560CE3] text-white py-2 rounded-md border border-[#560CE3] hover:bg-white hover:text-[#560CE3] duration-300">
          BUY NOW
        </button>

        {/* Features */}
        <div className="pt-4">
          {[
            "Advanced Segmentation",
            "Travel Tour Guideline",
            "Comparative Reporting",
            "Insurance Travel Quote",
            "Ticket Booking Area",
            "24/7 Customer Support",
          ].map((item, i) => (
            <div key={i} className="flex gap-2 py-2">
              <AiOutlineSafetyCertificate className="text-[#560CE3]" />
              <p className="text-xs text-gray-700">{item}</p>
            </div>
          ))}
        </div>
      </div>
    ))}

  </div>
</div>

    );
};

export default HomeCategory;