import React from 'react'
import Conten from './Conten'
import Pragraph from './Pragraph'
import BenefitsCart from './BenefitsCart'
import { FaReact } from "react-icons/fa";
import Container from './Container';
import { FaHandHoldingDollar } from "react-icons/fa6";
import { IoShieldCheckmark } from "react-icons/io5";
import { ImHeadphones } from "react-icons/im";
import { AiFillLike } from "react-icons/ai";







const YourBenefits = () => {
  return (
    <div className='mt-[130px]'>
      <Container>
        <Conten topics='your benefits' child='We’re Your Right Insurance Advocate'>
          <Pragraph children='We work with several leading insurance companies to secure insurance coverages tailored to meet your needs.' className='mx-auto text-center w-[537px]' />
        </Conten>
        <div className='flex flex-wrap items-center justify-center gap-7 mt-[48px]'>
          <BenefitsCart icon={<FaReact className='text-[#89D32A] text-[37px] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 ' />} title='We’re unbiased'>
          <Pragraph children="Our online tools help you decide what product is best for you. We’re here to insurance plan you choose. " className="w-[286px] text-center mx-auto leading-8" />
          </BenefitsCart>
          <BenefitsCart icon={<FaHandHoldingDollar  className='text-[#89D32A] text-[37px] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 ' />} title='We have the best prices'>
          <Pragraph children="Our insurance plans offers are priced the same everywhere else. We just make them easier for you to find. " className="w-[281px] text-center mx-auto leading-8" />
          </BenefitsCart>
          <BenefitsCart icon={<IoShieldCheckmark className='text-[#8ad32a] text-[37px] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 ' />} title='We’re your insurance advocate'>
          <Pragraph children="Our online tools help you decide what product is best for you. We’re here to insurance plan you choose. " className="w-[286px] text-center mx-auto leading-8" />
          </BenefitsCart>
          <BenefitsCart icon={<ImHeadphones className='text-[#8ad32a] text-[37px] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 ' />} title='We’re available 24/7'>
          <Pragraph children="We have your back 24/7 between our online chat function, email and telephone support. " className="w-[282px] text-center mx-auto leading-8" />
          </BenefitsCart>
          <BenefitsCart icon={<AiFillLike  className='text-[#8ad32a] text-[37px] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 ' />} title='We make insurance simple'>
          <Pragraph children="We’re commited to making applying forinsurance as simple as can  be for our customers. " className="w-[301px] text-center mx-auto leading-8" />
          </BenefitsCart>
        </div>
      </Container>
    </div>
  )
}

export default YourBenefits
