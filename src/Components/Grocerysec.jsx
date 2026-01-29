import React from 'react'
import { MdOutlineKeyboardArrowRight } from "react-icons/md";
import { IoExpand, IoStarSharp } from "react-icons/io5";
import img1 from "../assets/images/n-ar-1.webp"
import img2 from "../assets/images/n-ar-2.webp"
import img3 from "../assets/images/n-ar-3.webp"
import img4 from "../assets/images/n-ar-4.webp"
import img5 from "../assets/images/n-ar-5.webp"
import img6 from "../assets/images/n-ar-6.webp"
import img7 from "../assets/images/egg.webp"
import img8 from "../assets/images/n-ar-8.webp"
import img9 from "../assets/images/tomato.webp"
import img10 from "../assets/images/n-ar-10.webp"
import img11 from "../assets/images/n-ar-11.webp"
import img12 from "../assets/images/n-ar-12.webp"
import { FaPlus } from 'react-icons/fa6';
import { Link } from 'react-router-dom';
import { IoIosHeartEmpty } from 'react-icons/io';
import { RiLoopLeftFill } from 'react-icons/ri';

const Grocerysec = () => {

    const arrivalscard = [
        {
            id:1,
            img:img1,
            title:"Fresh Kiwi",
            price1:"$12.99",
            price2:"$6.99"
        },
        {
            id:2,
            img:img2,
            title:"Broccoli",
            price1:"$10.99",
            price2:"$5.99"
        },
        {
            id:3,
            img:img3,
            title:"Flour",
            price1:"$15.99",
            price2:"$8.99"
        },
        {
            id:4,
            img:img4,
            title:"Whole Chicken",
            price1:"$20.99",
            price2:"$12.99"
        },
        {
            id:5,
            img:img5,
            title:"Wheat",
            price1:"$12.99",
            price2:"$6.99"
        },
        {
            id:6,
            img:img7,
            title:"Chicken Eggs",
            price1:"$10.99",
            price2:"$5.99"
        },
        {
            id:7,
            img:img6,
            title:"Potato",
            price1:"$15.99",
            price2:"$8.99",
        },
        {
            id:8,
            img:img8,
            title:"Orange",
            price1:"$20.99",
            price2:"$8.99"
        },
        {
            id:9,
            img:img9,
            title:"Fresh Red Tomatos",
            price1:"$12.99",
            price2:"$6.99"
        },
        {
            id:10,
            img:img10,
            title:"Cookie",
            price1:"$10.99",
            price2:"$5.99"
        },
        {
            id:11,
            img:img11,
            title:"Fresh Cherry",
            price1:"$15.99",
            price2:"$8.99"
        },
        {
            id:12,
            img:img12,
            title:"Beetroot",
            price1:"$20.99",
            price2:"$12.99"
        }
        
    ]

  return (
    <>
        <section className='bg-[url("https://quomodosoft.com/html/ecoshop/assets/images/homepage-one/category-section-background.webp")] pb-20'>
        
        <div className='bg-[url("https://quomodosoft.com/html/ecoshop/assets/images/homepage-one/best-deal-bg.webp")] lg:p-20 sm:p-5 flex flex-col items-center justify-center align-middle bg-no-repeat  bg-center'>

            <h3 className='lg:text-6xl sm:text-4xl sm:text-start sm:font-bold lg:font-semibold'>Get the best deal for Grocery</h3>
            <p className='font-medium max-w-lg lg:text-center  mt-4'>You get into the 2k+ best Products in Flash offer with as into the find to
                makein shaped sofa for sale.</p>
                <a href="#" className='bg-green-500 text-white inline-flex mt-8 px-8 py-2 rounded-sm'>
                    Shop Now <MdOutlineKeyboardArrowRight  className='mt-1 text-xl'/>
                </a>
            </div>
            <div className='lg:max-w-[73%] mx-auto'>
        <div className='flex justify-between sm:px-3 lg:px-0'>
            <h2 className='lg:text-4xl sm:text-3xl font-bold mt-10 mb-5'>New Arrivals</h2>
            <Link to={"/shop"} href="#" className='lg:text-2xl sm:text-lg font-semibold mt-10 mb-5 hover:underline'>View All</Link>
        </div>
            <div className='grid lg:grid-cols-4  lg:justify-center items-center gap-7 sm:px-2'>
                {arrivalscard.map((prop) =>(
                    <div key={prop.id} >
                        <div className='bg-white flex flex-col items-center justify-center shadow-lg rounded-lg py-11 hover:border-green-500 border-[2px] cursor-pointer overflow-hidden group 
            transition-shadow duration-500 hover:shadow-2xl relative'>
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
                        <div>
                        <img src={prop.img} alt="" className='object-cover transition-transform duration-500 group-hover:scale-125' />
                        </div>

                        <div className='mt-10'>
                            <span className='flex text-yellow-500 justify-center'>
                            <IoStarSharp />
                            <IoStarSharp />
                            <IoStarSharp />
                            <IoStarSharp />
                            <IoStarSharp />
                            </span>
                        <h3 className='font-semibold text-2xl mt-2 text-center'>
                            {prop.title}
                        </h3>
                        <p className='mt-2 text-center'>
                            <span className='font-bold text-gray-500 text-xl line-through' >{prop.price1}</span>
                            <span className='font-bold text-red-600 text-xl ml-2'>{prop.price2}</span>
                        </p>
                        <a href="#" className='bg-green-100 inline-flex px-14 py-3 mt-7 font-semibold rounded-lg'> <FaPlus className='mt-1 mr-1' /> Add to cart</a>

                        </div>
                        </div>
                    </div>
                ))}
            </div>
                </div>

                <div className='bg-[url("https://quomodosoft.com/html/ecoshop/assets/images/homepage-one/grocery-bg-2.webp")] items-center justify-center flex flex-col align-middle py-20 mt-20'>
                <h1 className='font-bold lg:text-6xl sm:text-3xl sm:px-4 text-white '>Get the best deal for Modern Grocery</h1>
                    <a href="#" className='bg-[#FEBB37] inline-flex mt-8 px-8 py-2 rounded-sm'>
                    Shop Now <MdOutlineKeyboardArrowRight  className='mt-1 text-xl'/>
                </a>
                </div>
        </section> 
    </>
  )
}

export default Grocerysec