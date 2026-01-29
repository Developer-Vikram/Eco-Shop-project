import { useState } from "react";
import { FiX } from "react-icons/fi";
import img1 from "../assets/images/tomato.webp"
import img2 from "../assets/images/egg.webp"
import img3 from "../assets/images/watermelon.webp"
import img4 from "../assets/images/steak.webp"
import Footer from "./Footer";
import Header from "./Header";


const initialCart = [
    {
    id: 1,
    name: "Fresh Red Tomatoes",
    price: 6.99,
    image:img1,
    qty: 1,
    },
    {
    id: 2,
    name: "Farm Fresh Eggs",
    price: 5.99,
    image: img2,
    qty: 1,
    },
    {
    id: 3,
    name: "Fresh Watermelon",
    price: 8.99,
    image: img3,
    qty: 1,
    },
    {
    id: 4,
    name: "Hot Spicy Steak",
    price: 12.99,
    image: img4,
    qty: 1,
    },
];

export default function Cart() {
    const [cart, setCart] = useState(initialCart);

    const updateQty = (id, type) => {
    setCart(cart.map(item =>
        item.id === id
        ? { ...item, qty: type === "inc" ? item.qty + 1 : Math.max(1, item.qty - 1) }
        : item
    ));
    };

    const removeItem = id => {
    setCart(cart.filter(item => item.id !== id));
  };

  return (
    <>
    <div>
        <Header/>
    </div>
    <div>
        <div className='bg-[url("https://quomodosoft.com/html/ecoshop/assets/images/homepage-one/page-title-banner.png")] p-16 sm:flex sm:flex-col  sm:text-center gap-5'>
    <a href="/" className='lg:text-start'>Home/Cart</a>
    <h3 className='font-bold text-3xl text-center'>Cart</h3>
    </div>
    </div>
    <div className=" lg:max-w-[73%] mx-auto px-4 py-12">
        

      {/* Desktop Table */}
    <div className="hidden md:block border rounded-lg overflow-hidden">
        <table className="w-full">
        <thead className="bg-green-50 text-left">
            <tr>
                <th className="p-4">Product</th>
                <th className="p-4">Price</th>
                <th className="p-4">Quantity</th>
                <th className="p-4">Total</th>
                <th className="p-4 text-center">Action</th>
            </tr>
        </thead>
        <tbody>
            {cart.map(item => (
            <tr key={item.id} className="border-t py-8 hover:bg-green-50 transition-colors duration-500 ease-in-out">
                <td className="p-4 flex items-center gap-4">
                <img src={item.image} alt="" className="w-20 h-20 border rounded bg-white" />
                <span className="font-semibold">{item.name}</span>
                </td>
                <td className="p-4 font-semibold">${item.price.toFixed(2)}</td>
                <td className="p-4">
                <div className="flex items-center border rounded w-fit py-4 px-3">
                    <button onClick={() => updateQty(item.id, "dec")} className="px-3">-</button>
                    <span className="px-4">{item.qty}</span>
                    <button onClick={() => updateQty(item.id, "inc")} className="px-3">+</button>
                </div>
                </td>
                <td className="p-4 font-semibold">
                  ${(item.price * item.qty).toFixed(2)}
                </td>
                <td className="p-4 text-center">
                <button onClick={() => removeItem(item.id)}>
                    <FiX />
                </button>
                </td>
            </tr>
            ))}
        </tbody>
        </table>
    </div>

      {/* Mobile Cards */}
    <div className="md:hidden space-y-4">
        {cart.map(item => (
        <div key={item.id} className="border rounded-lg p-4">
            <div className="flex gap-4">
            <img src={item.image} className="w-20 h-20 border rounded" />
            <div className="flex-1">
                <h4 className="font-semibold">{item.name}</h4>
                <p className="text-sm text-gray-500">${item.price}</p>
            </div>
            <button onClick={() => removeItem(item.id)}>
                <FiX />
                </button>
            </div>

            <div className="flex justify-between items-center mt-4">
            <div className="flex items-center border rounded">
                <button onClick={() => updateQty(item.id, "dec")} className="px-3">-</button>
                <span className="px-4">{item.qty}</span>
                <button onClick={() => updateQty(item.id, "inc")} className="px-3">+</button>
                </div>
            <span className="font-semibold">
                ${(item.price * item.qty).toFixed(2)}
            </span>
            </div>
            </div>
        ))}
    </div>

      {/* Buttons */}
    <div className="flex flex-wrap gap-4 mt-10">
        <button className="text-red-500">Clear Cart</button>
        <button className="px-6 py-3 bg-gray-200 rounded">Update Cart</button>
        <button className="px-6 py-3 bg-green-600 text-white rounded">
            Proceed to Checkout
        </button>
    </div>
    </div>
    <div>
        <Footer/>
    </div>
    </>
);
}
