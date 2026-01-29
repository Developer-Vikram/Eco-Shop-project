import React from "react";
import Header from "../Components/Header";
import Footer from "../Components/Footer";
import { MdEmail, MdPhoneInTalk } from "react-icons/md";
import { TbMapPinFilled } from "react-icons/tb";

const Contact = () => {
  return (
    <>
      <div>
        <Header />
      </div>
      <div className='bg-[url("https://quomodosoft.com/html/ecoshop/assets/images/homepage-one/page-title-banner.png")] p-16 sm:flex sm:flex-col  sm:text-center gap-5'>
        <a href="/" className="lg:text-start">
          Home/Contact
        </a>
        <h3 className="font-bold text-3xl text-center">Contact Us</h3>
      </div>

      <section>
        <div className="grid lg:grid-cols-2 justify-center gap-10 lg:max-w-[73%] mx-auto mt-10">
          <div>
            <h5 className="font-bold text-xl">Contact Information</h5>
            <p className="text-gray-500 mt-3">
              Fill the form below or write us .We will help you as soon as
              possible.
            </p>
            <div className="grid grid-cols-2 gap-4 mt-5">
              <div className="border border-green-500 flex flex-col justify-center items-center gap-3 rounded-lg py-8">
                <span className="border border-green-500 w-14 h-14 rounded-full inline-flex items-center justify-center text-3xl text-green-500">
                  <MdPhoneInTalk />
                </span>
                <h3 className="font-bold text-2xl">Phone</h3>
                <span>+1347-430-9510</span>
              </div>
              <div className="border border-green-500 flex flex-col justify-center items-center gap-3 rounded-lg">
                <span className="border border-green-500 w-14 h-14 rounded-full inline-flex items-center justify-center text-3xl text-green-500">
                  <MdEmail />
                </span>
                <h3 className="text-2xl font-bold">Email</h3>
                <span>abdur.rohman2003@gmail.com</span>
              </div>
            </div>
            <div className="bg-green-50 mt-10">
              <div className="py-5 px-5">
                <div className="flex gap-6">
                <div className="w-14 h-14 rounded-full border border-green-600 justify-center items-center inline-flex text-3xl text-green-600">
                  <TbMapPinFilled />
                </div>
                <div>
                <h5 className="font-bold text-xl">Address</h5>
                <p className="text-gray-600 mt-2">Red FM Road, D Block, Sector 2, Noida, Uttar Pradesh 201301</p>
                </div>
                </div>

                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3503.5684587644314!2d77.31315277652268!3d28.582718575691885!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8cb2844875948653%3A0x31a70beb6225a223!2sMaxify%20Web%20Solutions%3A%20Web%20%26%20App%20Development%20Company%20in%20Noida!5e0!3m2!1sen!2sin!4v1768891804276!5m2!1sen!2sin"
                  width="600"
                  height="250"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Google Map" className="mt-5"/>
              </div>
            </div>
          </div>
          <div className="shadow-lg p-5">
            <div className="flex flex-col justify-center items-center font-semibold text-3xl">
              <h5>Get In Touch</h5>
              <img
                src="https://quomodosoft.com/html/ecoshop/assets/images/homepage-one/vector-line.png"
                alt=""
              />
            </div>
            <div className="flex flex-col gap-5">
              <span className="flex flex-col ">
                <label htmlFor="" className="text-gray-500 mb-1">Name*</label>
                <input
                  type="text"
                  placeholder="Name"
                  className="border py-3 px-2"
                />
              </span>
              <span className="flex flex-col ">
                <label htmlFor="" className="text-gray-500 mb-1">Email*</label>
                <input
                  type="text"
                  placeholder="user@gmail.com"
                  className="border py-3 px-2"
                />
              </span>
              <span className="flex flex-col ">
                <label htmlFor="" className="text-gray-500 mb-1">Subject*</label>
                <input
                  type="text"
                  placeholder="Subject"
                  className="border py-3 px-2"
                />
              </span>
              <span className="flex flex-col ">
                <label htmlFor="" className="text-gray-500 mb-1">Message</label>
                <textarea
                  name=""
                  id=""
                  placeholder="Leave a message........."
                  className="border p-8"
                ></textarea>
              </span>
              <a
                href="#"
                className="bg-green-600 text-white py-4 text-center rounded-md font-semibold"
              >
                Send message
              </a>
            </div>
          </div>
        </div>
      </section>
      <div>
        <Footer />
      </div>
    </>
  );
};

export default Contact;





