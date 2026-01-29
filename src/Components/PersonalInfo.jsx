import React from 'react'
import logo from "../assets/images/upload.webp"
import { FaPen } from 'react-icons/fa6'

const PersonalInfo = () => {
  return (
    <>
    <div className='grid lg:grid-cols-2 sm:grid-cols-1 gap-10 py-10'>
        <div className="flex flex-col gap-6 mt-6">

                            {/* First + Last Name */}
                            <div className="flex lg:flex-row sm:flex-col gap-4">
                                <span className="flex flex-col gap-2 w-full">
                                    <label className="text-gray-400 font-medium">First Name*</label>
                                    <input
                                        type="text"
                                        placeholder="First Name"
                                        className="w-full border px-3 py-3 rounded-lg bg-green-50"
                                    />
                                </span>

                                <span className="flex flex-col gap-2 w-full">
                                    <label className="text-gray-400 font-medium">Last Name*</label>
                                    <input
                                        type="text"
                                        placeholder="Last Name"
                                        className="w-full border px-3 py-3 rounded-lg bg-green-50"
                                    />
                                </span>
                            </div>

                            {/* Email + Phone Number */}
                            <div className="flex lg:flex-row sm:flex-col gap-4">
                                <span className="flex flex-col gap-2 w-full">
                                    <label className="text-gray-400 font-medium">Email*</label>
                                    <input
                                        type="text"
                                        placeholder="user@gmail.com"
                                        className="w-full border px-3 py-3 rounded-lg bg-green-50"
                                    />
                                </span>

                                <span className="flex flex-col gap-2 w-full">
                                    <label className="text-gray-400 font-medium">Phone*</label>
                                    <input
                                        type="text"
                                        placeholder="+0987654321"
                                        className="w-full border px-3 py-3 rounded-lg bg-green-50"
                                    />
                                </span>
                            </div>

                            {/* ======================Country======================== */}

                            <div className="flex flex-col gap-2 w-full text-black">
                                <label className="text-gray-400 font-medium">Country</label>
                                <select name="" id="" className="w-full border px-4 py-3 rounded-lg bg-green-50">
                                    <option value="">choose....</option>
                                    <option value="">India</option>
                                    <option value="">United States</option>
                                    <option value="">Brazil</option>
                                    <option value="">Nepal</option>
                                    <option value="">Australia</option>
                                    <option value="">Chaina</option>
                                    <option value="">Maxico</option>
                                    <option value="">France</option>
                                </select>
                                
                            </div>

                            {/* ==============Address============= */}

                            <div className="flex flex-col gap-2 w-full">
                                <label className="text-gray-400 font-medium">Address*</label>
                                <input
                                    type="text"
                                    placeholder="Enter your address"
                                    className="w-full border px-3 py-3 rounded-lg bg-green-50"
                                />
                            </div>

                            {/* Town / city & zip code */}
                            <div className="flex sm:flex-col lg:flex-row gap-4">
                                <span className="flex flex-col gap-2 w-full">
                                    <label className="text-gray-400 font-medium">Town/city*</label>
                                    <select name="" id="" className="w-full border px-4 py-3 rounded-lg bg-green-50">
                                        <option value="">Choose.......</option>
                                        <option value="">Noida</option>
                                        <option value="">Gurugram</option>
                                        <option value="">Thane</option>
                                        <option value="">Muzaffarpur</option>
                                        <option value="">California</option>
                                        <option value="">New York</option>
                                        <option value="">Kathmandu</option>
                                        <option value="">Pokhra</option>
                                        <option value="">Paris</option>
                                        <option value="">Bijing</option>
                                        <option value="">Sydney</option>
                                    </select>
                                </span>

                                <span className="flex flex-col gap-2 w-full">
                                    <label className="text-gray-400 font-medium">Post code / Zip code*</label>
                                    <input
                                        type="number"
                                        placeholder="000000"
                                        className="w-full border px-3 py-3 rounded-lg bg-green-50"
                                    />
                                </span>
                            </div>

                            <div className='flex gap-10 items-center'>
                                <a href="" className='text-red-500 font-medium'>cancel</a>
                                <a href="" className='font-medium text-white bg-green-600 py-3 px-6 rounded-lg'>Update profile</a>
                            </div>
        </div>
                        <div>
                            <div className='flex flex-col gap-4 items-center mt-10'>
                                <h3 className='text-2xl font-bold'>Update Logo</h3>
                                <p>Size300x300. Gifs work too.Max 5mb.</p>
                                
                            </div>
                            <div className='flex  justify-center mt-10 relative'>
                                <img src={logo} alt="" className='h-44 w-44 rounded-full border-green-600 border'  />
                                <div className='w-8 h-8 bg-green-600 rounded-full flex justify-center items-center text-white absolute lg:-bottom-0 lg:left-[265px] sm:-bottom-3'>
                                    <FaPen />
                                </div>
                                
                            </div>
                        </div>
    </div>
    </>
  )
}

export default PersonalInfo