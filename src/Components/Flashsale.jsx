import React, { useEffect, useState } from 'react'
import { MdOutlineKeyboardArrowRight } from "react-icons/md";
import { Link } from 'react-router-dom';

const Flashsale = () => {

  // ⏳ 2 days 19 hours 39 minutes 59 seconds (total seconds)
  const initialTime =
    2 * 24 * 60 * 60 + 19 * 60 * 60 + 39 * 60 + 59;

  const [timeLeft, setTimeLeft] = useState(initialTime);

  useEffect(() => {
    if (timeLeft <= 0) return;

    const timer = setInterval(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft]);

  const days = Math.floor(timeLeft / (24 * 60 * 60));
  const hours = Math.floor((timeLeft % (24 * 60 * 60)) / (60 * 60));
  const minutes = Math.floor((timeLeft % (60 * 60)) / 60);
  const seconds = timeLeft % 60;

  return (
    <>
      <section>
        <div className='lg:max-w-[73%] mx-auto lg:mt-10 sm:p-2'>
          <div className='bg-[url("https://quomodosoft.com/html/ecoshop/assets/images/homepage-one/flash_sale.webp")] bg-no-repeat relative'>
            <div className='lg:pl-16 lg:py-12 sm:px-4 lg:pb-5'>

              {/* ⏱ TIMER */}
              <div className='flex lg:gap-5 sm:gap-2 pt-5'>
                <TimeBox value={days} label="Days" color="text-[#ff0000]" />
                <TimeBox value={hours} label="Hours" color="text-[#87ceeb]" />
                <TimeBox value={minutes} label="Minutes" color="text-[#008000]" />
                <TimeBox value={seconds} label="Seconds" color="text-[#ff0000]" />
              </div>

              <h2 className='text-5xl font-bold mt-10'>WOO! Flash Sale</h2>
              <p className='max-w-sm leading-loose mt-4'>
                You get into the 2k+ best Products in br Flash offer with as in shaped sofa for sale.
              </p>

              <Link
                to="/shop"
                className='inline-flex bg-[#34A854] font-semibold mt-8 mb-5 justify-center items-center px-8 py-4 rounded-xl text-white'
              >
                Shop Now
                <MdOutlineKeyboardArrowRight className='mt-1 font-bold text-xl' />
              </Link>

            </div>

            {/* DISCOUNT BADGE */}
            <div className='bg-[#FEBB37] lg:flex flex-col rounded-full h-44 w-44 absolute bottom-10 right-32 sm:hidden text-center'>
              <span className='font-bold text-6xl mt-12'>26%</span>
              <span className='font-bold text-3xl'>OFF</span>
            </div>

          </div>
        </div>
      </section>
    </>
  )
};

const TimeBox = ({ value, label, color }) => (
  <div className='grid text-center'>
    <span
      className={`rounded-full bg-white lg:h-24 lg:w-24 sm:h-14 sm:w-14 
      font-bold text-2xl ${color} flex items-center justify-center`}
    >
      {String(value).padStart(2, "0")}
    </span>
    <span className='font-semibold'>{label}</span>
  </div>
);

export default Flashsale;
