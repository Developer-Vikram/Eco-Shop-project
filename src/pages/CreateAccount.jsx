import React from 'react'
import Header from '../Components/Header'
import Footer from '../Components/Footer'
import img1 from "../assets/images/account-img.webp";
import line from "../assets/images/vector-line.png";
import { Link } from 'react-router-dom';

const CreateAccount = () => {
    return (
        <>
            <div>
                <Header />
            </div>
            <section className="w-full">
                <div className="grid grid-cols-1 lg:grid-cols-2 max-w-[98%] lg:max-w-[72%] mx-auto gap-10 lg:gap-32 lg:mt-20">

                    {/* FORM */}
                    <div className="shadow-lg p-6 sm:p-8 lg:py-20 rounded-md">
                        <div className="flex flex-col justify-center items-center">
                            <h5 className="font-bold text-2xl sm:text-3xl">Create Account</h5>
                            <img src={line} alt="" />
                        </div>

                        <div className="flex flex-col gap-6 mt-6">

                            {/* First + Last Name */}
                            <div className="flex lg:flex-row sm:flex-col gap-4">
                                <span className="flex flex-col gap-2 w-full">
                                    <label className="text-gray-400 font-medium">First Name*</label>
                                    <input
                                        type="text"
                                        placeholder="First Name"
                                        className="w-full border px-3 py-3 rounded-lg bg-green-50"
                                    />
                                </span>

                                <span className="flex flex-col gap-2 w-full">
                                    <label className="text-gray-400 font-medium">Last Name*</label>
                                    <input
                                        type="text"
                                        placeholder="Last Name"
                                        className="w-full border px-3 py-3 rounded-lg bg-green-50"
                                    />
                                </span>
                            </div>

                            {/* Email */}
                            <div className="flex flex-col gap-2 w-full">
                                <label className="text-gray-400 font-medium">Email</label>
                                <input
                                    type="email"
                                    placeholder="user@gmail.com"
                                    className="w-full border px-3 py-3 rounded-lg bg-green-50"
                                />
                            </div>

                            {/* Password */}
                            <div className="flex sm:flex-col lg:flex-row gap-4">
                                <span className="flex flex-col gap-2 w-full">
                                    <label className="text-gray-400 font-medium">Password*</label>
                                    <input
                                        type="password"
                                        placeholder="****"
                                        className="w-full border px-3 py-3 rounded-lg bg-green-50"
                                    />
                                </span>

                                <span className="flex flex-col gap-2 w-full">
                                    <label className="text-gray-400 font-medium">Confirm Password*</label>
                                    <input
                                        type="password"
                                        placeholder="****"
                                        className="w-full border px-3 py-3 rounded-lg bg-green-50"
                                    />
                                </span>
                            </div>

                            {/* Terms */}
                            <div className="flex gap-2 text-sm  items-center">
                                <input type="checkbox" />
                                <p className="text-gray-400">
                                    I agree all terms and condition in <span className="text-black">EcoShop</span>
                                </p>
                            </div>

                            {/* Button */}
                            <div className="flex flex-col text-center gap-3">
                                <button className="bg-green-600 font-semibold text-white py-3 rounded-lg">
                                    Create Account
                                </button>

                                <span className="flex justify-center gap-1 text-sm">
                                    <p className="text-gray-500">Already have an account?</p>
                                    <Link to="/login" className="text-green-600 font-medium">
                                        Log in!
                                    </Link>
                                </span>
                            </div>

                        </div>
                    </div>

                    {/* IMAGE  */}
                    <div className="flex items-center">
                        <img src={img1} alt="" />
                    </div>

                </div>
            </section>

            <div>
                <Footer />
            </div>
        </>
    )
}

export default CreateAccount