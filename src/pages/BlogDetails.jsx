import React from 'react'
import Footer from '../Components/Footer'
import Header from '../Components/Header'
import HeroImg from "../assets/images/blog-img-5.webp"
import img1 from "../assets/images/blog-img-1.webp"
import img2 from "../assets/images/blog-img-2.webp"
import img3 from "../assets/images/blog-img-3.webp"
import img4 from "../assets/images/newsletter.webp"

import { CiUser } from 'react-icons/ci'
import { MdOutlineComment } from 'react-icons/md'
import { IoCalendarNumberOutline, IoSearchSharp } from 'react-icons/io5'
import { FaFacebook } from 'react-icons/fa6'
import { AiFillTwitterCircle } from 'react-icons/ai'

const BlogDetails = () => {

    const PostCard = [
        {
            id: 1,
            name: "Business-to-consumer that...",
            image: img1,
            date: "21 January 2026",
        },
        {
            id: 2,
            name: "15 Best WordPress Newspaper Themes....",
            image: img2,
            date: "16 January 2026"
        },
        {
            id: 3,
            name: "6 Best WordPress E-commerce Plugins...",
            image: img3,
            date: "20 December 2025"
        },
    ]
    return (
        <>
            <div>
                <Header />
            </div>
            <div className='bg-[url("https://quomodosoft.com/html/ecoshop/assets/images/homepage-one/page-title-banner.png")]'>
                <div className='sm:flex sm:flex-col gap-5 lg:block sm:text-center lg:text-start px-4 py-16 lg:max-w-[73%] mx-auto'>
                    <a href="/">Home/Blog-Details</a>
                    <h3 className='font-bold text-3xl text-center'>Blog Details</h3>
                </div>
            </div>
            <section className='max-w-[100%] lg:mt-28'>
                <div className='lg:max-w-[72%] sm:max-w-[95%] mx-auto flex sm:flex-col lg:flex-row gap-10'>
                    <div className='overflow-hidden group transition-shadow duration-500'>
                        <div className='overflow-hidden'>
                            <img src={HeroImg} alt="" className='w-[100%] object-cover transition-transform duration-500 group-hover:scale-110' />
                        </div>
                        <div>
                            <div className='flex gap-10 mt-5'>
                                <span className='inline-flex gap-2'><CiUser className='text-green-400 text-xl mt-1' /> By Admin</span>
                                <span className='inline-flex gap-2'><MdOutlineComment className='text-green-400 text-xl mt-1' /> Comments</span>
                            </div>
                            <h5 className='text-3xl font-semibold mt-8 hover:text-green-500 cursor-pointer'>Business-to-consumer that involves selling fight into the find to a products and services ship and cargo plane</h5>
                            <p className='flex flex-col gap-8 text-gray-500 leading-relaxed text-sm mt-5'>
                                <span>Business-to-consumer (B2C) in the aviation industry refers to companies that sell flights and related services directly to individual customers. Airlines operating passenger aircraft offer flight tickets to consumers for personal or business travel. These services often include seat selection, and travel platforms, airlines make it easy for consumers to search, compare, and purchase flights directly.</span>
                                <span>
                                    in addition to passenger flights, B2C aviation can also involve services connected to cargo planes when individuals send personal goods. Some airlines and logistics companies allow consumers to ship parcels, personal belongings, or small commercial items using cargo aircraft. These services are especially useful for international shipping, companies expand their market beyond businesses to individual customers.
                                </span>
                                <span>
                                    Overall, B2C aviation focuses on convenience, speed, and customer the goal is to provide reliable and efficient services tailored to consumer needs. Technology, competitive pricing, and customer support play a major role in attracting and retaining customers in this sector.
                                </span>
                            </p>
                        </div>
                        <div className='pt-8'>
                            <div className='text-3xl flex gap-3 font-bold items-center mt-16'>
                                <h2>Share:</h2>
                                <span className='text-green-600'><FaFacebook /></span>
                                <span className='text-4xl text-green-600'><AiFillTwitterCircle /></span>
                            </div>
                            <div className='pt-8 flex flex-col gap-6'>
                                <h5 className='font-bold text-3xl'>Leave a comment</h5>
                                <div className='flex lg:flex-row sm:flex-col pt-5 gap-5'>
                                    <span className='flex flex-col w-full'>
                                        <label htmlFor="">Name*</label>
                                        <input type="text" placeholder='Name' className='border px-3 py-4 rounded-lg' />
                                    </span>
                                    <span className='flex flex-col w-full'>
                                        <label htmlFor="">Email Address</label>
                                        <input type="email" name="" id="" placeholder='email' className='border px-3 py-4 rounded-lg' />
                                    </span>
                                </div>
                                <div className='flex flex-col w-full'>
                                    <label htmlFor="">Comment</label>
                                    <textarea name="" id="" placeholder='Write something.......' className='border px-3 py-4 rounded-lg w-full h-24 md:h-40 lg:h-56'></textarea>
                                </div>
                                <div className="flex lg:justify-end sm:justify-center w-full">
                                    <a
                                        href=""
                                        className="bg-green-600 text-white py-3 lg:w-[35%] sm:w-full text-center rounded-lg inline-flex justify-center">
                                        Submit Review
                                    </a>
                                </div>

                            </div>
                        </div>
                    </div>
                    <div>
                        <div className='shadow-lg bg-white px-6 py-5 rounded-lg'>
                            <h5 className='font-bold text-xl'>Search</h5>
                            <hr className='mt-5' />
                            <span className='inline-flex bg-green-50 rounded-lg items-center px-3 mt-5'>
                                <input type="search" placeholder='search' className='bg-green-50 py-4 px-7 rounded-lg' />
                                <IoSearchSharp className='text-green-500 font-bold text-3xl' />
                            </span>
                        </div>
                        <div className='shadow-lg mt-10 p-6'>
                            <h5 className='text-xl font-bold'>Latest Post</h5>
                            <hr className='mt-6 mb-5' />
                            {PostCard.map((prop) => (
                                <div key={prop.id} className="flex gap-5 items-center mb-5">

                                    {/* FIXED IMAGE BOX */}
                                    <div className="h-20 w-24 rounded-lg overflow-hidden flex-shrink-0 group transition-shadow duration-500 cursor-pointer">
                                        <img
                                            src={prop.image}
                                            alt=""
                                            className="h-full w-full  object-cover transition-transform duration-500 group-hover:scale-110"
                                        />
                                    </div>

                                    {/* TEXT */}
                                    <div>
                                        <h5 className='font-medium hover:text-green-500'>{prop.name}</h5>
                                        <div className="flex items-center gap-1 text-sm text-gray-500">
                                            <IoCalendarNumberOutline className='text-green-600' />
                                            <span>{prop.date}</span>
                                        </div>
                                    </div>

                                </div>
                            ))}

                        </div>
                        <div className='flex flex-col gap-5 shadow-lg p-5 mt-5 rounded-lg'>
                            <h5 className='font-bold text-xl'>Categories</h5>
                            <hr />
                            <ul className='flex flex-col gap-4 font-medium text-gray-400'>
                                <li className='cursor-pointer hover:text-green-500'>Developement</li>
                                <li className='cursor-pointer hover:text-green-500'>Guide</li>
                                <li className='cursor-pointer hover:text-green-500'>Inspiraton</li>
                                <li className='cursor-pointer hover:text-green-500'>Latest News</li>
                                <li className='cursor-pointer hover:text-green-500'>Revenue</li>
                                <li className='cursor-pointer hover:text-green-500'>Start Up</li>
                                <li className='cursor-pointer hover:text-green-500'>Technology</li>
                            </ul>
                        </div>
                        <div>
                            <div className="h-96 w-full bg-center bg-cover rounded-lg text-white p-6 flex flex-col gap-5 mt-10"
                                style={{ backgroundImage: `url(${img4})` }}>
                                <h5 className='font-bold text-xl'>Our Newsletter</h5>
                                <hr />
                                <p>Follow our newsletter to stay updated about us.</p>

                                <div className='flex flex-col gap-3 pt-10'>
                                    <input type="email" name="" id="" placeholder='Enter your email address' className='px-2 py-3 rounded-lg text-black' />
                                    <a href="" className='bg-yellow-500 py-3 px-3 rounded-lg text-black text-center'>Subscribe</a>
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

export default BlogDetails