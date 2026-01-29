import React, { useState } from 'react'

const Address = () => {
    const [showCard, setShowCard] = useState (false);
  return (
    <>
    <section>
        <div className='flex sm:flex-col sm:gap-4 lg:flex-row  justify-evenly'>
            <div className='bg-gray-100 pr-20 px-10 py-10 rounded-lg'>
                <h3 className='font-bold text-xl mb-5'>Address-1</h3>
            <div className='flex gap-8'>
                <ul className='flex flex-col gap-5 font-medium'>
                    <li>Name:</li>
                    <li>Email:</li>
                    <li>Phone:</li>
                    <li>City:</li>
                    <li>Zip:</li>
                </ul>
                <ul className='flex flex-col gap-5 font-medium'>
                    <li>Vikram</li>
                    <li>contact.me@gmail.com</li>
                    <li>+91 0987654321</li>
                    <li>Noida</li>
                    <li>201308</li>
                </ul>
            </div>
            </div>
            
            <div className='bg-gray-100 pr-20 px-10 py-10 rounded-lg'>
                <h3 className='font-bold text-xl mb-5'>Address-2</h3>
            <div className='flex gap-8'>
                <ul className='flex flex-col gap-5 font-medium'>
                    
                    <li>Name:</li>
                    <li>Email:</li>
                    <li>Phone:</li>
                    <li>City:</li>
                    <li>Zip:</li>
                </ul>
                <ul className='flex flex-col gap-5 font-medium'>
                    <li>Thakur</li>
                    <li>contact.me@gmail.com</li>
                    <li>+91 1234567890</li>
                    <li>G.Noida</li>
                    <li>110098</li>
                </ul>
            </div>
            </div>
        </div>

        {/* ================onClick Event================== */}

        <div className='flex pl-16 mt-10'>
            <button onClick={() => setShowCard(true)}
            className='bg-green-600 py-4 px-6 text-white rounded-lg'>
                Add New Address
            </button>
        </div>
        {showCard &&(
            <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
            <div className="bg-white lg:w-[500px] sm:w-80 rounded-xl p-6 pt-10 pb-20 ">
                <div className='flex justify-between'>
                    <h3 className='font-bold text-xl mb-4'>Add New Address</h3>
                <button onClick={() => setShowCard(false)}
                    className="text-xl font-bold">
                    x
                </button>
                </div>
                <form action="">
                    <div className='flex flex-col gap-5'>
                    <div className='flex lg:flex-row sm:flex-col gap-3'>
                        <span>
                            <label htmlFor="">First Name*</label>
                            <input type="text" placeholder='First name' className='border py-3 px-3 rounded-lg w-full' />
                        </span>

                        <span>
                            <label htmlFor="">Last Name*</label>
                            <input type="text" placeholder='Last name' className='border py-3 px-3 rounded-lg w-full' />
                        </span>
                    </div>

                    <div className='flex flex-row gap-3 lg:flex-row sm:flex-col'>
                        <span>
                            <label htmlFor="">Email Address*</label>
                            <input type="email" placeholder='user@gmail.com' className='border py-3 px-3 rounded-lg w-full' />
                        </span>

                        <span className='flex sm:flex-col lg:block'>
                            <label htmlFor="">Phone*</label>
                            <input type="text" placeholder='+91 123456890' className='border py-3 px-3 rounded-lg w-full' />
                        </span>
                    </div>

                <span className='flex flex-col'>
                    <label htmlFor="">Address*</label>
                    <input type="text" placeholder='Address' className='border py-3 px-3 rounded-lg w-full' />
                </span>

                    <div className='flex flex-row gap-3 lg:flex-row sm:flex-col'>
                        <span className='w-full'>
                            <label htmlFor="">Town*</label>
                            <select className='border py-3 px-3 rounded-lg w-full'>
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

                        <span>
                            <label htmlFor="">Pin Code / Zip code*</label>
                            <input type="number" placeholder='******' className='border py-3 px-3 rounded-lg w-full' />
                        </span>
                    </div>
                    </div>
                </form>
                <div className='flex justify-center w-full items-center text-center mt-10'>
                    <a href="" className='bg-green-600 text-white py-3 px-4 rounded-lg w-full'>Add Address</a>
                </div>
            </div>
        </div>
        )}
    </section>
    </>
  )
}

export default Address