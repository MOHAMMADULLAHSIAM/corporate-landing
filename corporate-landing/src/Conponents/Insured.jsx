import React from 'react'
import Container from './Container'
import Button from './Button'
import Pragraph from './Pragraph'

const Insured = () => {
  return (
    <div className='bg-[#313131] mt-32 py-32'>
      <Container>
        <div className=' '>
            <h2 className='text-[40px]  text-white font-bold w-[893px] text-center mx-auto'>
                Ready To Get Insured? Submit Your Request And Hear Back As Soon As Tomorroe.
            </h2>
            <form className='flex items-center justify-center gap-2 pt-5 pb-[30px]'>
                <input type="email" placeholder='Your Email' className='bg-white h-[56px] w-80 rounded-[10px] outline-none pl-4 font-medium' />
                <Button children='Get Started'/>
            </form>
            <Pragraph children='Get a response tomorrow if you submit by 9pm today. If we received after 9pm will get a reponse the following day.'  className="text-white opacity-75 text-[16px] w-[555px] text-center mx-auto leading-7"/>
        </div>
      </Container>
    </div>
  )
}

export default Insured
