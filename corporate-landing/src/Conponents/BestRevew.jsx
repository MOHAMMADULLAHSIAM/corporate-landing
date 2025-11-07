import React from 'react'
import Container from './Container'
import { BiSolidQuoteLeft } from "react-icons/bi";
import Pragraph from './Pragraph';
import { FaCircleCheck } from "react-icons/fa6";



const BestRevew = () => {
  return (
    <div>
      <Container>
        <div className='w-auto bg-[url(./assets/Varifiedcustomer.png)] bg-no-repeat bg-cover bg-center py-12 mt-[130px] rounded-[10px]'>
        <div className='bg-white rounded-2xl py-12 px-13 w-112 ms-[45px]'>
            <BiSolidQuoteLeft className='text-[40px] text-[#89D32A]' />
            <Pragraph children='This platform is one of the best companies I have dealt with in Indonesia. They’re always happy to help, and i wouldn’t hesitate to recommend them.' className='w-[324px] text-[25px] leading-[40px]'/>
            <h6 className='text-[#313131] text-xl font-bold mt-[30px]'>Daniel Anderson</h6>
            <div className='flex items-center gap-2'>
                <FaCircleCheck className='text-[#36B37E] text-sm' />
                <p className='text-[#676767] italic text-[16px]'>Verified customer</p>
            </div>
        </div>
        </div>
      </Container>
    </div>
  )
}

export default BestRevew
