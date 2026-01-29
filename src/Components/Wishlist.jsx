import { FiX } from "react-icons/fi";
import img1 from "../assets/images/egplant.webp"
import img2 from "../assets/images/musghroom.webp"
import img3 from "../assets/images/pattis.webp"
import img4 from "../assets/images/banana.webp"
import Header from "./Header";
import Footer from "./Footer";


const wishlistData = [
    {
        id: 1,
        name: "Fresh Egplant",
        price: 6.99,
        image:img1,
    },
    {
        id: 2,
        name: "Fresh Mashroom",
        price: 5.99,
        image: img2,
    },
    {
        id: 3,
        name: "Fresh Baked Bread",
        price: 3.99,
        image: img3,
    },
    {
        id: 4,
        name: "Fresh Bananas",
        price: 4.99,
        image: img4,
    },
];

export default function Wishlist() {
    return (
    <>
    <div>
        <Header />
    </div>
    <div className='bg-[url("https://quomodosoft.com/html/ecoshop/assets/images/homepage-one/page-title-banner.png")] p-16 sm:flex sm:flex-col  sm:text-center gap-5'>
        <a href="/" className='lg:text-start'>Home/Wishlist</a>
    <h3 className='font-bold text-3xl text-center'>Wishlist</h3>
    </div>
    <div className="max-w-6xl mx-auto px-4 py-14">

      {/* Desktop Table */}
    <div className="hidden md:block border rounded-lg overflow-hidden">
        <table className="w-full">
        <thead className="bg-green-50">
            <tr>
            <th className="p-4 text-left">Product</th>
            <th className="p-4 text-left">Price</th>
            <th className="p-4 text-center">Action</th>
            </tr>
            </thead>

        <tbody>
            {wishlistData.map(item => (
                <tr
                key={item.id}
                className="border-t hover:bg-green-50 transition-colors duration-300 py-8">
                <td className="p-4 flex items-center gap-4 py-8">
                <img src={item.image} alt={item.name} className="w-20 h-20 border rounded"/>
                <span className="font-bold text-gray-800">
                    {item.name}
                    </span>
                </td>

                <td className="p-4 font-bold ">
                    ${item.price.toFixed(2)}
                </td>

                <td className="p-4 text-center">
                <button className="text-gray-500 hover:text-red-500 transition ">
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
        {wishlistData.map(item => (
        <div
            key={item.id}
            className="border rounded-lg p-4 hover:bg-green-50 transition-colors duration-300">
            <div className="flex gap-4 items-start">
                <img src={item.image} className="w-16 h-16 border rounded" alt=""/>

            <div className="flex-1">
                <h4 className="font-semibold text-gray-800">
                    {item.name}
                </h4>
                <p className="mt-1 font-medium">
                    ${item.price.toFixed(2)}
                </p>
                </div>

            <button className="text-gray-500 hover:text-red-500 transition">
                <FiX />
            </button>
            </div>
        </div>
        ))}
        </div>

      {/* Bottom Buttons */}
        <div className="flex flex-wrap justify-end gap-4 mt-10">
        <button className="text-red-500 font-bold">
            Clean Wishlist
        </button>

        <button className="bg-green-600 text-white px-6 py-3 rounded hover:bg-green-700 transition">
            View Cards
        </button>
    </div>
    </div>
    <div>
        <Footer/>
    </div>
    </>
  );
}
