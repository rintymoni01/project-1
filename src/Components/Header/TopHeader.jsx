import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FiPhone } from "react-icons/fi";
import { LuUserRound } from "react-icons/lu";
import { CgMenu } from "react-icons/cg";
import { CiSearch, CiLocationOn } from "react-icons/ci";
import { GiPikeman } from "react-icons/gi";
import { GoClock } from "react-icons/go";
import { PiMoneyWavyThin } from "react-icons/pi";

const TopHeader = () => {
  const [openMenu, setOpenMenu] = useState(false);

  return (
    <div className="relative h-[700px] bg-center bg-cover" style={{ backgroundImage: "url(/Image/img.jpg)" }}>
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40 z-0"></div>

      {/* Navbar */}
      <div className="relative z-10 container mx-auto px-6 lg:px-10 py-6 flex flex-wrap items-center justify-between gap-4">
        {/* Logo */}
        <div className="flex items-center">
          <img src="/Image/rrrrrr.png" alt="logo" className="h-10 md:h-12 w-auto object-contain" />
        </div>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center gap-6 text-white font-semibold">
          <Link to="/" className="hover:text-[#560CE3]">Home</Link>
          <Link to="/features" className="hover:text-[#560CE3]">Features</Link>
          <Link to="/pages" className="hover:text-[#560CE3]">Pages</Link>
          <Link to="/blog" className="hover:text-[#560CE3]">Blog</Link>
          <Link to="/contact" className="hover:text-[#560CE3]">Contact</Link>
        </div>

        {/* Right Side (Desktop) */}
        <div className="hidden lg:flex items-center gap-5 text-white">
          <div className="flex items-center gap-2">
            <FiPhone className="text-2xl" />
            <div>
              <p className="text-sm">Call us :</p>
              <p className="text-sm">+001834688332</p>
            </div>
          </div>

          <div className="flex items-center gap-2 border border-gray-300 px-4 py-1 rounded-3xl hover:bg-[#560CE3] cursor-pointer">
            <LuUserRound />
            <p>Login</p>
          </div>
        </div>

        {/* Hamburger Menu (Mobile) */}
        <div className="flex lg:hidden">
          <CgMenu
            onClick={() => setOpenMenu(!openMenu)}
            className="text-3xl text-white cursor-pointer"
          />
        </div>
      </div>

      {/* MOBILE DROPDOWN MENU */}
      {openMenu && (
        <div className="lg:hidden absolute top-20 left-0 w-full bg-white/95 rounded-md shadow-md z-20 p-6">
          <ul className="flex flex-col gap-5 text-black text-lg font-medium">
            <li>
              <Link to="/" onClick={() => setOpenMenu(false)} className="hover:text-[#560CE3]">Home</Link>
            </li>
            <li>
              <Link to="/features" onClick={() => setOpenMenu(false)} className="hover:text-[#560CE3]">Features</Link>
            </li>
            <li>
              <Link to="/pages" onClick={() => setOpenMenu(false)} className="hover:text-[#560CE3]">Pages</Link>
            </li>
            <li>
              <Link to="/blog" onClick={() => setOpenMenu(false)} className="hover:text-[#560CE3]">Blog</Link>
            </li>
            <li>
              <Link to="/contact" onClick={() => setOpenMenu(false)} className="hover:text-[#560CE3]">Contact</Link>
            </li>
          </ul>
        </div>
      )}

      {/* Hero Section */}
      <div className="relative z-10 text-white text-center mt-10 px-4">
        <h3 className="text-sm md:text-md">* This Offer Valid Till 22 August</h3>
        <h1 className="text-3xl md:text-5xl font-bold border-b-4 border-white pb-3 mt-3 inline-block">Maldives Island</h1>
        <p className="py-3 w-full md:w-[60%] mx-auto text-sm md:text-base">When An Unknown Printer Took A Galley Of Type...</p>
        <h2 className="text-xl md:text-2xl font-semibold pb-3">
          Booking Start From $<span className="text-3xl md:text-4xl font-bold">299</span> /night
        </h2>
        <Link to="/page">
          <button className="bg-[#560CE3] hover:bg-[#400bbf] text-white px-6 py-3 rounded-md mt-4 shadow-lg">
            TAKE A TOUR
          </button>
        </Link>
      </div>

      {/* Floating Search Box */}
      <div className="absolute bottom-[-40px] left-1/2 transform -translate-x-1/2 bg-white shadow-2xl rounded-xl z-20 flex flex-col sm:flex-row items-center gap-6 px-5 py-6 w-[90%] sm:w-auto">
        <div className="flex gap-2 items-center text-xs">
          <CiLocationOn className="text-xl text-[#560CE3]" />
          <select>
            <option>Location</option>
          </select>
        </div>
        <div className="flex gap-2 items-center text-xs">
          <GiPikeman className="text-xl text-[#560CE3]" />
          <select>
            <option>Trip Types</option>
          </select>
        </div>
        <div className="flex gap-2 items-center text-xs">
          <GoClock className="text-xl text-[#560CE3]" />
          <p>0 Days - 7 Days</p>
        </div>
        <div className="flex gap-2 items-center text-xs">
          <PiMoneyWavyThin className="text-xl text-[#560CE3]" />
          <p>$11 - $450</p>
        </div>
        <Link to="/blog">
          <button className="flex items-center gap-2 bg-[#FD5631] hover:bg-[#e84a28] text-white px-5 py-3 rounded-md">
            <CiSearch className="text-xl" />
            Search
          </button>
        </Link>
      </div>
    </div>
  );
};

export default TopHeader;
