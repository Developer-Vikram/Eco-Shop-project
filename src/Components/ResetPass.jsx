import React from 'react'
import img from "../assets/images/reset.webp"

const ResetPass = () => {
    return (
        <>
            <section>
                <div className='flex justify-between sm:flex-col sm:gap-10 lg:flex-row'>
                    <div className='lg:w-[475px] flex flex-col gap-5 lg:px-14 text-gray-400'>
                        <h2 className="text-2xl font-bold mb-4 text-black">
                            Change Password
                        </h2>
                        <span>
                            <label htmlFor="">Current password*</label>
                        <input
                            type="password"
                            placeholder="*******"
                            className="border p-2 block mb-3 w-full"
                        />
                        </span>
                        <span>
                            <label htmlFor="">New Password*</label>
                        <input
                            type="password"
                            placeholder="New Password"
                            className="border p-2 block mb-3 w-full"
                        />
                        </span>
                        <span>
                            <label htmlFor=""> Re-enter Password*</label>
                        <input
                            type="password"
                            placeholder="New Password"
                            className="border p-2 block mb-3 w-full"
                        />
                        </span>
                        <div className='flex gap-10 items-center'>
                            <a href="" className='text-black text-xl'>cancel</a>
                        <button className="bg-green-600 text-white px-6 py-2 rounded font-medium">
                            Update Password
                        </button>
                        
                        </div>
                    </div>
                    <div>
                        <img src={img} alt="" />
                    </div>
                </div>
            </section>
        </>
    )
}

export default ResetPass