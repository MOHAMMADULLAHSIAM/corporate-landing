import React from 'react'

const BenefitsCart = ({icon,title,children}) => {
  return (
    <div className='w-[370px] shadow-xl/10 py-[55px]  hover:shadow-xl/50 rounded-[10px]  transition-transform ease-in-out '>
      <div className='w-[72px] h-[72px] border-solid border-[#8ad32a3c] border-1 rounded-[10px] mx-auto relative'>
        {icon}
      </div>
      <h5 className='font-bold text-[22px] text-center w-[345px] mt-[30px] mb-2.5'>
        {title}
      </h5>
      {children}
    </div>
  )
}

export default BenefitsCart
