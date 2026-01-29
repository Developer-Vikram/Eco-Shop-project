import React from 'react'
import img1 from "../assets/images/tomato.webp"
import img2 from "../assets/images/egg.webp"
import img3 from "../assets/images/watermelon.webp"
import img4 from "../assets/images/steak.webp"
import img5 from "../assets/images/egplant.webp"
import img6 from "../assets/images/musghroom.webp"
import { IoExpand, IoStarSharp } from 'react-icons/io5'
import { FaPlus } from "react-icons/fa6";
import { IoIosHeartEmpty } from 'react-icons/io'
import { RiLoopLeftFill } from 'react-icons/ri'

const ShopItemCard = () => {
    const ProductCard =[
        {
            id:1,
            img:img1,
            title:"Fresh Red Tomatos",
            price1:"$11.99",
            price2:"$5.99"
        },
        {
            id:2,
            img:img2,
            title:"Chicken Eggs",
            price1:"$10.99",
            price2:"$4.99",
        },
        {
            id:3,
            img:img3,
            title:"Fresh Watermelon",
            price1:"$14.99",
            price2:"$7.99",
        },
        {
            id:4,
            img:img4,
            title:"Meat",
            price1:"$20.99",
            price2:"$10.99"
        },
        {
            id:5,
            img:img5,
            title:"White Egplant",
            price1:"$8.99",
            price2:"$4.99"
        },
        {
            id:6,
            img:img6,
            title:"Fresh Mushrooms",
            price1:"$7.99",
            price2:"$4.99"
        },
        
    ]
    return (
    <>
    <div className='grid lg:grid-cols-3 sm:grid-cols-1 gap-6 mt-5 sm:p-5 '>
        {
        ProductCard.map((prop) => (
            <div key={prop.id} className='shadow-md bg-white rounded-lg items-center justify-center flex flex-col gap-3 py-5 px-2 hover:border-green-600 hover:border-[1px] overflow-hidden group 
            transition-shadow duration-500 relative '>
                 {/* SIDE ICONS */}
                                    <div className="absolute top-6 right-[-60px] flex flex-col gap-3
                                    opacity-0 group-hover:opacity-100 
                                    group-hover:right-4 transition-all duration-500 z-10 text-xl">
                                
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
                <div className='overflow-hidden'>
                    <img src={prop.img} alt="" className='object-cover transition-transform duration-500 group-hover:scale-125'/>
                </div>
                <span className='flex text-yellow-500 font-bold'>
                    <IoStarSharp />
                    <IoStarSharp />
                    <IoStarSharp />
                    <IoStarSharp />
                    <IoStarSharp />
                </span>
                <h3 className='font-bold text-xl'>{prop.title}</h3>
                <span className='flex gap-2'>
                    <span className='font-bold text-gray-500 line-through text-xl'>{prop.price1}</span>
                    <span className='font-bold text-red-600 text-xl'>{prop.price2}</span>
                </span>
                <a href="#" className='inline-flex gap-2 font-medium bg-green-100 px-8 py-3 text-green-700 hover:text-white hover:bg-green-600'> <FaPlus className='mt-1' /> Add to cart</a>
                
                
            </div>
        ))

        }
    </div>
    </>
    )
}

export default ShopItemCard