import React from 'react'
import bgimg1 from '../assets/images/bg-img-1.webp'
import bgimg2 from '../assets/images/bg-2.webp'
import bgimg3 from '../assets/images/bg-3.webp'
import img1 from '../assets/images/c-shop-img-1.webp'
import img2 from '../assets/images/c-shop-img-2.webp'
import img3 from '../assets/images/c-shop-img-3.webp'
import { MdOutlineKeyboardArrowRight } from 'react-icons/md'
import { Link } from 'react-router-dom'

const carddata = [
  {
    id: 1,
    bgimg: bgimg1,
    img: img1,
    para: 'FRUITS',
    title: 'Healthy & Good Fruits',
    shop: 'Shop Now',
    btncolor: 'bg-[#34a853]',
  },
  {
    id: 2,
    bgimg: bgimg2,
    img: img2,
    para: 'VEGETABLES',
    title: 'Fresh & Good Vegetables',
    shop: 'Shop Now',
    btncolor: 'bg-[red]',
  },
  {
    id: 3,
    bgimg: bgimg3,
    img: img3,
    para: 'JUICES',
    title: 'Best Fruit Juices',
    shop: 'Shop Now',
    btncolor: 'bg-[#921EFF]',
  },
]

const HealthyGoods = () => {
  return (
    <div className="flex gap-6 flex-wrap justify-center">
      {carddata.map((prop, idx) => (
        <div
          key={prop.id}
          style={{
            backgroundImage: `url(${prop.bgimg})`,
            backgroundPosition: 'center',
            backgroundSize: 'cover',
          }}
          className="lg:w-96 lg:h-96 flex flex-col cursor-pointer  justify-between p-4 rounded-xl"
        >
          {idx % 2 === 0 ? (
            <>
              <div className='px-5'>
                <p className="text-sm font-medium">{prop.para}</p>
                <h1 className="text-xl font-bold">{prop.title}</h1>
                <Link to={"/shop"} className={`${prop.btncolor} text-white px-4 py-2 mt-2 inline-flex items-center gap-1 rounded`}>
                  {prop.shop}
                  <MdOutlineKeyboardArrowRight className="text-xl" />
                </Link>
              </div>

              <img src={prop.img} alt={prop.title} />
            </>
          ) : (
            <>
              <img src={prop.img} alt={prop.title} />

              <div className='px-5'>
                <p className="text-sm font-medium">{prop.para}</p>
                <h1 className="text-xl font-bold">{prop.title}</h1>

                <Link to="/shop" className={`${prop.btncolor} text-white px-4 py-2 mt-2 inline-flex items-center gap-1 rounded`}>
                  {prop.shop}

                  <MdOutlineKeyboardArrowRight className="text-xl" />
                </Link>
              </div>
            </>
          )}
        </div>
      ))}
    </div>
  )
}

export default HealthyGoods
