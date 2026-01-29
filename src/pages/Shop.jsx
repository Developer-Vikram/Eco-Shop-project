import React, { useEffect } from 'react'
import { useState } from "react";
import Header from '../Components/Header'
import Footer from '../Components/Footer'
import { IoIosArrowDown } from 'react-icons/io'
import { MdOutlineKeyboardArrowDown, MdOutlineKeyboardArrowRight } from 'react-icons/md'
import ShopItemCard from '../Components/ShopItemCard'
import ShopItemCard2 from '../Components/ShopItemCard2'


const Shop = () => {
    const [showList, setShowList] = useState(false);
    const [open, setOpen] = useState(false)

    const onClick = () => {
        setOpen(prev => !prev)
    }
    useEffect(() => {
        window.scroll(0, 0)
    }, [])
    return (
        <div>
            <Header />

            <section className="max-w-7xl mx-auto px-4 py-10">
                {/* MAIN LAYOUT */}
                <div className="flex flex-col lg:flex-row gap-8">

                    {/* SIDEBAR */}
                    <aside className="w-full lg:w-1/4">
                        <div className="shadow-md p-5 rounded-md relative">
                            <div className='lg:hidden'>
                                <button onClick={() => setShowList(true)}
                                    class="cursor-pointer flex justify-between bg-gray-800 px-3 py-2 rounded-full text-white tracking-wider shadow-xl hover:bg-gray-900 hover:scale-105 duration-500 hover:ring-1 font-mono w-[250px]">
                                    <h3>Product Categories</h3>
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke-width="2"
                                        stroke="currentColor"
                                        class="w-5 h-5 animate-bounce"
                                    >
                                        <path
                                            stroke-linecap="round"
                                            stroke-linejoin="round"
                                            d="M19.5 13.5 12 21m0 0-7.5-7.5M12 21V3"
                                        ></path>
                                    </svg>
                                </button>
                            </div>
                            <div className='sm:hidden lg:block'>
                                <h3 className="font-semibold text-xl mb-8">Product Categories</h3>
                                <ul className="flex flex-col gap-8 text-lg">
                                    {[
                                        'Vegetable', 'Fruits', 'Juice', 'Meat', 'Smoothie', 'Bread',
                                        'Sea Foods', 'Pet Foods', 'Milk & Drinks', 'Drinks', 'Protein'
                                    ].map(item => (
                                        <li key={item} className="flex gap-2">
                                            <input type="checkbox" />
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                                <div>

                                </div>


                                <div className='w-64'></div>
                                <h3 className="font-semibold text-xl mt-16 mb-8 ">Brands</h3>
                                <ul className="flex flex-col gap-8 text-lg">
                                    {[
                                        'Refined Threads', 'Ethernal Chic', 'Yellow', 'Esctasy',
                                        'Urban Hive', 'Velvet Vista', 'Boldly Blue'
                                    ].map(brand => (
                                        <li key={brand} className="flex gap-2">
                                            <input type="checkbox" />
                                            {brand}
                                        </li>
                                    ))}
                                </ul>

                                <h3 className="font-semibold text-xl mt-16 mb-8">Weight</h3>
                                <ul className="flex flex-col gap-8 text-lg">
                                    {['500 Gram', '1kg', '2kg', '3kg', '5kg'].map(w => (
                                        <li key={w} className="flex gap-2">
                                            <input type="checkbox" />
                                            {w}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            {
                                showList &&
                                <div className=''>
                                    <button onClick={() => setShowList(false)} className='absolute right-3 top-5 text-3xl font-bold bg-red-500 text-white w-10 h-10 rounded-full'>
                                        X
                                        </button>
                                        <div className='mt-8'>
                                            <ul className="flex flex-col gap-8 text-lg">
                                                {[
                                                    'Vegetable', 'Fruits', 'Juice', 'Meat', 'Smoothie', 'Bread',
                                                    'Sea Foods', 'Pet Foods', 'Milk & Drinks', 'Drinks', 'Protein'
                                                ].map(item => (
                                                    <li key={item} className="flex gap-2">
                                                        <input type="checkbox" />
                                                        {item}
                                                    </li>
                                                ))}
                                            </ul>
                                            <div className='w-64'></div>
                                            <h3 className="font-semibold text-xl mt-16 mb-8">Brands</h3>
                                            <ul className="flex flex-col gap-8 text-lg">
                                                {[
                                                    'Refined Threads', 'Ethernal Chic', 'Yellow', 'Esctasy',
                                                    'Urban Hive', 'Velvet Vista', 'Boldly Blue'
                                                ].map(brand => (
                                                    <li key={brand} className="flex gap-2">
                                                        <input type="checkbox" />
                                                        {brand}
                                                    </li>
                                                ))}
                                            </ul>

                                            <h3 className="font-semibold text-xl mt-16 mb-8">Weight</h3>
                                            <ul className="flex flex-col gap-8 text-lg">
                                                {['500 Gram', '1kg', '2kg', '3kg', '5kg'].map(w => (
                                                    <li key={w} className="flex gap-2">
                                                        <input type="checkbox" />
                                                        {w}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    
                                </div>
                            }
                        </div>

                        {/* SIDEBAR BANNER */}
                        <div className='mt-6 bg-[url("https://quomodosoft.com/html/ecoshop/assets/images/homepage-one/sidebar-img.png")] bg-cover bg-center rounded-lg text-white p-6 min-h-[220px]'>
                            <p className="text-sm">TRENDY</p>
                            <h3 className="font-bold text-2xl mt-2">
                                Best Shoeless <br /> Shoes
                            </h3>
                            <a href="#" className="inline-flex items-center mt-6">
                                Shop Now <MdOutlineKeyboardArrowRight className="ml-1" />
                            </a>
                        </div>
                    </aside>

                    {/* PRODUCTS AREA */}
                    <main className="w-full lg:w-3/4">

                        {/* SORT BAR */}
                        <div className="flex flex-col sm:flex-row sm:text-xs lg:text-lg justify-between items-start sm:items-center shadow-md rounded-md lg:px-6 lg:py-4 sm:px-2 sm:py-2 mb-8">
                            <p>Showing 1–16 of 66 results</p>

                            <div className="flex items-center lg:gap-2 relative sm:text-xs lg:text-lg whitespace-nowrap text-gray-500">
                                <span>Sort by:</span>
                                <button onClick={onClick} className='flex justify-between items-center'>
                                    <span className='lg:p-5 text-gray-500'>All Categories</span>
                                    <span className={`lg:p-4 text-gray-600 transition-transform duration-300 ${open ? "rotate-180" : ""}`}><MdOutlineKeyboardArrowDown /></span>
                                </button>
                                {
                                    open && (
                                        <div
                                            className={`absolute lg:-right-5 lg:top-10 sm:top-4 sm:-right-5 text-black w-44 mt-2 bg-white rounded-xl shadow-lg overflow-hidden z-50
                                transition-all duration-300 origin-top ${open
                                                    ? "scale-y-100 opacity-100"
                                                    : "scale-y-0 opacity-0 pointer-events-none"}`}>
                                            <ul className="py-2 text-sm ">
                                                <li className="px-4 py-2 hover:bg-gray-100 hover:font-bold cursor-pointer">
                                                    Vegetable
                                                </li>
                                                <li className="px-4 py-2 hover:bg-gray-100 hover:font-bold cursor-pointer">
                                                    Juice
                                                </li>
                                                <li className="px-4 py-2 hover:bg-gray-100 hover:font-bold cursor-pointer">
                                                    Fruits
                                                </li>
                                                <li className="px-4 py-2 hover:bg-gray-100 hover:font-bold cursor-pointer">
                                                    Meat
                                                </li>
                                            </ul>
                                        </div>
                                    )
                                }
                            </div>
                        </div>

                        {/* PRODUCT GRID */}
                        <div className="grid gap-8">
                            <ShopItemCard />
                        </div>

                        {/* DEAL BANNER */}
                        <div className='bg-[url("https://quomodosoft.com/html/ecoshop/assets/images/homepage-one/product-deal-.webp")] bg-cover bg-center rounded-lg text-white text-center py-12 px-6 my-10'>
                            <h3 className="font-bold text-3xl mb-4">
                                Get the best deal for Grocery Items
                            </h3>
                            <a href="#" className='inline-flex items-center bg-[#FEBB37] text-black px-5 py-3 rounded-md font-medium'>
                                Shop Now <MdOutlineKeyboardArrowRight className="ml-1" />
                            </a>
                        </div>

                        {/* MORE PRODUCTS */}
                        <div className="grid gap-8">
                            <ShopItemCard2 />
                        </div>
                    </main>
                </div>
            </section>

            <Footer />
        </div>
    )
}

export default Shop
