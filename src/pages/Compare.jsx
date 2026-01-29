import React from 'react'
import Footer from '../Components/Footer'
import Header from '../Components/Header'
import img1 from "../assets/images/egg.webp"
import img2 from "../assets/images/steak.webp"
import img3 from "../assets/images/musghroom.webp"
import { IoSearchOutline } from 'react-icons/io5'
import { IoIosStar } from 'react-icons/io'

const Compare = () => {
  const compareCard = [
    {
      id:1,
      name:"Eggs",
      price:"$6.99",
      image:img1,
    },
    {
      id:2,
      name:"Steak",
      price:"$10.99",
      image:img2,
    },
    {
      id:3,
      name:"Mushrooms",
      price:"$8.99",
      image:img3,
    },
  ]
  return (
    <>
      <div>
        <Header />
      </div>
      <div className='bg-[url("https://quomodosoft.com/html/ecoshop/assets/images/homepage-one/page-title-banner.png")]'>
                <div className='sm:flex sm:flex-col gap-5 lg:block sm:text-center lg:text-start px-4 py-16 lg:max-w-[73%] mx-auto'>
                    <a href="/">Home/Compare</a>
                    <h3 className='font-bold text-3xl text-center'>Compare</h3>
                </div>
            </div>

            <section>
              <div className='flex sm:flex-col lg:flex-row lg:max-w-[1320px] mx-auto mt-20 border-green-600 border-[0.2px]'>
                <div className='bg-gray-100'>
                  <td className='pb-52 p-5'>
                    <div className='flex flex-col gap-4 px-4'>
                      <h5 className='font-bold'>Product comparision</h5>
                      <p className='max-w-sm text-gray-600'>Select products to see the differences and similarities between them</p>
                    </div>
                  </td>
                  <div className='flex flex-col  px-4 py-10 items-start'>
                  <th className='p-5'>Star Rating</th>
                  <th className='p-5'>Availability</th>
                  <th className='p-5'>Specification</th>
                  </div>
                </div>
                <div>
                  <tbody className='grid sm:grid-cols-1 lg:grid-cols-3 sm:items-center sm:justify-center'>
                    {
                      compareCard.map((prop) =>(
                        <div key={prop.id} className=''>
                          <div className='border  flex flex-col h-auto p-5 w-72 gap-5 justify-center  items-center'>
                          <div className='bg-green-50 flex border rounded-lg items-center pr-2'>
                    <input type="text" className='px-3 py-2 bg-green-50' />
                    <IoSearchOutline className='text-2xl font-bold text-green-500'/>
                    </div>
                          <div>
                            <img src={prop.image} className='h-[157px] w-auto' alt="" />
                          </div>
                          <div className='flex flex-col gap-3 items-center'>
                            <h3 className='font-semibold'>{prop.name}</h3>
                            <p className='font-bold text-red-500'>{prop.price}</p>
                          </div>
                          </div>
                          <div>
                      <p className='p-5 pt-10 text-yellow-500 flex'>
                        <IoIosStar />
                        <IoIosStar />
                        <IoIosStar />
                        <IoIosStar />
                        <IoIosStar />
                      </p>
                      <p className='p-5 text-green-600 font-bold'>In stock</p>
                      <p className='p-5 text-gray-500'>N/A</p>
                    </div>
                        </div>
                        
                      ))
                    }
                  
                  </tbody>
                </div>
              </div>
            </section>
      <div>
        <Footer/>
      </div>
    </>
  )
}

export default Compare