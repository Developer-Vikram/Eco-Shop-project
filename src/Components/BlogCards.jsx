import React from 'react'
import Header from './Header'
import Footer from './Footer'
import img1 from "../assets/images/blog-img-1.webp"
import img2 from "../assets/images/blog-img-2.webp"
import img3 from "../assets/images/blog-img-3.webp"
import img4 from "../assets/images/blog-img-4.webp"
import img5 from "../assets/images/blog-img-5.webp"
import img6 from "../assets/images/blog-img-6.webp"
import { FaArrowRightLong, FaRegUser } from 'react-icons/fa6'
import { BiCommentDetail } from "react-icons/bi";
import { Link } from 'react-router-dom'

const BlogCards = () => {
    const Card =[
        {
            id:1,
            img:img1,
            title:"It’s official! The iPhone 14 Series is on its way! Rumors turned out"
        },
        {
            id:2,
            img:img2,
            title:"Must-Have WordPress Plugins for Ecommerce Websites in 2022"
        },
        {
            id:3,
            img:img3,
            title:"15 Best WordPress Newspaper Themes to Look Out for in 2022"
        },
        {
            id:4,
            img:img4,
            title:"6 Best WordPress E-commerce Plugins for Online Stores in 2022"
        },
        {
            id:5,
            img:img5,
            title:"Top 10 Best Professional Ecommerce Blogging Platforms"
        },
        {
            id:6,
            img:img6,
            title:"Business-to-consumer Ecommerce that involves selling fight products"
        }
    ]
  return (
    <>
<div>
    <Header/>
</div>
<div className='bg-[url("https://quomodosoft.com/html/ecoshop/assets/images/homepage-one/page-title-banner.png")]'>
    <div className='sm:flex sm:flex-col gap-5 lg:block sm:text-center lg:text-start px-4 py-16 lg:max-w-[73%] mx-auto'>
        <a href="/">Home/Blogs</a>
        <h3 className='font-bold text-3xl text-center'>Our Blogs</h3>
    </div>
</div>

    <div>
        <div className='grid lg:grid-cols-3 sm:grid-cols-1 lg:gap-10 max-w-max lg:ml-64 sm:px-4'>
            {
                Card.map((prop) => (
                    <div key={prop.id} className='shadow-md rounded-t-md rounded-b-md mt-10 overflow-clip  group transition-shadow duration-500 flex flex-col justify-center max-w-sm gap-4'>
                        <div>
                            <img src={prop.img} alt="" className='rounded-t-xl object-cover transition-transform duration-500 group-hover:scale-110 bg-cover' />
                        </div>
                        <div className='flex flex-col gap-5 px-5 py-7'>
                            <div className='flex gap-10 font-thin'>
                                <span className='inline-flex gap-2 items-center'><FaRegUser className='font-thin text-green-600 ' />By Admin</span>
                                <span className='inline-flex gap-2 items-center'><BiCommentDetail className='font-thin text-green-600' />Comments</span>
                            </div>
                            <h3 className='font-semibold text-2xl'>{prop.title}</h3>
                            <hr />
                            <Link to={"/blog-details"} className='inline-flex gap-2 font-medium text-xl items-center text-green-600'>Learn more <FaArrowRightLong /></Link>
                        </div>
                    </div>
                ))
            }
        </div>
    </div>
<div>
    <Footer/>
</div>
    </>
  )
}

export default BlogCards