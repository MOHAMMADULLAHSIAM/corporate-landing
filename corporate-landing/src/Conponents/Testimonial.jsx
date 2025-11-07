import React from 'react'
import Container from './Container'
import Conten from './Conten'
import Pragraph from './Pragraph'
import Button from './Button'
import CustomerRevew from './CustomerRevew'
import firstRevew from '../assets/firstRevew.png'
import secoundRevew from '../assets/secoundRevew.png'
import thirdRevew from '../assets/thirdRevew.png'
import Flex from './Flex'

const Testimonial = () => {
  return (
    <div>
      <Container>
        <Conten topics="testimonial" child="What Our Customer Have To Says">
            <Pragraph children="We share common trends, strategies ideas, Opinion, short & log stories from the team behind company" className='w-[477px] text-center mx-auto'/>
        </Conten>
        <Flex className="flex-wrap justify-between mt-12">
        <CustomerRevew h6="Viola Manisa" profile={firstRevew}></CustomerRevew>
        <CustomerRevew h6="Viola Manisa" profile={secoundRevew}></CustomerRevew>
        <CustomerRevew h6="Viola Manisa" profile={thirdRevew}></CustomerRevew>
        </Flex>
      </Container>
    </div>
  )
}

export default Testimonial
