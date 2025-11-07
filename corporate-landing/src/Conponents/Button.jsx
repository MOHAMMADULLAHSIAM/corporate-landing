import React, { Children } from 'react'

const Button = ({className,children}) => {
  return (
    <div>
      <div>
        <a href="#"className={ `bg-[#89D32A] rounded-[10px] text-xl font-bold text-white hover:bg-[#00B8D9] duration-200 py-[15px] px-[31px]   ${className}`}>
            {children}
        </a>
      </div>
    </div>
  )
}

export default Button
