import React from 'react'
import { BsCartCheckFill } from 'react-icons/bs';
import { FaUser, FaCartShopping, FaTruck } from "react-icons/fa6";
import { RiUserSettingsFill } from 'react-icons/ri';


const Dashboard = () => {
    const profilecard = [
        { id: 1, icon: <BsCartCheckFill />, name: "New Orders", number: "656" },
        { id: 2, icon: <FaTruck />, name: "Delivery Completed", number: "99783" },
        { id: 3, icon: <RiUserSettingsFill />, name: "Support Tickets", number: "09" },
    ];
    return (
        <>
            <div className="lg:ml-12">
                <div className=' flex justify-between'>
                    <div>
                        <p className="font-medium">Hello, Vikram</p>
                        <h5 className="font-bold text-2xl mt-4">
                            Welcome to your Profile
                        </h5>
                    </div>
                    <div>
                        <label class="relative inline-flex items-center cursor-pointer">
                            <input class="sr-only peer" value="" type="checkbox" />
                            <div class="peer ring-2 ring-gray-500 bg-gradient-to-r from-rose-400 to-red-900 rounded-full outline-none duration-500 after:duration-300 w-20 h-8  shadow-inner peer-checked:bg-gradient-to-r peer-checked:from-emerald-500 peer-checked:to-emerald-900 shadow-gray-900 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-gray-500  after:content-[''] after:rounded-full after:absolute after:outline-none after:h-12 after:w-12 after:bg-gray-900 after:-top-2 after:-left-2 after:flex after:justify-center after:items-center after:border-4 after:border-gray-500  peer-checked:after:translate-x-14">
                            </div>
                        </label>
                    </div>
                </div>
                <div className="gap-10 lg:flex mt-8 lg:flex-row sm:flex-col  ">
                    {profilecard.map((prop) => (
                        <div
                            key={prop.id}
                            className="bg-[#1d1d1d] h-64 w-80 rounded-lg hover:bg-green-600 duration-300 group sm:mb-5 "
                        >
                            <div className="flex flex-col p-8 gap-5">
                                <div className="text-yellow-500 font-bold text-4xl flex group-hover:text-green-600">
                                    <span className="bg-white p-5 rounded-xl">
                                        {prop.icon}
                                    </span>
                                </div>
                                <div className="text-white">
                                    <p className="font-medium text-xl">{prop.name}</p>
                                    <h3 className="font-bold text-3xl">{prop.number}</h3>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
                <div className="flex sm:flex-col lg:flex-row  justify-between bg-[#F8F8F8] lg:p-10 sm:p-4 mt-8 rounded-lg">

                    <div >
                        <h3 className="font-bold text-2xl">Personal Information</h3>
                        <div className="flex gap-4 mt-5">
                            <div className="gap-5 flex flex-col">
                                <p>Name:</p>
                                <p>Email:</p>
                                <p>Phone:</p>
                                <p>City:</p>
                                <p>Zip:</p>
                            </div>
                            <div className="flex flex-col gap-5 font-medium">
                                <p>Vikram Thakur</p>
                                <p>demo.mail@mail.in</p>
                                <p>1234567890</p>
                                <p>New Delhi</p>
                                <p>201308</p>
                            </div>
                        </div>
                    </div>
                    <div className="h-44 w-[1px] bg-gray-500 mt-14 sm:hidden lg:block"></div>

                    <div>
                        <h3 className="font-bold inline-flex text-2xl">Shop Information</h3>
                        <div className="flex gap-7 mt-5">
                            <div className="flex flex-col gap-5">
                                <p>Name:</p>
                                <p>Email:</p>
                                <p>Phone:</p>
                                <p>City:</p>
                                <p>Zip:</p>
                            </div>
                            <div className="flex flex-col gap-5 font-medium">
                                <p>Eco Super Shop</p>
                                <p>demomail@mail.com</p>
                                <p>0987654321</p>
                                <p>New Delhi</p>
                                <p>1234568</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Dashboard