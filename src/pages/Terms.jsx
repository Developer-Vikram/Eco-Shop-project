import React from 'react'
import Header from '../Components/Header'
import Footer from '../Components/Footer'

const Terms = () => {
  return (
    <>
    <div>
        <Header/>
    </div>

    <div className='bg-[url("https://quomodosoft.com/html/ecoshop/assets/images/homepage-one/page-title-banner.png")] p-16 sm:flex sm:flex-col  sm:text-center gap-5'>
      <a href="/" className='lg:text-start'>Home/terms-conditinss</a>
      <h3 className='font-bold text-3xl text-center'>Terms & Conditions</h3>
    </div>
    <div className='flex flex-col gap-5 max-w-[73%] mx-auto text-gray-700'>
        <p className='leading-loose tracking-wide'>
            <h2 className='font-bold text-xl mt-5 text-black mb-3'>1. Acceptance of Terms</h2>
            By accessing or using the Eco-Shop website, you agree to be bound by these Terms & Conditions. If you do not agree with any part of these terms, you should not use our website or services. These terms apply to all visitors, users, and customers of Eco-Shop.
        </p>
        <hr />
        <p className='leading-loose tracking-wide'>
            <h2 className='font-bold text-xl mt-5 text-black mb-3'>
                2. Use of Website
            </h2>
            Eco-Shop grants users a limited, non-transferable, and revocable right to access and use the website for personal and lawful purposes only. You agree not to misuse the website, attempt unauthorized access, introduce malicious code, or engage in any activity that may harm the website’s functionality or reputation.
        </p>
        <hr />

        <p className='leading-loose tracking-wide'>
            <h2 className='font-bold text-xl mt-5 text-black mb-3'>3. Product Information & Pricing</h2>
            We strive to provide accurate product descriptions, images, and pricing. However, Eco-Shop does not guarantee that all product details are error-free or up to date. Prices and availability of products are subject to change without prior notice. In case of any pricing or listing error, Eco-Shop reserves the right to cancel or modify the order.
        </p>
        <hr />
        
        <p className='leading-loose tracking-wide'>
            <h2 className='font-bold text-xl mt-5 text-black mb-3'>4. Orders & Payments</h2>
            All orders placed on Eco-Shop are subject to acceptance and availability. We reserve the right to refuse or cancel any order for any reason, including suspected fraud or incorrect information. Payments must be completed through our secure payment gateways, and users are responsible for providing accurate billing details.
        </p>

        <p className='leading-loose tracking-wide'>
            <h2 className='font-bold text-xl mt-5 text-black mb-3'>5. Intellectual Property & Liability</h2>
            All content on Eco-Shop, including logos, text, images, and design elements, is the intellectual property of Eco-Shop and may not be copied or used without permission. Eco-Shop shall not be held liable for any indirect, incidental, or consequential damages arising from the use or inability to use our website or services.
        </p>
    </div>
    <div>
        <Footer/>
    </div>
    </>
  )
}

export default Terms