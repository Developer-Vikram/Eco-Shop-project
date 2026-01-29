import React from 'react'
import img1 from "../assets/images/egplant.webp"
import img2 from "../assets/images/musghroom.webp"
import img3 from "../assets/images/pattis.webp"
import img4 from "../assets/images/banana.webp"
import img5 from "../assets/images/orange.webp"
import img6 from "../assets/images/orange-fruit.webp"
import { IoExpand, IoStarSharp } from "react-icons/io5";
import { FaPlus } from "react-icons/fa6";
import { Link } from 'react-router-dom'
import { IoIosHeartEmpty } from 'react-icons/io'
import { RiLoopLeftFill } from 'react-icons/ri'

const TopProduct = () => {

    const productcard =[
        {
            id:1,
            img:img1,
            name:"White Eggplant",
            price1:"$12.99",
            price2:"$6.99",
        },
        {
            id:2,
            img:img2,
            name:"Fresh Mushroom",
            price1:"$10.99",
            price2:"$5.99",
        },
        {
            id:3,
            img:img3,
            name:"Hot Patties",
            price1:"$5.99",
            price2:"$3.99",
        },
        {
            id:4,
            img:img4,
            name:"Fresh Banana",
            price1:"$8.99",
            price2:"$4.99",
        },
        {
            id:5,
            img:img5,
            name:"Terraorganics",
            price1:"$12.99",
            price2:"$6.99",
        },
        {
            id:6,
            img:img6,
            name:"Orange Fruit",
            price1:"$15.99",
            price2:"$8.99",
        },
    ]

  return (
    <>
<section className=''>
<div className='lg:max-w-[73%] mx-auto  bg-white sm:p-3'>
    <div className='flex justify-between lg:mt-16 lg:pb-8'>
        <h3 className='font-bold lg:text-3xl sm:text-xl'>Top Selling Products</h3>
        <Link to={"/shop"} href="#" className='font-semibold lg:text-xl  sm:text-sm hover:underline'>View All</Link >
    </div>

    <div className='grid lg:grid-cols-3 sm:grid-cols-1 lg:gap-7 sm:gap-2 sm:mt-4 '>

        {productcard.map((prop) =>(
            <div key={prop.id}>

                <div className='shadow-lg flex rounded-lg  py-8 gap-x-10  hover:border-green-500 border-[2px] cursor-pointer overflow-hidden group 
                    transition-shadow duration-500 hover:shadow-lg relative'>
                         {/* SIDE ICONS */}
                            <div className="absolute top-6 left-[-60px] flex flex-col gap-3
                            opacity-0 group-hover:opacity-100 
                            group-hover:left-4 transition-all duration-500 z-10">
                        
                                <button className="bg-green-100 p-2 rounded-md shadow hover:bg-green-600 hover:text-white transition">
                                    <IoExpand />
                                </button>
                        
                                <button className="bg-green-100 p-2 rounded-md shadow hover:bg-green-600 hover:text-white transition">
                                    <IoIosHeartEmpty />
                                </button>
                        
                                <button className="bg-green-100 p-2 rounded-md shadow hover:bg-green-600 hover:text-white transition">
                                    <RiLoopLeftFill />
                                </button>
                            </div>
                    <div>
                    <img src={prop.img} alt="" className='lg:h-40 lg:w-44 sm:w-28 sm:h-28 lg:object-cover transition-transform duration-500 group-hover:scale-105 px-' />
                    </div>
                    <div className=''>
                        <span className='flex text-yellow-500'>
                        <IoStarSharp />
                        <IoStarSharp />
                        <IoStarSharp />
                        <IoStarSharp />
                        <IoStarSharp />
                        </span>
                        <h3 className='lg:text-2xl sm:text-lg font-bold mt-2'>{prop.name}</h3>
                        <p className='mt-2'>
                        <span className='line-through text-gray-400 font-bold text-xl'>{prop.price1}</span> 
                        <span className='text-red-600 font-bold text-xl ml-2'>{prop.price2}</span>
                        </p>
                        <a href="#" className='inline-flex bg-green-100 lg:px-8 lg:py-2 sm:px-4 sm:py-2 rounded-md mt-3 '> <FaPlus className='mt-1 mr-1 font-bold' />Add To Cart</a>
                    </div>
                </div>
            </div>
        ))}
    </div>
</div>
</section>
    </>
  )
}

export default TopProduct