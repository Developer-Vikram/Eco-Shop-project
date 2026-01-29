import React from 'react'
import Header from '../Components/Header'
import Footer from '../Components/Footer'

const Refund = () => {
  return (
    <>
    <div>
        <Header/>
    </div>
    <div className='bg-[url("https://quomodosoft.com/html/ecoshop/assets/images/homepage-one/page-title-banner.png")] p-16 sm:flex sm:flex-col  sm:text-center gap-5'>
      <a href="/" className='lg:text-start'>Home/Returns</a>
      <h3 className='font-bold text-3xl text-center'>Refund & cancellation policy</h3>
    </div>
    <section>
        <div>
            <p className='leading-loose tracking-wide'>
                <h2 className='font-bold text-xl mt-5 text-black mb-3'>1. Order Cancellation</h2>
                Customers may cancel their order within a limited time period after placing it, provided the order has not yet been processed or shipped. Once an order is shipped, cancellation requests will no longer be accepted. Eco-Shop reserves the right to cancel orders due to unavailability of products, payment issues, or other operational reasons.
            </p>
        <hr />
            <p className='leading-loose tracking-wide'>
                <h2 className='font-bold text-xl mt-5 text-black mb-3'>2. Refund Eligibility</h2>
                Refunds are applicable only for products that are damaged, defective, incorrect, or not as described. Customers must notify Eco-Shop within a specified number of days after receiving the product to be eligible for a refund. Products must be unused and returned in their original packaging along with proof of purchase.
            </p>
        <hr />
            <p className='leading-loose tracking-wide'>
                <h2 className='font-bold text-xl mt-5 text-black mb-3'>3. Refund Process</h2>
                Once the returned product is received and inspected, Eco-Shop will notify the customer regarding the approval or rejection of the refund. Approved refunds will be processed through the original payment method within a reasonable time frame. Processing time may vary depending on the payment provider or bank.
            </p>
        <hr />
            <p className='leading-loose tracking-wide'>
                <h2 className='font-bold text-xl mt-5 text-black mb-3'>4. Non-Refundable Items</h2>
                Certain items may not be eligible for refunds, including perishable goods, personal care items, or products marked as non-refundable. Any such exclusions will be clearly mentioned on the product page before purchase.
            </p>
        <hr />
            <p className='leading-loose tracking-wide'>
                <h2 className='font-bold text-xl mt-5 text-black mb-3'>5. Contact & Policy Updates</h2>
                For any questions regarding cancellations or refunds, customers can contact Eco-Shop customer support through the details provided on the website. Eco-Shop reserves the right to update or modify this policy at any time without prior notice. Changes will be effective immediately once published on the website.
            </p>
        </div>
    </section>
    <div>
        <Footer/>
    </div>
    </>
  )
}

export default Refund