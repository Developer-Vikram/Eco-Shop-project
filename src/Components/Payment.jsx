import React, { useState } from "react";
import img1 from "../assets/images/payment-img-1.png";
import img2 from "../assets/images/payment-img-2.png";
import img3 from "../assets/images/payment-img-3.png";
import img4 from "../assets/images/payment-img-4.png";

const Payment = () => {
    const [showModal, setShowModal] = useState(false);
    const [showCard, setShowCard] = useState(false);

    const methods = [
        {
            id: 1,
            image: img1,
            name: "State Bank of India",
            cardnum: "Bank********5843",
        },
        {
            id: 2,
            image: img2,
            name: "Master Card",
            cardnum: "MCARD********2951",
        },
        {
            id: 3,
            image: img3,
            name: "Paypal Account",
            cardnum: "Paypal********4582",
        },
        {
            id: 4,
            image: img4,
            name: "Visa Card",
            cardnum: "VISA********7196",
        },
    ];

    return (
        <>
            <section>
                <div className=" grid sm:grid-cols-1">
                    {methods.map((prop) => (
                        <div key={prop.id}>
                            <div className="flex lg:justify-between sm:flex-col lg:flex-row gap-y-7">
                                <div className="flex sm:flex-col lg:flex-row gap-6 items-center">
                                    <img src={prop.image} alt="" />
                                    <div className="flex flex-col gap-2">
                                        <h3 className="font-bold text-2xl">{prop.name}</h3>
                                        <p>{prop.cardnum}</p>
                                        <p className="text-green-600">Verified</p>
                                    </div>
                                </div>

                                <div className="place-content-center sm:flex lg:block">
                                    <button className="bg-green-600 text-white px-8 py-4 rounded-lg">
                                        Manage
                                    </button>
                                </div>
                            </div>
                            <hr className="my-10" />
                        </div>
                    ))}

                    {/* ACTION BUTTONS */}
                    <div className="flex gap-6  sm:justify-center lg:block">
                        <button onClick={() => setShowCard(true)}
                        className="bg-green-600 px-8 py-3 text-white rounded-lg">
                            Add Card
                        </button>

                        <button
                            onClick={() => setShowModal(true)}
                            className="border border-black px-8 py-3 lg:ml-6 rounded-lg"
                        >
                            Add Bank
                        </button>
                    </div>
                </div>
            </section>

            {/* MODAL */}
            {showModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
                    <div className="bg-white w-[420px] rounded-xl p-6 relative">
                        {/* CLOSE */}
                        <button
                            onClick={() => setShowModal(false)}
                            className="absolute top-3 right-4 text-xl font-bold" >
                            ✕
                        </button>

                        <h2 className="text-2xl font-bold mb-6">Add Bank / Card</h2>

                        <form className="flex flex-col gap-4">
                            <input
                                type="text"
                                placeholder="Bank Name"
                                className="border p-3 rounded"
                            />

                            <input
                                type="number"
                                placeholder="Account / Card Number"
                                className="border p-3 rounded"/>

                            <input
                                type="text"
                                placeholder="Account Holder Name"
                                className="border p-3 rounded"/>

                            <input
                                type="text"
                                placeholder="IFSC Code"
                                className="border p-3 rounded" />

                            <button
                                type="submit"
                                className="bg-green-600 text-white py-3 rounded-lg mt-4">
                                Save Details
                            </button>
                        </form>
                    </div>
                </div>
            )}


                        {/* Add card */}

                        {showCard && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
                    <div className="bg-white w-[420px] rounded-xl p-6 relative">
                        {/* CLOSE */}
                        <button
                            onClick={() => setShowCard(false)}
                            className="absolute top-3 right-4 text-xl font-bold" >
                            ✕
                        </button>

                        <h2 className="text-2xl font-bold mb-6">Add Card</h2>

                        <form className="flex flex-col gap-4">
                            <input
                                type="number"
                                placeholder="Card Number"
                                className="border p-3 rounded"/>

                            <input
                                type="text"
                                placeholder="Card Holder Name"
                                className="border p-3 rounded"/>

                            <div className="flex sm:flex-col lg:flex-row gap-4">
                                <span className="flex flex-col gap-2 w-full">
                                    <label className="text-gray-400 font-medium">Expiry Date*</label>
                                    <input name="" id="" type="date" className="w-full border px-4 py-3 rounded-lg text-gray-400"/>
                                        
                                </span>

                                <span className="flex flex-col gap-2 w-full">
                                    <label className="text-gray-400 font-medium">CVV*</label>
                                    <input
                                        type="password"
                                        placeholder="****"
                                        className="w-full border px-3 py-3 rounded-lg"
                                    />
                                </span>
                            </div>

                            <button
                                type="submit"
                                className="bg-green-600 text-white py-3 rounded-lg mt-4">
                                Save Details
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </>
    );
};

export default Payment;
