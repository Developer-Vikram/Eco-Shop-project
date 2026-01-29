import React from 'react'
import { CiMail } from "react-icons/ci";
import { FaFacebook, FaInstagram, FaYoutube } from 'react-icons/fa6';
import { IoLocationOutline } from 'react-icons/io5';
import { MdMailOutline, MdOutlineLocalPhone, MdOutlineMailOutline } from 'react-icons/md';
import { Link } from 'react-router-dom';


const Footer = () => {
  return (
    <>
    {/* ===================Footer Top Section================ */}
    <div className='relative '>

   
    <section className='w-full lg:bottom-96 sm:-top-56 absolute  '>
    <div className='bg-[url("https://quomodosoft.com/html/ecoshop/assets/images/homepage-one/footer-top-bg.webp")] bg-center bg-no-repeat h-[460px] bg-transparent '>
    
    <div className='flex items-center justify-center align-middle flex-col sm:px-2 pt-32 text-center  lg:ml-64'>
      <h3 className='font-bold text-3xl text-white '>Get 20% Off Discount Coupon</h3>
      <p className='font-medium text-white mt-5'>by Subscribe our Newsletter</p>
      <span className='mt-8 flex '>
        <span className='bg-white rounded-tl-md rounded-bl-md text-2xl text-gray-500'><CiMail className='lg:mt-5 sm:mt-5 ml-5' /></span>
      <input type="text" placeholder='Enter Email' className=' lg:py-5 sm:py-2 sm:px-2 '/>
      <button className='bg-[#febb37] lg:py-5 lg:px-6 sm:px-3 sm:py-2 rounded-tr-md rounded-br-md'>Get the Coupon</button>
      </span>
    </div>
    </div>
    </section>


      {/* ===============Bottom Footer========================== */}


    <section className='bg-[#1D1D1D]  '>
      <>
      <div className='lg:max-w-[73%] mx-auto text-white lg:grid lg:grid-cols-4 sm:mt-64 sm:pt-60 lg:pt-72 sm:px-4'>
        <div className=''>
        <div>
          <img src="https://quomodosoft.com/html/ecoshop/assets/images/logos/footer-logo.webp" className='mb-10' alt="" />
        </div>
        <ul className='text-gray-400 leading-loose font-normal'>
          <Link to={"/order"}>
          <li className='mb-5 hover:cursor-pointer hover:text-green-600 hover:underline'>Track Order</li>
          </Link>
          <Link to={"/refund"}>
          <li className='mb-5 hover:cursor-pointer hover:text-green-600 hover:underline'>Delivery and Returns</li>
          </Link>
          <li className='mb-5 hover:cursor-pointer hover:text-green-600 hover:underline'>Warranty</li>
        </ul>
        </div>

        <div>
          <h4 className='font-semibold text-xl mb-7'>About</h4>
          <ul className='text-gray-400 font-normal'>
            <Link to={"/about"}>
            <li className='mb-5 hover:cursor-pointer hover:text-green-600 hover:underline'>Rev's Story</li>
            <li className='mb-5 hover:cursor-pointer hover:text-green-600 hover:underline'>Work with Us</li>
            <li className='mb-5 hover:cursor-pointer hover:text-green-600 hover:underline'>Corporate News</li>
            <li className='mb-5 hover:cursor-pointer hover:text-green-600 hover:underline'>Investers</li>
            </Link>
          </ul>
        </div>

        <div>
          <h4 className='font-semibold text-xl mb-7'>Usefull Links</h4>
          <ul className='text-gray-400 leading-loose font-normal'>
            <Link to={"/payment"}>
          <li className='mb-5 hover:cursor-pointer hover:text-green-600 hover:underline'>Secure Payment</li>
          </Link>
          <Link to={"/privacy-policy"} >
          <li className='mb-5 hover:cursor-pointer hover:text-green-600 hover:underline'>Privacy Pollicy</li>
          </Link>
          <Link to={"/terms-conditins"}>
          <li className='mb-5 hover:cursor-pointer hover:text-green-600 hover:underline'>Terms of use</li>
          </Link>
          <li className='mb-5 hover:cursor-pointer hover:text-green-600 hover:underline'>Archived products</li>
          </ul>
        </div>

        <div className='flex flex-col items-start justify-start place-items-start content-start'>
          <ul>
          <h4 className='font-semibold text-xl mb-7'>Contact Info</h4>
          <div className='flex sm:ml-2 align-middle lg:mr-28 gap-2'>
            <div className="w-24 h-24 flex items-center justify-center">
                <span className="w-10 h-10 rounded-full border text-xl flex items-center justify-center"><IoLocationOutline /></span>
            </div>
            <div className='mt-4 '>
              <h4>Address</h4>
              <p className='text-gray-400'>4517 Washington Ave. Manchester, Kentucky 39495</p>
            </div>
          </div>

          <div className='flex  items-center justify-center align-middle mr-36'>
            <div className="w-24 h-24 flex items-center justify-center">
                <span className="w-10 h-10 rounded-full border text-xl flex items-center justify-center"><MdOutlineLocalPhone /></span>
            </div>
            <div>
              <h4>Phone</h4>
              <p className='text-gray-400'>+880171889547</p>
            </div>
          </div>

          <div className='flex  items-center align-middle mr-32'>
            <div className="w-24 h-24 flex items-center justify-center">
                <span className="w-10 h-10 rounded-full border text-xl flex items-center justify-center"><MdOutlineMailOutline /></span>
            </div>
            <div>
              <h4>Email</h4>
              <p className='text-gray-400'>Demo@gmail.com</p>
            </div>
          </div>
          </ul>
        </div>
      </div>
      <hr />
      <div className='flex lg:justify-between sm:flex-col lg:max-w-[73%] mx-auto sm:justify-center sm:items-center'>
        <div className='text-gray-400 text-xl flex gap-4 mt-2 sm:text-center sm:pl-2'>
          <FaInstagram className='hover:text-pink-700' />
          <FaFacebook className='hover:text-blue-600'/>
          <FaYoutube className='hover:text-red-600' />
          <p>
            ©2024 <span className='text-green-700 font-bold'>Quomodosoft</span> All rights reserved
          </p>
        </div>
        <div className='mt-2 pb-4'>
          <img src="https://quomodosoft.com/html/ecoshop/assets/images/homepage-one/payment-img.png" alt="" />
        </div>
      </div>
      </>
    </section>
    </div>
    </>
  )
}

export default Footer