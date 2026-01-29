import React from 'react'
import Header from '../Components/Header'
import { FaPlus } from 'react-icons/fa6'
import Footer from '../Components/Footer'

const Faq = () => {

  const FaQuestion =[
    {
      id:1,
      name:"Do you offer international shipping?",
      icon:<FaPlus/>
    },
    {
      id:2,
      name:"What is your return policy?",
      icon:<FaPlus/>
    },
    {
      id:3,
      name:"What payment methods do you accept?",
      icon:<FaPlus/>
    },
    {
      id:4,
      name:"How can I track my order?",
      icon:<FaPlus/>
    },
    {
      id:5,
      name:"How do I place an order on your website?",
      icon:<FaPlus/>
    },
  ]

  return (
    <>
    <Header/>
    
    <div className='bg-[url("https://quomodosoft.com/html/ecoshop/assets/images/homepage-one/page-title-banner.png")] p-16 sm:flex sm:flex-col  sm:text-center gap-5'>
      <a href="/" className='lg:text-start'>Home/FAQ</a>
      <h3 className='font-bold text-3xl text-center'>FAQ's</h3>
    </div>
    <section>
      <>
      <div>
        <div className='grid lg:grid-cols-2 gap-10 lg:p-14 sm:p-3'>
          <div className=''>
          <h5 className='font-bold text-2xl'>Frequently Asked Questions</h5>
          {
            FaQuestion.map((prop) =>(
              <div key={prop.id} className='shadow-md lg:mt-9 mb-10 py-5 px-4 rounded-lg cursor-pointer'>
                <div className='flex justify-between '>
                <span className='font-semibold'>{prop.name}</span>
                <span className='font-bold text-xl text-green-600'>{prop.icon}</span>
                </div>
              </div>
            ))
          }
        </div>
        <div className='flex flex-col gap-5 shadow-lg sm:p-4 '>
        <div className='flex flex-col justify-center items-center mt-6'>
          <h3 className='font-bold text-3xl'>Have Any Question</h3>
          <img src="https://quomodosoft.com/html/ecoshop/assets/images/homepage-one/vector-line.png" alt="" />
        </div>
        <div>
        <p>Name*</p>
        <input type="text" placeholder='Name' className='border rounded-md py-3 px-2 lg:w-[80%] sm:w-[100%]' />
        </div>
        <div>
        <p>Email*</p>
        <input type="text" placeholder='user@gmail.com' className='border rounded-md py-3 px-2 lg:w-[80%] sm:w-[100%]' /></div>
        <div>
        <p>Subject*</p>
        <input type="text" placeholder='Subject' className='border rounded-md py-3 px-2 lg:w-[80%] sm:w-[100%]' />
        </div>
        <div>
        <p>Message</p>
        <textarea name="" placeholder='Write message......' id="" className='border rounded-md py-16 px-2 lg:w-[80%] sm:w-[100%]'></textarea></div>
        <a href="#" className='bg-green-600 py-3 text-center font-medium text-white rounded-md'>Send Now</a>
        </div>
        </div>
      </div>
      </>
      <Footer/>
    </section>
    </>
  )
}

export default Faq