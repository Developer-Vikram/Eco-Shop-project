import React from 'react'
import Header from '../Components/Header'
import Footer from '../Components/Footer'
import cover from "../assets/images/sallers-cover.png"
import logo from "../assets/images/upload.webp"
import { FaPen } from 'react-icons/fa6'

const SalerLogin = () => {
  return (
    <>
    <div>
        <Header />
    </div>
     <div className='bg-[url("https://quomodosoft.com/html/ecoshop/assets/images/homepage-one/page-title-banner.png")] p-16 sm:flex sm:flex-col  sm:text-center gap-5'>
    <a href="/" className='lg:text-start'>Home/Seller Application</a>
    <h3 className='font-bold text-3xl text-center'>Become a Seller!</h3>
    </div>
    <section>
        <div className='lg:max-w-[73%] mx-auto grid lg:grid-cols-2 gap-20 lg:p-10 rounded-xl shadow-lg mt-32'>
            <div>
            <div className='flex flex-col sm:px-5'>
                <h5 className='font-bold text-xl '>Seller Information</h5>
                <p className='text-gray-400'>Fill the form below or write us We will help you as soon as possible</p>
                <label htmlFor="" className='mt-10 text-gray-400'>Email Address*</label>
                <input type="text" placeholder='Enter Your Email Address'  className='border py-3 px-2'/>
                <span className='flex flex-col mt-5'>
                    <label htmlFor="" className='text-gray-400'>Phone*</label>
                    <input type="number" name="" placeholder='+1234567890' id="" className='border py-3 px-2'/>
                </span>
            </div>
            <div className='flex flex-col gap-10 sm:px-5'>
                <div>
                    <h5 className='font-bold text-xl mt-14'>Shop Information</h5>
                    <p className='text-gray-400'>Fill the form below or write us We will help you as soon as possible</p>
                </div>
                <div className='flex flex-col gap-2'>
                    <label htmlFor="" className='text-gray-400'>Shop Name*</label>
                    <input type="text" placeholder='Name' className='border py-3 px-2'/>
                </div>
                <div className='flex flex-col gap-2'>
                    <label htmlFor="" className='text-gray-400'>Address*</label>
                    <input type="text" placeholder='Address' className='border py-3 px-2' />
                </div>
                <div className="flex gap-2">
                    <input type="checkbox" name="" id="" />
                    <p>I agree all terms and condition in EcoShop</p>
                </div>
                <div  className='flex flex-col'>
                <a href="#" className='bg-green-600 text-white font-bold py-5 text-center rounded-md'>Create a Saller Account</a>
                <span className='text-gray-600 mt-3'>
                    Already have an Account?
                    <a href="#" className='text-black font-semibold ml-2'>Log in</a>
                </span>
                </div>
            </div>
            </div>
            <div className='flex flex-col gap-20 p-8'>
                <div className='flex flex-col '>
                    <span className='text-start'>
                    <h5 className='font-bold text-xl'>Update Logo</h5>
                    <p className='text-gray-500 mt-3'>Profile of at least Size300x300. Gifs work too.Max 5mb.</p>
                    </span>
                    <div className='inline-flex  justify-center mt-10 relative'>
                        <img src={logo} alt="" className='h-44 w-44 rounded-full border-green-600 border' />
                        <div className='w-8 h-8 bg-green-600 rounded-full flex justify-center items-center text-white absolute lg:-bottom-1 lg:left-[292px] sm:-bottom-3'>
                        <FaPen />
                    </div>
                    </div>
                
                </div>
                <div className='flex flex-col'>
                    <h5 className='font-bold text-xl'>Update Cover</h5>
                    <p className='text-gray-500 mt-3'>Cover of at least Size 1170x920.</p>
                    <div className='relative'>
                        <img src={cover} alt="" className='w-[465px] h-[150px] bg-cover border-green-600 border'/>
                        
                        <div className='w-8 h-8 bg-green-600 rounded-full flex justify-center items-center text-white absolute -bottom-3 right-24'>
                        <FaPen />
                    </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
    <div>
        <Footer />
    </div>
    </>
  )
}

export default SalerLogin