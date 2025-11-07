import React from 'react'
import Container from './Container'
import footerLogo from '../assets/navlogo.png'
import Pragraph from './Pragraph'
import { FaGoogle } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import FooterList from './FooterList';
import FooterLink from './FooterLink';
import Flex from '../Conponents/Flex';







const Footer = () => {
  return (
    <div className='py-32'>
      <Container>
        <Flex className='items-start justify-between flex-wrap'>
        <div>
        <div>
            <img src={footerLogo} alt="" className='w-52' />
        </div>
        <Pragraph children='Build a modern and creative website with crealand' className='text-[#676767] text-[16px] w-[219px] leading-7 mt-[15px] mb-8'/>
        <div className='flex flex-wrap items-center gap-[7px]'>
            <div className='w-10 h-10 bg-[#5a718430] rounded-full relative'>
                <FaGoogle className='top-1/2 left-1/2 absolute -translate-x-1/2 -translate-y-1/2 text-[#6A6A6A] text-[16px]' />
            </div>
            <div className='w-10 h-10 bg-[#5a718430] rounded-full relative'>
                <FaTwitter className='top-1/2 left-1/2 absolute -translate-x-1/2 -translate-y-1/2 text-[#6A6A6A] text-[16px]' />
            </div>
            <div className='w-10 h-10 bg-[#5a718430] rounded-full relative'>
                <FaInstagram className='top-1/2 left-1/2 absolute -translate-x-1/2 -translate-y-1/2 text-[#6A6A6A] text-[16px]' />
            </div>
            <div className='w-10 h-10 bg-[#5a718430] rounded-full relative'>
                <FaLinkedin  className='top-1/2 left-1/2 absolute -translate-x-1/2 -translate-y-1/2 text-[#6A6A6A] text-[16px]' />
            </div>
        </div>
        </div>
        <FooterList child="Product">
          <ul className='flex flex-col gap-6'>
            <FooterLink children="Landingpage"/>
            <FooterLink children="Features"/>
            <FooterLink children="Documentation"/>
            <FooterLink children="Referral Program"/>
            <FooterLink children="Pricing"/>
          </ul>
        </FooterList>
        <FooterList child="Services">
          <ul className='flex flex-col gap-6'>
            <FooterLink children="Documentation"/>
            <FooterLink children="Design"/>
            <FooterLink children="Themes"/>
            <FooterLink children="Illustrations"/>
            <FooterLink children="UI Kit"/>
          </ul>
        </FooterList>
        <FooterList child="Company">
          <ul className='flex flex-col gap-6'>
            <FooterLink children="About"/>
            <FooterLink children="Terms"/>
            <FooterLink children="Privacy"/>
            <FooterLink children="Careers"/>
          </ul>
        </FooterList>
        <FooterList child="More">
          <ul className='flex flex-col gap-6'>
            <FooterLink children="Documentation"/>
            <FooterLink children="License"/>
            <FooterLink children="Changelog"/>
          </ul>
        </FooterList>
        </Flex>
      </Container>
    </div>
  )
}

export default Footer
