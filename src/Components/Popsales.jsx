import React from 'react'
import img1 from "../assets/images/p-img-1.webp"
import img2 from "../assets/images/p-img-2.webp"
import img3 from "../assets/images/p-img-3.webp"
import img4 from "../assets/images/p-img-4.webp"
import img5 from "../assets/images/p-img-5.webp"
import img6 from "../assets/images/p-img-6.webp"
import img7 from "../assets/images/p-img-7.webp"
import img8 from "../assets/images/p-img-8.webp"
import img9 from "../assets/images/p-img-9.webp"
import img10 from "../assets/images/p-img-10.webp"
import img11 from "../assets/images/p-img-11.webp"


const Popsales = () => {

    const salescard = [
        {
                    id:1,
                    img:img1,
                    title:"Fresh Bellpaper",
                    price1:"$12.99",
                    price2:"$6.99"
                },
                {
                    id:2,
                    img:img2,
                    title:"Cauliflower",
                    price1:"$10.99",
                    price2:"$5.99"
                },
                {
                    id:3,
                    img:img3,
                    title:"Potato",
                    price1:"$15.99",
                    price2:"$8.99"
                },
                {
                    id:4,
                    img:img4,
                    title:"Pomogranet",
                    price1:"$20.99",
                    price2:"$12.99"
                },
                {
                    id:5,
                    img:img5,
                    title:"Cabbage",
                    price1:"$12.99",
                    price2:"$6.99"
                },
                {
                    id:6,
                    img:img7,
                    title:"Fresh Cherry",
                    price1:"$10.99",
                    price2:"$5.99"
                },
                {
                    id:7,
                    img:img6,
                    title:"Ginger",
                    price1:"$15.99",
                    price2:"$8.99",
                },
                {
                    id:8,
                    img:img8,
                    title:"Fresh Banana",
                    price1:"$20.99",
                    price2:"$8.99"
                },
                {
                    id:9,
                    img:img9,
                    title:"Fresh Orange Juice",
                    price1:"$12.99",
                    price2:"$6.99"
                },
                {
                    id:10,
                    img:img10,
                    title:"Carrote",
                    price1:"$10.99",
                    price2:"$5.99"
                },
                {
                    id:11,
                    img:img11,
                    title:"Fresh Apple",
                    price1:"$15.99",
                    price2:"$8.99"
                },
                {
                    id:12,
                    img:img4,
                    title:"Pomogranate",
                    price1:"$20.99",
                    price2:"$12.99"
                }
    ]
  return (
    <>
    <section>
        <div className='lg:max-w-[73%] mx-auto lg:mb-72 px-2'>
        <div className='flex justify-between mt-10 mb-4'>
            <h3 className='text-3xl font-bold'>Popular Sales</h3>
            <a href="#" className='font-semibold text-xl hover:underline'>View All</a>
        </div>

        <div className='grid lg:grid-cols-3 sm:grid-cols-1 sm:gap-2 sm:sm:px-2 '>
            {
                salescard.map ((prop) =>(
                    <div className=''>
                    <div key={prop.id} className='flex gap-3  lg:mr-6  py-7 shadow-[0px_0px_2px_rgba(0,0,0,0.3)] cursor-pointer overflow-hidden group 
            transition-shadow duration-500  '>
                        <div className=' w-20 h-20 border-gray-50 border-[1px]'>
                            <img src={prop.img} alt="" className='object-cover transition-transform duration-500 group-hover:scale-125' />
                        </div>
                        <div>
                            <h3 className='font-semibold text-2xl'>{prop.title}</h3>
                            <span className='font-semibold text-xl text-gray-400 line-through' >{prop.price1}</span>
                            <span className='font-semibold text-xl text-red-600 ml-2'>{prop.price2}</span>
                        </div>
                    </div>
                    </div>
                ))
            }
        </div>
        </div>
    </section>
    </>
  )
}

export default Popsales