import React from 'react'
import Pragraph from './Pragraph'

const Conten = ({topics,child,children}) => {
  return (
    <div>
      <h5 className={`font-bold text-[#89D32A] text-[16px] text-center`}>
        {topics}
      </h5>
      <div className='w-[262px] border-1 border-dashed mx-auto mt-5'></div>
      <h2 className='text-[#313131] font-bold text-[40px] text-center mt-[30px] mb-5'>
        {child}
      </h2>
      {children}
    </div>
  )
}

export default Conten
