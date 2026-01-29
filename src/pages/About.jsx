import React from 'react'
import Header from '../Components/Header'
import Footer from '../Components/Footer'
import AboutCard from '../Components/AboutCard'
import img from "../assets/images/about-img-1.webp"
import { FaCheckCircle } from 'react-icons/fa'
import Reviewsabout from '../Components/Reviews-about'
import { MdOutlineKeyboardArrowRight } from 'react-icons/md'
import VideoSection from '../Components/VideoSection'
import LatestNews from '../Components/LatestNews'

const About = () => {
  return (
    <>
<Header/>
<div className='bg-[url("https://quomodosoft.com/html/ecoshop/assets/images/homepage-one/page-title-banner.png")] p-16 sm:flex sm:flex-col sm:text-center gap-5'>
    <div className='text-center' >
        <a href="/" className='text-start'>Home/About Us</a>
        <h2 className='text-center font-bold text-4xl'>About Us</h2>
    </div>
</div>
<div>
    <AboutCard/>
</div>
<div className='flex lg:max-w-[73%] mx-auto mt-20 gap-10 sm:flex-col lg:flex-row'>
  <div className='lg:w-[600px] lg:h-[486px] p-5'>
    <img src={img} alt="" className='max-w-[100%]'  />
  </div>
  <div className='flex flex-col  items-start p-5'>
    <h3 className='font-bold text-3xl mb-5'>Know More About Us?</h3>
    <p className='max-w-lg'>
      It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. It is a long established fact a that a reader will be distracted by the readable content of a page when our looking at its layout.
    </p>
    <ul className='flex flex-col gap-5 mt-5'>
      <li className='flex gap-3'>
        <span className='text-green-600 text-2xl'><FaCheckCircle /></span>
        <span>Complete Sanitization and cleaning of bathroom</span>
      </li>
      <li className='flex gap-3'>
        <span className='text-green-600 text-2xl'><FaCheckCircle /></span>
        <span>when looking at its layout. It is a long established fact</span>
      </li>
      <li className='flex gap-3'>
        <span className='text-green-600 text-2xl'><FaCheckCircle /></span>
        <span>Complete Sanitization and cleaning of bathroom</span>
      </li>
    </ul>
    <a href="#" className='inline-flex bg-green-500 rounded-md px-8 py-2 my-10 text-white font-medium hover:bg-black'>Contact Us <MdOutlineKeyboardArrowRight className='mt-1' /></a>
  </div>
</div>
<div>
  <Reviewsabout/>
</div>
<div>
  <VideoSection />
</div>
<div>
  <LatestNews/>
</div>
<Footer />
    </>
  )
}

export default About