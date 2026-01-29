import React, { useEffect, useState } from 'react'
import { MdOutlineKeyboardArrowRight } from 'react-icons/md'
import { FaCartFlatbed } from "react-icons/fa6";
import { IoArrowUndoCircleOutline } from 'react-icons/io5';
import { GrSecure, GrTrophy } from "react-icons/gr";
import { Link } from 'react-router-dom';
import img2 from "../assets/images/hero-img-2.webp"
import img3 from "../assets/images/hero-img-3.webp"

const slides = [
    {
        image: "https://quomodosoft.com/html/ecoshop/assets/images/homepage-one/hero-img-1.webp",
        subtitle: "Fresh Grocery",
        title: "There's you can Buy your all of Grocery Products.",
        btnText: "Shop Now",
    },
    {
        image: img2,
        subtitle: "Organic Fruits",
        title: " We Provide Fresh and Organic Fruits To Your Door.",
        btnText: "Shop Now",
    },
    {
        image: img3,
        subtitle: "Healthy Lifestyle",
        title: " You Can Buy All the Grocery Items Hasslefree",
        btnText: "Shop Now",
    },
];

const Banner = () => {
    const [current, setCurrent] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrent((prev) => (prev + 1) % slides.length);
        }, 4000);
        return () => clearInterval(timer);
    }, []);

    const { image, subtitle, title, btnText } = slides[current];

    return (
        <>
            <section className='bg-[url("https://quomodosoft.com/html/ecoshop/assets/images/homepage-one/category-section-background.webp")] overflow-hidden'>

                {/* SLIDER */}
                <div className='relative'>
                    <div className='flex lg:flex-row w-full items-center justify-center sm:flex-col-reverse p-0 sm:p-3'>

                        {/* LEFT CONTENT */}
                        <div className='animate-fadeRight'>
                            <h3 className='font-semibold text-[#34A854] text-2xl uppercase '>
                                {subtitle}
                            </h3>

                            <h1 className='font-bold lg:text-6xl sm:text-3xl mt-2 sm:font-bold max-w-lg leading-relaxed tracking-widest'>
                                {title}
                            </h1>

                            <Link to="/shop"
                                className='bg-[#ffbb38] inline-flex px-8 py-2 mt-6 rounded-full items-center gap-3 font-semibold'>
                                {btnText}
                                <MdOutlineKeyboardArrowRight className='text-2xl font-bold' />
                            </Link>
                            {/* DOT BUTTONS */}
                    <div className="flex  gap-3 ml-2 mt-4">
                        {slides.map((_, index) => (
                            <button
                                key={index}
                                onClick={() => setCurrent(index)}
                                className= {`h-3 w-3 rounded-full transition-all ${current === index ? "bg-green-600 w-6" : "bg-gray-300"
                                    }`}
                            />
                        ))}
                    </div>
                        </div>

                        {/* RIGHT IMAGE (FIXED SIZE) */}
                        <div className="w-[320px] h-[320px] sm:w-[260px] sm:h-[260px] lg:w-[600px] lg:h-[650px] flex items-center justify-center animate-fadeLeft">
                            <img
                                src={image}
                                alt="hero"
                                className="w-full h-full object-contain"
                            />
                        </div>

                    </div>


                </div>

                {/* FEATURES */}
                <div className='p-0 sm:p-4'>
                    <div className='bg-[#34a854] lg:max-w-[73%] mx-auto p-5 rounded-lg grid lg:grid-cols-4 sm:gap-y-4 sm:p-3'>
                        <Feature icon={<FaCartFlatbed />} title="Free Shipping" desc="When ordering over $100" />
                        <Feature icon={<IoArrowUndoCircleOutline />} title="Free Return" desc="Get return within 30 days" />
                        <Feature icon={<GrSecure />} title="Secure Payment" desc="100% Secure online payment" />
                        <Feature icon={<GrTrophy />} title="Best Quality" desc="Original Product Guaranteed" />
                    </div>
                </div>

            </section>
        </>
    )
};

const Feature = ({ icon, title, desc }) => (
    <div className='text-white flex items-center gap-3'>
        <span className='text-3xl'>{icon}</span>
        <span>
            <h3 className='text-xl font-semibold'>{title}</h3>
            <p>{desc}</p>
        </span>
    </div>
);

export default Banner;
