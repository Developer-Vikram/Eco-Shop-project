import React, { useState } from 'react'
import { LuPhoneCall } from "react-icons/lu";
import { MdMailOutline, MdOutlineKeyboardArrowDown } from "react-icons/md";
import { MdLoop } from "react-icons/md";
import { CiHeart } from "react-icons/ci";
import { LiaShoppingBagSolid } from "react-icons/lia";
import { IoPerson } from "react-icons/io5";
import { Link } from 'react-router-dom';
import { RiMenu2Fill } from "react-icons/ri";
import Account from '../pages/Account';
import MenuBtn from "./MenuBtn";
import CategoryDropdownLg from './CategoryDropdownLg';
import Test from './Test';



const Header = () => {
    const [open, setOpen] = useState(false)
    const handleClick = () => {
        setOpen(prev => !prev)
    }
    return (
        <>
            <section>
                <div className='bg-[#F4FAF4] lg:max-w-[100%]'>
                    <div className='lg:justify-between sm:justify-center sm:items-center lg:flex p-5 lg:max-w-[73%] mx-auto'>
                        <div>
                            <ul className='flex gap-5 font-semibold'>
                                <Link to="/account">
                                    <li>Account</li></Link>

                                <Link to="/order">
                                    <li>Track Order</li></Link>
                                <Link to="/faq">
                                    <li>Support</li></Link>
                            </ul>
                        </div>
                        <hr className='mt-3' />
                        <div>
                            <span>
                                <MenuBtn />
                            </span>
                        </div>

                        <div className='lg:flex gap-5 sm:hidden'>
                            <a href="#" className='flex'>
                                <span className='text-[#28AE60] mt-1 mr-2 text-xl'> <LuPhoneCall /></span>
                                <span>+ 00645 4568</span>
                            </a>
                            <div className='h-3.5 w-0.5 bg-[#7979792e] mt-1'></div>
                            <a href="#" className='flex'> <span className='text-[#28AE60] mt-1 mr-2 text-xl'><MdMailOutline /></span>
                                <span>contact.ecoshop@gmail.com</span>
                            </a>
                        </div>
                    </div>
                </div>

                <div className='lg:flex align-middle items-center justify-between sm:hidden lg:max-w-[73%] mx-auto py-4'>
                    <Link to="/">
                        <div>
                            <img src="https://quomodosoft.com/html/ecoshop/assets/images/logos/logo.webp" className='ml-5' alt="" />
                        </div>
                    </Link>
                    <div className='lg:flex border border-gray-200 sm:hidden rounded-xl'>
                        <input className='p-5 rounded-xl' type="text" placeholder='Search Product......' />
                        <div className='bg-[#7979792e] h-3.5 w-0.5 mt-6'></div>
                        <button onClick={handleClick} className='flex justify-between items-center'>
                            <span className='p-5 text-gray-500'>All Categories</span>
                            <span className={`p-4 text-gray-600 transition-transform duration-300 ${open ? "rotate-180" : ""}`}><MdOutlineKeyboardArrowDown /></span>
                        </button>
                        {
                            open && (
                                <div
                                    className={`absolute left-[900px] top-32 w-44 mt-2 bg-white rounded-xl shadow-lg overflow-hidden 
                                        transition-all duration-300 origin-top ${open
                                            ? "scale-y-100 opacity-100"
                                            : "scale-y-0 opacity-0 pointer-events-none"}`}>
                                    <ul className="py-2 text-sm">
                                        <Link to={"/shop"}>
                                        <li className="px-4 py-2 hover:bg-gray-100 hover:font-bold cursor-pointer">
                                            Vegetable
                                        </li>
                                        </Link>
                                        <Link to={"/shop"}>
                                        <li className="px-4 py-2 hover:bg-gray-100 hover:font-bold cursor-pointer">
                                            Juice
                                        </li></Link>
                                        <Link to={"/shop"}>
                                        <li className="px-4 py-2 hover:bg-gray-100 hover:font-bold cursor-pointer">
                                            Fruits
                                        </li></Link>
                                        <Link to={"/shop"}>
                                        <li className="px-4 py-2 hover:bg-gray-100 hover:font-bold cursor-pointer">
                                            Meat
                                        </li></Link>
                                    </ul>
                                </div>
                            )
                        }
                        <a className='bg-[#34A854] p-5 rounded-tr-xl rounded-br-xl  text-white' href="#">Search</a>
                    </div>


                    <div>
                        <ul className='lg:flex sm:hidden text-lg gap-5 items-center justify-center p-5'>
                            <Link to="/compare"> <li>
                                <span><MdLoop /></span>
                            </li>
                            </Link>
                            <Link to="/wishlist">
                                <li>
                                    <span><CiHeart /></span>
                                </li>
                            </Link>
                            <Link to="/cart">
                                <li>
                                    <span><LiaShoppingBagSolid /></span>
                                </li>
                            </Link>
                            <Link to="/account">
                                <li>
                                    <span><IoPerson /></span>
                                </li>
                            </Link>
                        </ul>
                    </div>
                </div>

                <div class="bottom-header" className='sm:hidden lg:block bg-[#34A854] text-white'>
                    <div className='flex items-center justify-between lg:lg:max-w-[73%] mx-auto'>
                        <div className='p-5'>
                            <button className='flex text-black bg-white rounded-tl-lg rounded-tr-lg  ustify-between items-center font-bold'>
                                <CategoryDropdownLg />
                            </button>
                        </div>

                        <div>
                            <ul className='flex gap-8 '>
                                <Link to="/">
                                    <li className='cursor-pointer'>Home</li>
                                </Link>
                                <li className="relative group cursor-pointer">
                                    <Link to={"/shop"}>
                                    <li className="flex items-center gap-1">
                                        Shop +
                                    </li>
                                    </Link>

                                    {/* Dropdown on hover */}
                                    <div
                                        className="absolute -left-64 top-full mt-2 w-[1200px] bg-white text-black rounded-xl shadow-lg
                                            opacity-0 scale-y-0 origin-top z-50 group-hover:opacity-100 group-hover:scale-y-100 transition-all duration-300">
                                        <ul className="py-2 group-hover:scale-y-100">
                                            <Link to={"/blog-details"}>
                                            <div className="px-4 py-2 cursor-pointer ">
                                                <Test />
                                            </div>
                                            </Link>
                                        
                                        </ul>
                                    </div>
                                </li>
                                <li className="relative group cursor-pointer">
                                    
                                    <li className="flex items-center gap-1">
                                        Pages <span>+</span>
                                    </li>

                                    {/* Dropdown on hover */}
                                    <div
                                        className="absolute left-0 top-full mt-2 w-40 bg-white text-black rounded-xl shadow-lg
                                            opacity-0 scale-y-0 origin-top group-hover:opacity-100 group-hover:scale-y-100 transition-all duration-300 z-50 ">
                                        <ul className="py-2 text-sm group-hover:scale-y-100">
                                            <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
                                                Product details
                                            </li>
                                            <Link to={"/privacy-policy"}>
                                            <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
                                                privacy poillicy
                                            </li>
                                            </Link>
                                            <Link to={"/terms-conditins"}>
                                            <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
                                                Terms & Conditions
                                            </li>
                                            </Link>
                                            <Link to={"/faq"}>
                                            <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
                                                FAQ
                                            </li>
                                            </Link>
                                            <Link to={"/shop"}>
                                            <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
                                                Shop category icon
                                            </li>
                                            </Link>
                                            <Link to={"/shop"}>
                                            <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
                                                Shop list view
                                            </li>
                                            </Link>
                                        </ul>
                                    </div>
                                </li>
                                <Link to="/about">
                                    <li className='cursor-pointer'>About</li>
                                    
                                </Link>
                                <li className="relative group cursor-pointer">
                                    <Link to={"/blog"}>
                                    <li className="flex items-center gap-1">
                                        Blog
                                    </li>
                                    </Link>

                                    {/* Dropdown on hover */}
                                    <div
                                        className="absolute left-0 top-full mt-2 w-40 bg-white text-black rounded-xl shadow-lg
                                            opacity-0 scale-y-0 origin-top group-hover:opacity-100 group-hover:scale-y-100 transition-all duration-300">
                                        <ul className="py-2 text-sm z-50 group-hover:scale-y-100 ">
                                            <Link to={"/blog-details"}>
                                            <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
                                                Blog details
                                            </li>
                                            </Link>
                                        
                                        </ul>
                                    </div>
                                </li>
                                <Link to="/account">
                                    <li className='cursor-pointer'>User Dashboard</li>
                                </Link>
                                <Link to={"/contact"}>
                                    <li className='cursor-pointer'>Contact</li></Link>
                            </ul>
                        </div>
                        <Link to="/SalerLogin">
                            <div className='bg-[#ffbb38] W-auto px-8 py-2 rounded-3xl font-semibold text-black cursor-pointer'>
                                <a href="#">
                                    <span>Seller Login</span>
                                </a>
                            </div>
                        </Link>
                    </div>
                </div>
            </section>
        </>
    )
}




export default Header