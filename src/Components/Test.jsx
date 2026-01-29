import React from 'react'
import img from "../assets/images/empty-wishlist.webp"
import { Link } from 'react-router-dom'

const Test = () => {
  return (
    <section className='max-w-full '>
    <div className='grid grid-cols-4 p-10 text-black'>
        <div>
        <h3 className='font-bold text-black text-lg'>Dress</h3>
        <ul className='flex flex-col gap-4 mt-4'>
            <Link to={"/shop"}>
            <li className='cursor-pointer hover:text-green-500'>Shirt</li>
            </Link>
            <Link to={"/shop"}>
            <li className='cursor-pointer hover:text-green-500'>Skirt</li>
            </Link>
            <Link to={"/shop"}>
            <li className='cursor-pointer hover:text-green-500'>Tshirt</li>
            </Link>
        </ul>
        </div>

        <div>
            <h3 className='font-bold text-black text-lg'>Bags</h3>
            <ul className='flex flex-col gap-4 mt-4'>
                <Link to={"/shop"}>
                <li className='cursor-pointer hover:text-green-500'>Hand Bags</li>
                </Link>
                <Link to={"/shop"}>
                <li className='cursor-pointer hover:text-green-500'>Trally Bags</li>
                </Link>
                <Link to={"/shop"}>
                <li className='cursor-pointer hover:text-green-500'>School Bags</li>
                </Link>
            </ul>
        </div>
        
        <div>
            <h3 className='font-bold text-black text-lg'>Cosmetics</h3>
            <ul className='flex flex-col gap-4 mt-4'>
                <Link to={"/shop"}>
                <li className='cursor-pointer hover:text-green-500'>Lipstic</li>
                </Link>
                <Link to={"/shop"}>
                <li className='cursor-pointer hover:text-green-500'>Foundation</li>
                </Link>
                <Link to={"/shop"}>
                <li className='cursor-pointer hover:text-green-500'>Eye liner</li>
                </Link>
            </ul>
        </div>
        <div>
            <img src={img} alt="" className='w-64 h-64' />
        </div>
    </div>
    </section>
  )
}

export default Test