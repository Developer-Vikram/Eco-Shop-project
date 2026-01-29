import React from "react";
import img1 from "../assets/images/account-img.webp";
import line from "../assets/images/vector-line.png";
import Header from "../Components/Header";
import Footer from "../Components/Footer";
import { Link } from "react-router-dom";

const LoginPage = () => {
    return (
        <>
            <div>
                <Header />
            </div>
            <section className="max-w-[100%]">
                <div className="grid lg:grid-flow-col sm:max-w-[98%] lg:max-w-[72%] mx-auto gap-32 lg:mt-20">
                    <div className="shadow-lg p-8 lg:py-20 rounded-md">
                        <div className="flex flex-col justify-center items-center">
                            <h5 className="font-bold text-3xl">Log in</h5>
                            <img src={line} alt="" />
                        </div>

                        <div className="flex flex-col gap-7 mt-5">
                            <span className="flex flex-col gap-2">
                                <label className="text-gray-400 font-medium">Email Address*</label>
                                <input
                                    type="email"
                                    placeholder="Email"
                                    className="border py-3 px-2"
                                />
                            </span>

                            <span className="flex flex-col gap-2">
                                <label className="text-gray-400 font-medium">Password*</label>
                                <input
                                    type="password"
                                    placeholder="Password"
                                    className="border py-3 px-2"
                                />
                            </span>

                            <div className="flex justify-between">
                                <span className="flex gap-3">
                                    <input type="checkbox" name="" id="" />
                                    <p>Remember me!</p>
                                </span>
                                <a href="" className="text-green-600">Forgot Password?</a>
                            </div>
                            <div className="flex flex-col text-center gap-2">
                                <a href="" className="bg-green-600 font-semibold text-white py-3 rounded-lg">Login</a>
                                <span className="flex justify-center gap-1">
                                    <p className="text-gray-500">Don't have an account?</p>
                                    <Link to={"/create-account"} >Sign Up free!</Link>
                                </span>
                            </div>
                        </div>
                    </div>

                    <div>
                        <img src={img1} alt="" />
                    </div>
                </div>
            </section>

            <div>
                <Footer />
            </div>
        </>
    );
};

export default LoginPage;
