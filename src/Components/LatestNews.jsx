import React from 'react'
import img1 from "../assets/images/blog-img-1.webp"
import img2 from "../assets/images/blog-img-2.webp"
import img3 from "../assets/images/blog-img-3.webp"
import { FaArrowRightLong, FaRegUser } from 'react-icons/fa6'
import { MdOutlineComment } from 'react-icons/md'
import { GoArrowRight } from "react-icons/go";

const LatestNews = () => {
    const card = [
        {
            id:1,
            img:img1,
            title:"Top 10 Best Professional Blogging Platforms for 2022"
        },
        {
            id:2,
            img:img2,
            title:"Logistics of container cargo into ship and cargo plane"
        },
        {
            id:3,
            img:img3,
            title:"15 Best WordPress Newspaper Themes to Look Out"
        },
    ]
  return (
    <>
    <section>
        <div>
            <h3 className='text-center font-bold text-3xl pt-10 leading-relaxed'>My Latest News</h3>

        <div>
            <div className='grid lg:grid-cols-3 sm:grid-cols-1 lg:gap-10 max-w-max lg:ml-64 sm:px-4 '>
                {
                    card.map((prop) => (
                        <div key={prop.id} className='shadow-md rounded-b-md mt-10 overflow-clip  group transition-shadow duration-500 flex flex-col justify-center max-w-sm'>
                            <div className='max-w-full'>
                                <img src={prop.img} alt="" className='rounded-t-xl object-cover transition-transform duration-500 group-hover:scale-110 bg-cover'/>
                            </div>
                        <div className='flex flex-col gap-3 p-4 bg-white'>
                            <div className='flex gap-10 font-thin'>
                                <span className='inline-flex gap-2'><FaRegUser className='mt-1 font-thin text-green-500' /> By Admin</span>
                                <span className='inline-flex gap-2'><MdOutlineComment className='mt-1 font-thin text-green-500' />Comments</span>
                            </div>
                            <h3 className='font-semibold text-2xl max-w-sm'>{prop.title}</h3>
                            <hr />
                            <a href="#" className='flex gap-2 font-medium text-green-500 text-lg'>Learn more <FaArrowRightLong className='font-medium mt-1 text-xl'  /></a>
                        </div>
                        </div>
                    ))
                }
            </div>
        </div>
        </div>
    </section>
    </>
  )
}

export default LatestNews