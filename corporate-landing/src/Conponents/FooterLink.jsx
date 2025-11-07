import React from 'react'
import { Link } from 'react-router';

const FooterLink = ({children}) => {
  return (
    <div>
      <li className='text-[16px] text-[#676767]'>
        <Link to="/">{children}</Link>
      </li>
    </div>
  )
}

export default FooterLink
