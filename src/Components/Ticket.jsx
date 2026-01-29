import React, { useState } from "react";
import { FaCommentDots } from "react-icons/fa6";
import { ImBin } from "react-icons/im";

const Ticket = () => {
    const supports = [
        { id: 1, number: "#354", date: "11th Jan 2025", report: "I am unable to complete my checkout despite multiple attempts." },
        { id: 2, number: "#355", date: "19th Jan 2025", report: "My order shows delivered, but I haven’t received it yet." },
        { id: 3, number: "#356", date: "21st Dec 2025", report: "I want to change the delivery address for my order." },
        { id: 4, number: "#357", date: "13th July 2025", report: "Payment was deducted, but the order was not placed." },
        { id: 5, number: "#358", date: "3rd Mar 2025", report: "I received a damaged product and would like a replacement." },
        { id: 6, number: "#359", date: "30th Dec 2025", report: "I am unable to apply the discount coupon at checkout." },
        { id: 7, number: "#360", date: "26th Jan 2026", report: "Please help me reset my password as I can’t log in." },
    ];
    const [showBtn, setShowBtn] = useState(false);
    return (
        <div className="overflow-x-auto">
            <div className='flex pl-16 mb-10'>
                <button onClick={() => setShowBtn(true)}
                    className='bg-green-600 py-4 px-6 text-white rounded-lg'>
                Add New Support
                </button>
            </div>

            {
                showBtn && (
                    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
                        <div className="bg-white lg:w-[500px] sm:w-80 rounded-xl p-6 pt-10 pb-20" >
                            <div className='flex justify-between'>
                                <h3 className='font-bold text-xl mb-4'>Add New Ticket</h3>
                            <button onClick={() => setShowBtn(false)}
                            className="rounded-full bg-red-500 w-10 h-10 text-2xl font-bold text-white">
                                X
                            </button>
                            </div>
                            <div className="text-gray-600 flex flex-col gap-5">
                                <span className="flex flex-col">
                                    <label htmlFor="">Name*</label>
                                    <input type="text" placeholder="Name" className="border px-4 py-3 rounded-lg"/>
                                </span>
                                <div className="flex sm:flex-col">
                                    <span>
                                        <label htmlFor="">Email Address*</label>
                                        <input type="email" name="" id="" placeholder="user@gmail.com" className="border px-4 py-3 rounded-lg sm:w-full"/>
                                    </span>
                                    <span className="flex flex-col sm:w-full">
                                        <label htmlFor="">Phone*</label>
                                        <input type="text" placeholder="+91 123 4123 123" className="border px-4 py-3 rounded-lg"/>
                                    </span>
                                </div>
                                <span>
                                    <label htmlFor="">Description*</label>
                                    <textarea name="" id="" rows="5" cols="50"  className="border sm:w-full rounded-lg"></textarea>
                                </span>
                            </div>
                            <div className='flex justify-center w-full items-center text-center mt-10'>
                    <a href="" className='bg-green-600 text-white py-3 px-4 rounded-lg w-full'>Add Address</a>
                </div>
                        </div>
                        
                    </div>
                )
            }
            <table className="w-full border-collapse">
                {/* TABLE HEAD */}
                <thead>
                    <tr className="bg-green-50 border-b-2 text-left uppercase">
                        <th className="px-10 py-5">No</th>
                        <th className="px-10 py-5">Date</th>
                        <th className="px-10 py-5 text-center">Report</th>
                        <th className="px-10 py-5">Action</th>
                    </tr>
                </thead>

                {/* TABLE BODY */}
                <tbody>
                    {supports.map((prop) => (
                        <tr
                            key={prop.id}
                            className="border-b hover:bg-green-50"
                        >
                            <td className="px-10 py-5">{prop.number}</td>
                            <td className="px-10 py-5 whitespace-nowrap">{prop.date}</td>
                            <td className="px-10 py-5 text-center">{prop.report}</td>
                            <td className="px-10 py-5">
                                <div className="flex gap-4">
                                    <FaCommentDots className="text-green-500 cursor-pointer" />
                                    <ImBin className="text-red-600 cursor-pointer" />
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default Ticket;
