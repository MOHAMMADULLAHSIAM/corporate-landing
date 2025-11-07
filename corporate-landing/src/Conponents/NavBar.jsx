import React from 'react'
import Container from './Container'
import logo from '../assets/navlogo.png'
import { NavLink } from 'react-router'
import Button from './Button'
import vector from '../assets/vector.png'

const NavBar = () => {
  return (
    <div>
      <nav className='mt-[51px]'>
        <div className='absolute top-0 -z-10' >
            <img src={vector} alt="" />
        </div>
        <Container>
            <div className='flex gap-26 items-center'>
                <div><img src={logo} alt="" /></div>
                <ul className='flex gap-[38px]'>
                    <li><NavLink to="/" className="text-[#676767] text-[16px] hover:text-[#89D32A] duration-150">Home</NavLink></li>
                    <li><NavLink to="/Page" className="text-[#676767] text-[16px] hover:text-[#89D32A] duration-150">Pages</NavLink></li>
                    <li><NavLink to="/Service" className="text-[#676767] text-[16px] hover:text-[#89D32A] duration-150">Services</NavLink></li>
                    <li><NavLink to="/Portfolio" className="text-[#676767] text-[16px] hover:text-[#89D32A] duration-150">Portfolio</NavLink></li>
                    <li><NavLink to="/Blog" className="text-[#676767] text-[16px] hover:text-[#89D32A] duration-150">Blog</NavLink></li>
                    <li><NavLink to="/Contact" className="text-[#676767] text-[16px] hover:text-[#89D32A] duration-150">Contact Us</NavLink></li>
                </ul>
                <Button children="Call Now" />
            </div>
        </Container>
      </nav>
    </div>
  )
}

export default NavBar
