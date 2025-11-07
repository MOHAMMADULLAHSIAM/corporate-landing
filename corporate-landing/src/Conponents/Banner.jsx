import React from 'react'
import Container from './Container'
import Pragraph from './Pragraph'
import Button from './Button'
import imgbnr from'../assets/imagebanner.png'

const Banner = () => {
  return (
    <div>
      <Container>
        <div className='mt-[130px] flex flex-wrap relative items-center justify-between'>
            <div>
                <h1 className='w-[587px] text-[70px] font-bold text-[#313131] leading-[90px]'>We Are Ready To Make Your New Life Happier.</h1>
                <Pragraph children='We work with several leading insurance companies to secure insurance coverages tailored to meet your needs.' className='w-[573px] text-[20px] mt-[30px] mb-10'/>
                <Button children='Get a consultation'/>
            </div>
            <div className='absolute right-[-183px]'>
                <img src={imgbnr} alt="" />
            </div>
        </div>
      </Container>
    </div>
  )
}

export default Banner
