import React, { Children } from 'react'

const Pragraph = ({className,children}) => {
  return (
    <div>
      <p className={`text-[#676767] text-[16px] ${className}`}>
        {children}
      </p>
    </div>
  )
}

export default Pragraph
