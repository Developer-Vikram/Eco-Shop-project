import React from 'react'
import { FaSearchDollar } from "react-icons/fa";
import { FaHandHoldingUsd } from "react-icons/fa";
import { FaTruckFast } from "react-icons/fa6";

const AboutCard = () => {

    const Cards =[
        {
            id:1,
            icon:<FaSearchDollar/>,
            title:"Choose product",
            subtitle:"If you are going to use a passage of you need to be sure there isn't anything emc barrassing hidden in the middle"
        },
        {
            id:2,
            icon:<FaHandHoldingUsd/>,
            title:"Make Your Payment",
            subtitle:"Experience hassle-free online shopping with our service! Simply choose the product you want"
        },
        {
            id:3,
            icon:<FaTruckFast/>,
            title:"Fast Delivery",
            subtitle:"Experience hassle-free online shopping with our service! enjoy fast delivery right to your doorstep."
        },
    ]
return (
    <>
<section>
    <div>
        <div className='grid lg:grid-cols-3 sm:grid-cols-1 gap-20 mt-10  lg:max-w-[73%] mx-auto'>
            {
                Cards.map((prop) => (
                    <div key={prop.id} className='flex flex-col sm:px-5 gap-5 text-center items-center justify-center '>
                        <div className='font-bold text-6xl bg-green-500 w-28 h-28 rounded-full inline-flex justify-center items-center'>
                            {prop.icon}
                        </div>
                        <h3 className='font-bold text-2xl'>{prop.title}</h3>
                        <p>{prop.subtitle}</p>
                    </div>
                ))
            }
        </div>
    </div>
</section>
    </>
  )
}

export default AboutCard