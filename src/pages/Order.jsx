import React from 'react'
import Header from '../Components/Header'
import { FaTruckFast } from 'react-icons/fa6'
import Footer from '../Components/Footer'

const Order = () => {
  return (
    <>
    <Header/>
    <div className='bg-[url("https://quomodosoft.com/html/ecoshop/assets/images/homepage-one/page-title-banner.png")] p-16 sm:flex sm:flex-col  sm:text-center gap-5'>
    <a href="/" className='text-start'>Home/Order</a>
    <h3 className='text-center font-bold text-3xl'>Order</h3>
    </div>

    <div className='lg:mx-72  lg:p-10 sm:p-3 rounded-lg'>
      <div>
      <h5 className='font-bold text-2xl'>Track Your Order</h5>
      <p className='font-medium text-gray-400'>Enter your order taracking number and your secreet id.</p>
      </div>
      <div className='grid lg:grid-cols-2 sm:grid-cols-1 shadow-lg mt-10 p-5 pb-10 justify-between '>
      <div className='max-w-[100%]' >
      <div className='w-[100%] '>
        <p className='font-medium text-gray-500'>Order Tracking Number**</p>
        <input type="number" placeholder='Order Number' className='border-[0.5px] border-green-200 h-12  text-start w-[99%] px-5 justify-between mb-5 mt-1' />
        <p className='font-medium text-gray-500'>Delivery Date</p>
        <input type="date"  className='h-12 w-[99%] px-5 border-[0.5px] border-green-200 mb-10 mt-1'/>
        <a href="#" className='bg-green-500  px-8 py-4 rounded-sm text-white'>Track Now</a>
      </div>
      
      </div>
      <div className='lg:ml-5 sm:mt-10 pb-10'>
        <img src="https://quomodosoft.com/html/ecoshop/assets/images/homepage-one/order.png" alt="" className=' h-64  bg-cover bg-center' />
      </div>
      </div>
    </div>
    <Footer/>
    </>
  )
}

export default Order