import React from 'react'
import NavBar from '../Conponents/NavBar'
import Banner from '../Conponents/Banner'
import OurServices from '../Conponents/OurServices'
import BestRevew from '../Conponents/BestRevew'
import YourBenefits from '../Conponents/YourBenefits'
import OurTips from '../Conponents/OurTips'
import Testimonial from '../Conponents/Testimonial'
import Insured from '../Conponents/Insured'

const Home = () => {
  return (
    <div>
      <Banner/>
      <OurServices/>
      <BestRevew/>
      <YourBenefits/>
      <OurTips/>
      <Testimonial/>
      <Insured/>
    </div>
  )
}

export default Home
