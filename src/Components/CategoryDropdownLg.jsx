import { useState } from "react";
import { MdOutlineKeyboardArrowDown, MdOutlineKeyboardArrowRight } from "react-icons/md";
import { RiMenu2Fill } from "react-icons/ri";
import { Link } from "react-router-dom";

const SideMenu = [
    { id: 1, 
    name: "Vegitables", 
    icon: "🥦" 
    },
    { id: 2,
    name: "Fruits", 
    icon: "🍎" 
    },
    { 
    id: 3, 
    name: "Juice", 
    icon: "🧃" 
    },
    { 
    id: 4, 
    name: "Meat", 
    icon: "🥩" 
    },
    { 
    id: 5, 
    name: "Smoothie", 
    icon: "🥤" 
    },
    { 
    id: 6, 
    name: "Bread", 
    icon: "🍞" 
    },
    { 
    id: 7,
    name: "Sea Food", 
    icon: "🐟" 
    },
    { 
    id: 8,
    name: "Pet Food", 
    icon: "🐾" 
    },
    { 
    id: 9, 
    name: "Milk & Drinks", 
    icon: "🥛" 
    },
    { 
    id: 10, 
    name: "Protein", 
    icon: "💪" 
    },
];

const CategoryDropdownLg = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative hidden lg:block">
      {/* Button */}
      <button
        onClick={() => setOpen(!open)}
        className="flex  justify-between items-center px-5 py-4 gap-3 rounded-xl">
            <span className='text-xl font-bold'><RiMenu2Fill /></span>
        <span className="font-semibold">All Categories</span>
        <MdOutlineKeyboardArrowDown
            className={`text-xl transition-transform duration-300 ${
            open ? "rotate-180" : ""}`}/>
        </button>

      {/* Dropdown */}
    <div
        className={`absolute left-0 mt-2  bg-white rounded-xl shadow-lg overflow-hidden
        transition-all duration-300 origin-top ${
            open
            ? "scale-y-100 opacity-100"
            : "scale-y-0 opacity-0 pointer-events-none"
        }`}>
        <ul className="py-3">
            {SideMenu.map((item) => (
                <Link to={"/shop"}>
            <li key={item.id}
                className="flex items-center justify-between px-4 py-2 hover:bg-gray-100 cursor-pointer">
                    <div className="flex items-center gap-3">
                <span className="text-lg">{item.icon}</span>
                <span className="text-sm font-medium">{item.name}</span>
            </div>
                <MdOutlineKeyboardArrowRight className="text-green-600 text-lg" />
            </li></Link>
            ))}
        </ul>
    </div>
    </div>
  );
};

export default CategoryDropdownLg;
