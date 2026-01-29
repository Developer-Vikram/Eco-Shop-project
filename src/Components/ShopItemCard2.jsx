import React from 'react'
import img1 from "../assets/images/pattis.webp"
import img2 from "../assets/images/banana.webp"
import img3 from "../assets/images/orange.webp"
import img4 from "../assets/images/orange-fruit.webp"
import img5 from "../assets/images/strawberry.webp"
import img6 from "../assets/images/img-2.webp"
import { MdStar } from 'react-icons/md'
import { FaPlus } from 'react-icons/fa6'
import { IoExpand } from 'react-icons/io5'
import { IoIosHeartEmpty } from 'react-icons/io'
import { RiLoopLeftFill } from 'react-icons/ri'

const ShopItemCard2 = () => {
    const ProductCard2 = [
        {
            id:1,
            img:img1,
            title:"Hot Pattis",
            price1:"$6.99",
            price2:"$3.99"
        },
        {
            id:2,
            img:img2,
            title:"Fresh Banana",
            price1:"$8.99",
            price2:"$4.99"
        },
        {
            id:3,
            img:img3,
            title:"Orange",
            price1:"$11.99",
            price2:"$6.99"
        },
        {
            id:4,
            img:img4,
            title:"Orange Fruit",
            price1:"$8.99",
            price2:"$4.99"
        },
        {
            id:5,
            img:img5,
            title:"Strawberry",
            price1:"$14.99",
            price2:"$7.99"
        },
        {
            id:6,
            img:img6,
            title:"Shitafal",
            price1:"$12.99",
            price2:"$6.99"
        },
    ]
    return (
    <>
    <div className='grid lg:grid-cols-3 sm:grid-cols-1 sm:p-5 gap-5'>
    {
        ProductCard2.map((prop) =>(
            <div key={prop.id} className='flex flex-col items-center gap-5 bg-white shadow-md py-5 rounded-lg hover:border-green-600 hover:border-[1px] overflow-hidden group 
            transition-shadow duration-500 relative'>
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
                <div className='overflow-hidden group'>
                    <img src={prop.img} alt="" className='object-cover transition-transform duration-500 group-hover:scale-110' />
                </div>
                <div className='flex flex-col gap-2 items-center'>
                    <span className='flex text-yellow-500'>
                        <MdStar />
                        <MdStar />
                        <MdStar />
                        <MdStar />
                        <MdStar />
                    </span>
                    <h3 className='font-semibold text-xl'>{prop.title}</h3>
                    <span className='flex gap-2'>
                        <span className='font-bold text-xl text-gray-500 line-through'>{prop.price1}</span>
                        <span className='font-bold text-xl text-red-600'>{prop.price2}</span>
                    </span>
                    <a href="#" className='inline-flex gap-2 font-medium bg-green-100 px-8 py-3 text-green-700 hover:text-white hover:bg-green-600'> <FaPlus className='mt-1' /> Add to cart</a>

                </div>
            </div>
        ))
    }
    </div>
    </>
)
}

export default ShopItemCard2