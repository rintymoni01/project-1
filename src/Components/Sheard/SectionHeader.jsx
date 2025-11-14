import React from 'react';

const SectionHeader = ({colorHeadding,heading,discription}) => {
    return (
        <div >
            <div >
                <h3 className='font-semibold text-[#560CE3] '>{colorHeadding} <br /> <span className='text-2xl text-black'>{heading}</span> </h3>
                <p className='text-gray-500 text-xs'>{discription}</p>
            </div>
            
        </div>
    );
};

export default SectionHeader;