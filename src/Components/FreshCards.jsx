import React from 'react'
import img2 from '../assets/images/egg.webp'
import img1 from '../assets/images/tomato.webp'
import img3 from "../assets/images/watermelon.webp"
import img4 from "../assets/images/steak.webp"
import { IoIosHeartEmpty, IoIosStar } from "react-icons/io";
import { FaPlus } from "react-icons/fa6";
import { Link } from 'react-router-dom'
import { FaExpandArrowsAlt } from 'react-icons/fa'
import { RiLoopLeftFill } from 'react-icons/ri'
import { IoExpand } from 'react-icons/io5'

const FreshCards = (props) => {

    const freshdata = [
        {
            id:1,
            img:img1,
            title:"Fresh Red Tomatos",
            price1:"$12.99",
            price2:"$6.99",
        },
        {
            id:2,
            img:img2,
            title:"Chicken Eggs",
            price1:"$10.99",
            price2:"$5.99",
        },
        {
            id:3,
            img:img3,
            title:"Fresh Watemelon",
            price1:"$15.99",
            price2:"$8.99",
        },
        {
            id:4,
            img:img4,
            title:"Beef Steak",
            price1:"$20.99",
            price2:"$12.99"
        }
    ]
  return (
    <>
    <section className='bg-[url("https://quomodosoft.com/html/ecoshop/assets/images/homepage-one/category-section-background.webp")] lg:mt-20 lg:pt-16 lg:pb-16 '>
        <div className='lg:max-w-[73%] mx-auto sm:p-4'>
            <div className='flex  justify-between mb-4'>
                <h3 className='font-bold text-3xl'>{props.tit}</h3>
                <Link to={"/shop"} href="#" className='text-xl font-semibold hover:underline'>View All</Link>
            </div>

            <div className='grid lg:grid-cols-4 sm:grid-cols-1 items-center justify-center text-center lg:gap-7 sm:gap-y-5'>
                {freshdata.map((prop) =>(
                    <div key={prop.id}>

                    <div className="bg-white shadow-lg py-20 rounded-xl flex items-center justify-center flex-col 
border-[2px] cursor-pointer overflow-hidden group relative
transition-all duration-500 hover:border-green-500">

    {/* SIDE ICONS */}
    <div className="absolute top-6 right-[-60px] flex flex-col gap-3
    opacity-0 group-hover:opacity-100 
    group-hover:right-4 transition-all duration-500 z-10">

        <button className="bg-green-100 p-2 rounded-md shadow hover:bg-green-500 hover:text-white transition">
            <IoExpand />
        </button>

        <button className="bg-green-100 p-2 rounded-md shadow hover:bg-green-500 hover:text-white transition">
            <IoIosHeartEmpty />
        </button>

        <button className="bg-green-100 p-2 rounded-md shadow hover:bg-green-500 hover:text-white transition">
            <RiLoopLeftFill />
        </button>
    </div>

    {/* IMAGE */}
    <div className="">
        <img 
            src={prop.img} 
            className="object-cover transition-transform duration-500 group-hover:scale-125" 
            alt="" 
        />
    </div>

    {/* CONTENT */}
    <div>
        <span className="flex text-yellow-400 justify-center mt-5">
            <IoIosStar /><IoIosStar /><IoIosStar /><IoIosStar /><IoIosStar />
        </span>

        <h3 className="font-bold text-2xl">{prop.title}</h3>

        <p className="mt-3">
            <span className="line-through text-gray-400 text-xl mr-3 font-bold">
                {prop.price1}
            </span>
            <span className="font-bold text-red-600 text-xl">
                {prop.price2}
            </span>
        </p>

        <a className="bg-green-100 inline-flex px-14 py-3 mt-7 font-semibold rounded-lg">
            <FaPlus className="mt-1 mr-1" /> Add to cart
        </a>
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

export default FreshCards