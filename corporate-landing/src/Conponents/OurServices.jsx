import React from 'react'
import Container from './Container'
import Conten from './Conten'
import Pragraph from './Pragraph'
import Cart from './Cart'
import { FaHouse } from "react-icons/fa6";
import { FaHandHoldingDroplet } from "react-icons/fa6";
import { FaCarSide } from "react-icons/fa";




const OurServices = () => {
  return (
    <div>
      <Container>
        <div className='mt-53 w-[746px] mx-auto'>
            <Conten topics='OUR SERVICES' child='Insurance made simple for you'>
                <Pragraph children="We work with several leading insurance companies to secure insurance coverages tailored to meet your needs." className='mx-auto text-center w-[537px]'/>
            </Conten>
        </div>
        <div className='mt-[155px] flex justify-between gap-[30px]'>
            <Cart icon={<FaHouse className='text-[#89D32A] text-[48px] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 ' />} title='Home insurance'>
                <Pragraph children='Home insurance is a type of insurance policy that provides cover for your home. ' className='w-[275px] text-center mx-auto leading-[28px]'/>
            </Cart>
            <Cart icon={<FaHandHoldingDroplet className='text-[#89D32A] text-[48px] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2' />} title='Life Insurance'>
                <Pragraph children='Helping you bridge gaps in your health care coverage during times of transition ' className='w-[242px] text-center mx-auto leading-[28px]'/>
            </Cart>
            <Cart icon={<FaCarSide className='text-[#89D32A] text-[48px] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2' />} title='Car Insurance'>
                <Pragraph children='Car insurance is a type of insurance policy that provides cover for your car. ' className='w-[228px] text-center mx-auto leading-[28px]'/>
            </Cart>
        </div>
      </Container>
    </div>
  )
}

export default OurServices
