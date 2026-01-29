import React from 'react'

import{createRoot} from 'react-dom/client'
import img1 from "../assets/images/ct-img-1.webp"
import img2 from "../assets/images/ct-img-2.webp"
import img3 from "../assets/images/ct-img-3.webp"
import img4 from "../assets/images/ct-img-4.webp"
import img5 from "../assets/images/ct-img-5.webp"
import img6 from "../assets/images/ct-img-6.webp"
import { Link } from 'react-router-dom'


const Category = () => {

  const ctdata = [
    {
      id:1,
      img:img1,
      title:"Fruits",
    },
    {
      id:2,
      img:img2,
      title:"Vegitables",
    },
    {
      id:3,
      img:img3,
      title:"Juice",
    },
    {
      id:4,
      img:img4,
      title:"Meat",
    },
    {
      id:5,
      img:img5,
      title:"Cold Drinks",
    },
    {
      id:6,
      img:img6,
      title:"Breads",
    },
  ]

  return (
    <>
    <section>
        <div>
    <div className='flex justify-between sm:p-4 lg:max-w-[73%] mx-auto lg:mt-10'>
    <h3 className='font-semibold lg:text-3xl sm:text-xl'>Market Category</h3>
    <Link to="/shop">
    <a href="" className='font-bold lg:text-xl sm:text-lg hover:underline transition-transform duration-300 hover:scale-105'>View All</a>
    </Link>
    </div>

<div className='grid lg:grid-cols-6 lg:max-w-[73%] mx-auto lg:mb-10 lg:gap-12 sm:gap-3 sm:grid-cols-2 sm:p-4 rounded-xl items-center justify-center lg:mt-10
'>
{ctdata.map((prop) =>(
    <div
    key={prop.id}>

    <div className='text-center'>
    <div className='bg-[#F4FAF4] py-14 px-3 rounded-2xl flex items-center justify-center hover:border-green-600 hover:border-[1px] overflow-hidden group 
            transition-shadow duration-500 '>
      <img src={prop.img} alt="" className='object-cover transition-transform duration-500 group-hover:scale-125' />
    </div>
    <a href='#' className='text-center text-xl text-gray-400 '>{prop.title}</a>
    </div>
    </div>
  ))
}
</div>
    </div>
    </section>
    </>
  )
}

export default Category