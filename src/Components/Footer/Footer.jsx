import React from 'react';
import img1 from "../../assets/Image/logo-white.png";
import { FaSquareFacebook } from "react-icons/fa6";

import { FaSquareInstagram } from "react-icons/fa6";
import { FaTwitter } from "react-icons/fa";
import { FaSquareYoutube } from "react-icons/fa6";
import { FaLocationDot } from "react-icons/fa6";
import { FaPhoneAlt } from "react-icons/fa";
import { FaClock } from "react-icons/fa6";


const Footer = () => {
    return (
        <div className='bg-[#190441] text-white h-[50vh] '>
            <div className='flex items-center justify-between container mx-auto  px-18 pt-20'>
                <div>
                    <img src={img1} alt="" />
                    <p className='text-xs py-6'>Pharetra maecenas felisey vestibulum <br /> convallis mollis nullam congue sittle<br />  rivers of Finland Quebec.</p>
                    <input className='text-black px-8 text-start rounded-3xl py-2  text-xs border bg-white' type="text" placeholder='Enter your email' />
                    <div className='flex items-center gap-2 pt-5 pb-10'>
                        <FaSquareFacebook className='h-7 w-7 text-gray-400' />

                        <FaTwitter className='h-7 w-7 text-gray-400' />
                        <FaSquareInstagram className='h-7 w-7 text-gray-400' />

                        <FaSquareYoutube className='h-7 w-7 text-gray-400' />
                    </div>
                </div>
                <div>
                    <p className='text-semibold text-xl '>Quick Links</p>
                    <div className='text-xs pt-5'>
                        <p className='py-3 text-gray-400'>Home</p>
                        <p  className=' text-gray-400'>About Us</p>
                        <p className='py-3 text-gray-400'>Team</p>
                        <p className=' text-gray-400'>Pricing</p>
                        <p className='py-3 text-gray-400'>Contact Us</p>
                    </div>
                </div>
                <div>
                    <p className='text-semibold text-xl'>Trip Pages</p>
                    <div className='text-xs pt-5'>
                        <p className='py-3 text-gray-400'>Trip</p>
                        <p className=' text-gray-400'>Destination</p>
                        <p className='py-3 text-gray-400'>Activity</p>
                        <p className=' text-gray-400'>Trip Type</p>
                        <p className='py-3 text-gray-400'>Wishlist</p>
                    </div>
                </div>
                <div>
                    <p className='text-semibold text-xl'>Information</p>
                    <div className='text-xs  pt-5 '>
                        <div className='flex gap-1 items-center'>
                            <FaLocationDot className='text-xl text-gray-400' />
                            <p className='py-3 text-gray-400'>Darshona Realget,Rangpur, <br /> Dhaka, Bangladesh</p>
                        </div>
                        <div className='flex gap-1 items-center'>
                            <FaPhoneAlt className='text-xl text-gray-400' />
                            <p className=' text-gray-400' >+001834688332</p>
                        </div>
                        <div className='flex gap-1 items-center '>
                            <FaClock className='text-xl text-gray-400' />
                            <p className='py-3 text-gray-400' >Mon – Sat: 8 am – 5 pm,
                                Sunday: <br />
                                <span className='text-xl tp'>CLOSED</span></p>
                        </div>
                        
                    </div>
                </div>
            </div>
            <hr />
            <div className='items-center text-center pt-3'>
                <p className='text-xs text-gray-500'>Copyright ©Tourex | All Right Reserved</p>
            </div>
        </div>
    );
};

export default Footer;