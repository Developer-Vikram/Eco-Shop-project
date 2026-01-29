import React from 'react'
import Header from '../Components/Header'
import Footer from '../Components/Footer'

const PrivacyPolicy = () => {
  return (
    <>
    <div>
        <Header/>
    </div>
    <div className='bg-[url("https://quomodosoft.com/html/ecoshop/assets/images/homepage-one/page-title-banner.png")] p-16 sm:flex sm:flex-col  sm:text-center gap-5'>
      <a href="/" className='lg:text-start'>Home/Privacy policy</a>
      <h3 className='font-bold text-3xl text-center'>Privacy policy</h3>
    </div>
    <section className='max-w-[100%]'>
        <div className='flex flex-col gap-5 max-w-[73%] mx-auto text-gray-700'>
            <p className='leading-loose tracking-wide'>
                <h3 className='font-bold text-xl mt-5 text-black mb-3'>1. User Information Collection</h3>
EcoShop par hum apne users ki privacy ko bahut seriously lete hain. Jab aap hamari website par visit karte hain, register karte hain, ya koi product purchase karte hain, tab hum aapse kuch personal information jaise naam, email address, phone number, delivery address aur payment related details collect kar sakte hain. Ye information sirf aur sirf aapko behtar services dene, orders process karne aur aapke experience ko improve karne ke liye li jaati hai. Hum bina aapki permission ke koi bhi unnecessary data collect nahi karte.
            </p>
            <hr />
            <p className='leading-loose tracking-wide'>
                <h3 className='font-bold text-xl mt-5 text-black mb-3'>2. Use of Collected Information</h3>
Jo information hum collect karte hain uska use order confirmation, delivery management, customer support, offers aur website functionality ko improve karne ke liye kiya jaata hai. Aapki details ka use marketing emails ya promotional notifications ke liye tabhi kiya jaata hai jab aap iske liye consent dete hain. EcoShop kisi bhi user ki personal information ka misuse nahi karta aur na hi ise kisi illegal activity ke liye use karta hai.
            </p>
            <hr />
            <p className='leading-loose tracking-wide'>
                <h3 className='font-bold text-xl mt-5 text-black mb-3'>3. Data Protection & Security</h3>
EcoShop aapke personal data ko secure rakhne ke liye appropriate technical aur organizational security measures follow karta hai. Hum secure servers, encrypted connections aur safe payment gateways ka use karte hain taaki aapki information unauthorized access, loss ya misuse se protected rahe. Phir bhi, internet par data transmission 100% secure nahi hota, isliye hum complete security ki guarantee nahi dete, lekin apni taraf se best possible protection ensure karte hain.
            </p>
            <hr />
            <p className='leading-loose tracking-wide'>
                <h3 className='font-bold text-xl mt-5 text-black mb-3'>4. Third-Party Services & Sharing</h3>
Hum aapki personal information ko bina aapki permission ke kisi third-party ke saath sell, rent ya trade nahi karte. Sirf trusted third-party services jaise payment gateways, delivery partners aur analytics tools ke saath limited information share ki jaati hai, jo order completion aur website performance ke liye zaroori hoti hai. Ye third-party services apni respective privacy policies follow karti hain aur data ko secure rakhne ki zimmedari unki hoti hai.
            </p>
            <hr />
            <p className='leading-loose tracking-wide'>
                <h3 className='font-bold text-xl mt-5 text-black mb-3'>5. User Rights & Policy Updates</h3>
EcoShop users ko poora adhikaar deta hai ki wo apni personal information ko access, update ya delete karwa sakte hain. Agar aapko apne data se related koi concern ho, to aap hume contact kar sakte hain. Hum samay-samay par apni Privacy Policy update kar sakte hain taaki legal requirements aur service improvements ke saath aligned rahe. Policy me kiye gaye changes website par update kar diye jaayenge aur users se request hai ki wo is page ko regularly check karte rahein.
            </p>
        </div>
        </section>
    <div>
        <Footer/>
    </div>
    </>
  )
}

export default PrivacyPolicy