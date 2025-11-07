import React from 'react'
import { FaRegStar } from "react-icons/fa";
import { FaCircleCheck } from "react-icons/fa6";

import Flex from './Flex';
import Pragraph from './Pragraph';


const CustomerRevew = ({ profile,h6 }) => {
    return (
        <div className='py-14 px-13  rounded-[10px] shadow-[0_20px_50px_rgba(0,0,0,0.05)]'>
            <Flex className="text-[#F3A100] text-[17px]  gap-[9px] font-bold">
                <FaRegStar />
                <FaRegStar />
                <FaRegStar />
                <FaRegStar />
                <FaRegStar />
            </Flex>
            <Pragraph className="w-[248px] leading-8 mt-5 mb-8">I received great customer service from the specialists who helped me. I would recommend to anyone who wants quality.</Pragraph>
            <Flex className="gap-4">
                <div className='h-10 w-10 rounded-full'>
                    <img src={profile} />
                </div>
                <div>
                    <h6 className='text-xl font-semibold'>{h6}</h6>
                    <div className='flex items-center gap-2'>
                        <FaCircleCheck className='text-[#36B37E] text-[16px]' />
                        <p className='text-[#676767] italic text-[14px]'>Verified customer</p>
                    </div>
                </div>
            </Flex>
        </div>
    )
}

export default CustomerRevew
