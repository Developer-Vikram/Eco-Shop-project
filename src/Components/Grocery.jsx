import React from 'react'
import img1 from "../assets/images/grocery-bg1.webp"
import img2 from "../assets/images/grocery-bg2.webp"
import { MdOutlineKeyboardArrowRight } from "react-icons/md";
import { Link } from 'react-router-dom';


const Grocery = () => {

    const grocerycard = [
        {
            id:1,
            img:img1,
            title:"The 14 Most Nutrient Dense Vegetables",
            subtitle:"Fresh Vegetables",
            shop: 'Shop Now',
            btncolor: 'bg-[#FEBB37]',
            
        },
        {
            id:2,
            img:img2,
            title:"Healthy & Goods Fruits",
            subtitle:"Fresh Fruits",
            shop: 'Shop Now',
            btncolor: 'bg-green-600',
        }
    ]

return (
    <>
    
<section>
    <div className='grid lg:grid-cols-2 gap-5 lg:max-w-[73%] mx-auto mt-20'>
        {
            grocerycard.map((prop) =>(
                <div
                key={prop.id}
                style={{backgroundImage: `url(${prop.img})`,
                        backgroundSize:"cover",  
                        backgroundPosition:"center"
                        }}
                        className='rounded-lg cursor-pointer'
                >

                    <div className='pt-4 px-8 p-14'>
                        <p className='uppercase font-medium'>
                            {prop.subtitle}
                        </p>
                        <h1 className='text-3xl font-bold max-w-sm mt-6'>{prop.title}</h1>
                        <Link to={"/shop"} className={`${prop.btncolor} text-white px-4 py-2 inline-flex items-center gap-1 rounded mt-10`}>
                                    {prop.shop}<MdOutlineKeyboardArrowRight className="text-xl" />
                                        </Link>
                        
                    </div>
                </div>
            ))
        }
    </div>
</section>
    </>
  )
}

export default Grocery