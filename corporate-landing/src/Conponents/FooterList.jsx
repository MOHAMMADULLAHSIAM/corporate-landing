import React from 'react'

const FooterList = ({child,children}) => {
  return (
    <div>
      <ul>
        <li className='text-[#313131] text-lg font-bold   mb-[31px]'>{child}</li>
      </ul>
        {children}
    </div>
  )
}

export default FooterList
