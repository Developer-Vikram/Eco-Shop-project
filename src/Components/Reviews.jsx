import React from 'react'
import img1 from "../assets/images/banana.webp"
import img2 from "../assets/images/orange.webp"
import img3 from "../assets/images/orange-fruit.webp"
import img4 from "../assets/images/strawberry.webp"
import { IoIosStar } from 'react-icons/io'

const Reviews = () => {
    const reviewCard = [
        { 
        id: 1, 
        image: img1,
        date:"22 December 2025",
        name: "Bananas Evidence-Based...", 
        review: "Fresh, naturally sweet bananas sourced for everyday health and energy." },

        { 
            id: 2, 
            image: img2, 
            date:"12 January 2026",
            name: "Orange Fruits is the source...", 
            review: "Juicy and refreshing oranges packed with vitamin C and natural goodness." },

        { 
            id: 3, 
            image: img3, 
            date:"22 January 2026",
            name: "Lemon Juice Can refresh...", 
            review: "Carefully grown with eco-friendly farming practices for pure nutrition." },

        { 
            id: 4, 
            image: img4, 
            date:"27 Fabruary 2026",
            name: "Strawberry Fruits...", 
            review: "Handpicked strawberries with rich flavor and vibrant freshness.Perfectly sweet." },
    ]
    return (
        <>
            <section>
                <div>
            <div className='grid lg:grid-cols-2 sm:grid-cols-1 gap-8'>
                {reviewCard.map((prop) => (
                    <div key={prop.id} className='grid lg:grid-cols-2 justify-center place-items-center items-center gap-5 shadow-md p-5'>
                        <div className='h-40 w-44'>
                            <img src={prop.image} alt="" className='w-full h-full' />
                        </div>
                        <div className='flex flex-col gap-3'>
                            <p>{prop.date}</p>
                            <span className='flex text-yellow-500 text-xl'>
                                <IoIosStar />
                                <IoIosStar />
                                <IoIosStar />
                                <IoIosStar />
                                <IoIosStar />
                            </span>
                            <h3 className='text-lg font-bold'>{prop.name}</h3>
                            <p className='text-gray-500'>{prop.review}</p>
                            <div className='flex mt-5'>
                                <a href="" className='bg-green-100 text-green-600 font-bold px-7 py-4 rounded-lg hover:bg-green-600 hover:text-white duration-500'>Edit Review</a>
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

export default Reviews