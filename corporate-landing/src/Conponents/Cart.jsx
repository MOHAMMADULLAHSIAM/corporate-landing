import React, { Children } from 'react'
import { FaArrowRightLong } from "react-icons/fa6";


const Cart = ({icon,title,children,className}) => {
  return (
<div className={`w-[370px] shadow-xl rounded-[10px] py-10 px-12 hover:-translate-y-[107px] transition-transform ease-in-out ${className}`}>
      <div className='w-[92px] h-[92px] border-solid border-[#8ad32ac7] border-1 rounded-[10px] mx-auto relative'>
        {icon}
      </div>
      <h3 className='text-[#313131] font-bold text-2xl text-center pt-[30px] pb-5'>{title}</h3>
      {children}
      <div className='flex'>
      <a href="#" className='text-[#313131] text-[16px] mx-auto pt-6 font-bold'>Learn more  <FaArrowRightLong className='inline' /> </a>
      </div>
    </div>
  )
}

export default Cart
