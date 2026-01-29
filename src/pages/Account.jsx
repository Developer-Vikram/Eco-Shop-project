import React, { useState } from "react";
import Header from "../Components/Header";
import Footer from "../Components/Footer";
import { Link } from "react-router-dom";

import { MdDashboard, MdOutlinePayment, MdSupportAgent } from "react-icons/md";
import { FaUser, FaCartShopping, FaTruck } from "react-icons/fa6";
import { IoMdHeart } from "react-icons/io";
import { FiMapPin } from "react-icons/fi";
import { AiTwotoneLike } from "react-icons/ai";
import {
  RiLockPasswordFill,
  RiUserSettingsFill,
} from "react-icons/ri";
import { BsCartCheckFill } from "react-icons/bs";
import { IoLogOut } from "react-icons/io5";
import Dashboard from "./Dashboard";
import PersonalInfo from "../Components/PersonalInfo";
import Payment from "../Components/Payment";
import Cart from "../Components/Cart";
import Order from "../Components/Order";
import WishlistDash from "../Components/WishlistDas";
import Address from "../Components/Address";
import Reviews from "../Components/Reviews";
import { TbSettingsSearch } from "react-icons/tb";
import ResetPass from "../Components/ResetPass";
import Ticket from "../Components/Ticket";

const Account = () => {
  const [activeTab, setActiveTab] = useState("dashboard");

  const dashlist = [
    { id: 1, name: "Dashboard", icon: <MdDashboard />, key: "dashboard" },
    { id: 2, name: "Personal Info", icon: <FaUser />, key: "personal" },
    { id: 3, name: "Payment Method", icon: <MdOutlinePayment />, key: "payment" },
    { id: 4, name: "Orders", icon: <FaCartShopping />, key: "order" },
    { id: 5, name: "Wishlist", icon: <IoMdHeart />, key: "wishlist" },
    { id: 6, name: "Address", icon: <FiMapPin />, key: "address" },
    { id: 7, name: "Reviews", icon: <AiTwotoneLike />, key: "reviews" },
    { id: 8, name: "Change Password", icon: <RiLockPasswordFill />, key: "password" },
    { id: 9, name: "Support Tickets", icon: <TbSettingsSearch />, key: "tickets" },
  ];

  const profilecard = [
    { id: 1, icon: <BsCartCheckFill />, name: "New Orders", number: "656" },
    { id: 2, icon: <FaTruck />, name: "Delivery Completed", number: "99783" },
    { id: 3, icon: <RiUserSettingsFill />, name: "Support Tickets", number: "09" },
  ];

  return (
    <div>
      <Header />

      {/* Banner */}
      <div className='bg-[url("https://quomodosoft.com/html/ecoshop/assets/images/homepage-one/page-title-banner.png")]'>
                <div className='sm:flex sm:flex-col gap-5 lg:block sm:text-center lg:text-start px-4 py-16 lg:max-w-[73%] mx-auto'>
                    <a href="/">Home/Dashboard</a>
                    <h3 className='font-bold text-3xl text-center'>User Dashboard</h3>
                </div>
            </div>

      <section className="lg:mx-52 shadow-lg rounded-xl lg:p-8 sm:p-3 mt-10">
        <div className="flex lg:flex-row sm:flex-col gap-10 ">

          {/* LEFT SIDEBAR */}
          <div className="lg:w-1/4 sm:grid sm:grid-cols-2 lg:block gap-3 lg:max-w-[200px]">

            {dashlist.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.key)}
                className={`flex gap-2 items-center text-xl mb-6 w-full
                  ${activeTab === item.key
                    ? "text-green-600 font-bold"
                    : "text-gray-500"}`}>
                {item.icon}
                {item.name}
              </button>
            ))}

            {/* LOGOUT  */}
            <Link
              to="/login"
              className="flex gap-2 items-center text-xl text-red-500 mt-5"
            >
              <IoLogOut />
              Log Out
            </Link>

          </div>

          {/* RIGHT CONTENT */}
          <div className="lg:w-3/4">

            {activeTab === "dashboard" && (
              <>
                
                <Dashboard/>
              </>
            )}

            {activeTab === "personal" && (
              <div>
                <PersonalInfo />
              </div>
            )}
            {activeTab === "address" && (
              <div>
                <Address />
              </div>
            )}
            {activeTab === "reviews" && (
              <div>
                <Reviews />
              </div>
            )}

            {activeTab === "payment" && (
              <div>
                <Payment/>
              </div>
            )}

            {activeTab === "order" && (
              <Order/>
            )}

            {activeTab === "wishlist" && (
              <div>
                <WishlistDash/>
              </div>
            )}

            {activeTab === "password" && (
              <div>
                <ResetPass/>
              </div>
            )}
            {activeTab === "tickets" && (
              <div>
                <Ticket/>
              </div>
            )}

          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Account;
