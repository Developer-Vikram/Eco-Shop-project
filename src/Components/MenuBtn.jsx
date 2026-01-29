import { useState } from "react";
import { RiLoopLeftFill, RiMenu2Fill } from "react-icons/ri";
import { LiaShoppingBagSolid } from "react-icons/lia";
import { FiSearch } from "react-icons/fi";
import { AiOutlineHeart } from "react-icons/ai";
import { BiGitCompare, BiHeart } from "react-icons/bi";
import { Link } from "react-router-dom";
import { FaAnchor, FaAndroid, FaBicycle, FaGamepad, FaGears, FaMobileScreenButton, FaVolleyball } from "react-icons/fa6";
import { IoMdHome } from "react-icons/io";
import { MdOutlineKeyboardArrowRight, MdPersonPin } from "react-icons/md";
import { LuMilk } from "react-icons/lu";


    const SideMenu =[
    {
      id:1,
      name:"Vegitables",
      icon:"🥦"
    },
    {
      id:2,
      name:"Fruits",
      icon:"🍎"
    },
    {
      id:3,
      name:"Juice",
      icon:"🧃"
    },
    {
      id:4,
      name:"Meat",
      icon:"🥩"
    },
    {
      id:5,
      name:"Smoothie",
      icon:"🥤"
    },
    {
      id:6,
      name:"Bread",
      icon:"🍞"
    },
    {
      id:7,
      name:"Sea Food",
      icon:"🦐"
    },
    {
      id:8,
      name:"Pet Food",
      icon:"🐶"
    },
    {
      id:9,
      name:"Milk & Drinks",
      icon:"🥛"
    },
    {
      id:10,
      name:"Protien",
      icon:"💪"
    },
  ]


const MobileHeader = () => {

  const [open, setOpen] = useState(false);

  

  return (
    <>
      {/* Header (only mobile) */}
      <div className="flex justify-between items-center pt-5 px-4 lg:hidden">
        <button
          className="text-2xl"
          onClick={() => setOpen(true)}
        >
          <RiMenu2Fill />
        </button>

        <Link to={"/"}>
        <div className="pl-5">
          <img
            className="w-[120px]"
            src="https://quomodosoft.com/html/ecoshop/assets/images/logos/logo.webp"
            alt="logo"
          />
        </div></Link>

        <Link to={"/cart"} >
        <span className="text-2xl">
          <LiaShoppingBagSolid />
        </span></Link>
      </div>

      {/* Sidebar */}
      <MobileMenu open={open} setOpen={setOpen} />
    </>
  );
};

export default MobileHeader;

const MobileMenu = ({ open, setOpen }) => {
  return (
    <>
      {/* Overlay */}
      <div
        className={`fixed inset-0 bg-black/40 z-50 transition-opacity ${
          open ? "opacity-100 visible" : "opacity-0 invisible"}`}
        onClick={() => setOpen(false)}/>

      {/* Sidebar */}
      <div
        className={`fixed top-0 left-0 h-full w-[300px] bg-white z-50 transform transition-transform duration-300 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Top Icons */}
        <div className="flex items-center justify-between px-4 py-4 border-b">
          <div className="flex gap-4 text-2xl">
            <Link to={"/compare"}>
            <RiLoopLeftFill className="cursor-pointer" /></Link>
            <Link to={'/wishlist'}>
            <AiOutlineHeart className="cursor-pointer" /></Link>
          </div>

          <button
            className="text-xl bg-green-500 rounded-full h-10 w-10"
            onClick={() => setOpen(false)}>
            ✕
          </button>
        </div>

        {/* Search */}
        <div className="px-4 py-4">
          <div className="flex items-center border rounded-md overflow-hidden">
            <input
              type="text"
              placeholder="Search..."
              className="w-full px-3 py-4 text-sm outline-none"/>
            <button className="px-3 py-4 text-lg text-white bg-green-600">
              <FiSearch />
            </button>
          </div>
        </div>

        {/* Menu Items */}
        <ul className="px-5">
          {
            SideMenu.map((prop) =>(
              <Link to={"/shop"}>
              <div key={prop.id} className="flex flex-col mt-6">
                <div className=" flex justify-between gap-y-6">
                  <div className="flex gap-5">
                    <span className="text-3xl">{prop.icon}</span>
                    <span>{prop.name}</span>
                  </div>
                  <span className="text-green-500 font-bold text-xl "><MdOutlineKeyboardArrowRight /></span>
                </div>
              </div></Link>
            ))
          }
        </ul>
      </div>
    </>
  );
};

