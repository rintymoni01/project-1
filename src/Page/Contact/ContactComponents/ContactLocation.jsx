import React from 'react';

const ContactLocation = () => {
    return (
        <div className='items-center container mx-auto px-18 pb-10 '>
            <div className='pl-10' >
                <p className='text-2xl font-semibold py-3'>Map</p>
                <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3650.8427237334786!2d90.37426637526718!3d23.788614287308356!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755c7350ec0eeb5%3A0xcf9bc9b4ff1252a1!2sBitopi%20Group!5e0!3m2!1sen!2sbd!4v1763049590764!5m2!1sen!2sbd" className='h-90 w-150 rounded-2xl ' ></iframe>


            </div>
         <div className='pt-20 pl-10'>
              <div className='border rounded-md h-125 px-3 w-150 border-gray-200 pt-4'>
  <h3 className='pt-4 font-semibold'>
    You can send your enquiry via the form below.
  </h3>
  <p className='mb-4 text-sm'>
    Trip name: * Molokini and Turtle Arches Snorkeling Trip
  </p>

  <div className='border w-141 rounded-md border-gray-300 py-2 px-3 flex items-center mb-3'>
    <input type="text" placeholder='Enter Your Name*' className='w-full outline-none text-sm' />
  </div>

  <div className='flex gap-4 mb-3'>
    <div className='border w-68 rounded-md border-gray-300 py-2 px-3 flex items-center'>
      <input type="text" placeholder='Enter Your Email*' className='w-full outline-none text-sm' />
    </div>
    <div className='border w-68 rounded-md border-gray-300 py-2 px-3 flex items-center'>
      <input type="text" placeholder='Enter Your Phone*' className='w-full outline-none text-sm' />
    </div>
  </div>

  <div className='flex gap-4 mb-3'>
    <div className='border w-68 rounded-md border-gray-300 py-2 px-3 flex items-center'>
      <input type="text" placeholder='Enter Your Address*' className='w-full outline-none text-sm' />
    </div>
    <div className='border w-68 rounded-md border-gray-300 py-2 px-3 flex items-center'>
      <input type="text" placeholder='Enter Your City*' className='w-full outline-none text-sm' />
    </div>
  </div>

  <div className='border w-141 rounded-md border-gray-300 py-2 px-3 flex items-center mb-3'>
    <input type="text" placeholder='Enter Your Country*' className='w-full outline-none text-sm' />
  </div>

  <div className='border w-141 h-40 rounded-md border-gray-300 py-2 px-3 flex items-center'>
    <input type="text" placeholder='Enter Your Message*' className='w-full outline-none text-sm' />
  </div>
</div>
         </div>

        </div>
    );
};

export default ContactLocation;