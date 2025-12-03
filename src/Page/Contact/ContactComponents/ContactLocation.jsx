import React from 'react';

const ContactLocation = () => {
    return (
        <div className='container mx-auto px-4 md:px-10 lg:px-18 py-10 flex flex-col lg:flex-row gap-10'>
  
  {/* Map Section */}
  <div className='flex-1'>
    <p className='text-2xl font-semibold py-3'>Map</p>
    <iframe
      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3650.8427237334786!2d90.37426637526718!3d23.788614287308356!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755c7350ec0eeb5%3A0xcf9bc9b4ff1252a1!2sBitopi%20Group!5e0!3m2!1sen!2sbd!4v1763049590764!5m2!1sen!2sbd"
      className='w-full h-64 sm:h-80 md:h-96 rounded-2xl'
      allowFullScreen
      loading="lazy"
      title="Google Map"
    ></iframe>
  </div>

  {/* Enquiry Form */}
  <div className='flex-1'>
    <div className='border rounded-md border-gray-200 p-4'>
      <h3 className='font-semibold mb-4'>
        You can send your enquiry via the form below.
      </h3>
      <p className='text-sm mb-4'>
        Trip name: * Molokini and Turtle Arches Snorkeling Trip
      </p>

      <div className='mb-3'>
        <input
          type="text"
          placeholder='Enter Your Name*'
          className='w-full border border-gray-300 rounded-md py-2 px-3 text-sm outline-none'
        />
      </div>

      <div className='flex flex-col sm:flex-row gap-4 mb-3'>
        <input
          type="text"
          placeholder='Enter Your Email*'
          className='flex-1 border border-gray-300 rounded-md py-2 px-3 text-sm outline-none'
        />
        <input
          type="text"
          placeholder='Enter Your Phone*'
          className='flex-1 border border-gray-300 rounded-md py-2 px-3 text-sm outline-none'
        />
      </div>

      <div className='flex flex-col sm:flex-row gap-4 mb-3'>
        <input
          type="text"
          placeholder='Enter Your Address*'
          className='flex-1 border border-gray-300 rounded-md py-2 px-3 text-sm outline-none'
        />
        <input
          type="text"
          placeholder='Enter Your City*'
          className='flex-1 border border-gray-300 rounded-md py-2 px-3 text-sm outline-none'
        />
      </div>

      <div className='mb-3'>
        <input
          type="text"
          placeholder='Enter Your Country*'
          className='w-full border border-gray-300 rounded-md py-2 px-3 text-sm outline-none'
        />
      </div>

      <div>
        <textarea
          placeholder='Enter Your Message*'
          className='w-full border border-gray-300 rounded-md py-2 px-3 text-sm outline-none h-32 resize-none'
        ></textarea>
      </div>
    </div>
  </div>

</div>

    );
};

export default ContactLocation;