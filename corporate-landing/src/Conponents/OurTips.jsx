import React from 'react'
import Container from './Container'
import Conten from './Conten'
import Pragraph from './Pragraph'
import image1 from '../assets/tipsimage1.png'
import image2 from '../assets/tipsimage2.png'
import image3 from '../assets/tipsimage3.png'

const OurTips = () => {
  return (
    <div className='my-[120px]'>
      <Container>
        <Conten topics='our tips for you' child='Reinventing Your Protection'>
            <Pragraph children='We share common trends, strategies ideas, opinion, short & log stories from the team behind company' className=" w-[475px] text-center mx-auto"/>
        </Conten>
        <div className='flex flex-wrap items-center justify-between mt-12'>
            <div>
                <img src={image1} alt="" />
            </div>
            <div>
                <img src={image2} alt="" />
                <div>
                    <h3 className='text-[#313131] font-semibold text-[25px] leading-[40px] w-[326px] text-center mx-auto mt-5 mb-2.5'>How to prevent and protect your family from Carbon monoxide</h3>
                    <Pragraph children="We share common trends, strategies ideas, opinion, short & log stories from the team behind company." className="w-[308px] text-center mx-auto"/>
                </div>
            </div>
            <div>
                <img src={image3} alt="" />
            </div>
        </div>
      </Container>
    </div>
  )
}

export default OurTips
