import React from "react";
import rv1 from "../assets/images/md.webp";
import rv2 from "../assets/images/md-2.webp";
import rv3 from "../assets/images/stephen.webp";
import {
  MdOutlineKeyboardArrowLeft,
  MdOutlineKeyboardArrowRight,
  MdStar,
} from "react-icons/md";

const Reviewsabout = () => {
  const ReviewCards = [
    {
      id: 1,
      rating: "(5.0)",
      review:
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the redi 1500s,when an into the find unknown printer took a galley of type and scrambled it to mak a type inot the specimen book. It has survived not only five centuries but also the on leap into find it a electronic typesetting, remaining end to make it.",
      img: rv1,
      name: "Md Abur Rehman",
      post: "CEO OF",
      company: "DesignCraft",
    },
    {
      id: 2,
      rating: "(4.7)",
      review:
        "Almost every imaginable design is possible and customizations are allowed on every level. Some features could make use of better controls. If you know how to operate your mouse, then you are all set to use this pagebuilder.Lorem ipsum dolor sit, amet consectetur adipisicing elit. Illo rerum accusamus asperioreshic repellendus ipsum aliquid ab nihil nisi reprehenderit!. Lorem ipsum dolor sit amet.",
      img: rv2,
      name: "Md Sajjad Hussain",
      post: "CFO OF",
      company: "DesignX",
    },
    {
      id: 3,
      rating: "(4.5)",
      review:
        "As a digital marketing agency our team works day in and day out on websites of all kinds. Some of the most common errors we see are websites not optimized for SEO because of old, boring, or out of date website themes or designs.corporis similique consectetur aspernatur illum incidunt exercitationem iusto hic possimus nihil, ipsum at delectus. Quas ipsam a quidem tempora, aliquid adipiscimenim.",
      img: rv3,
      name: "Stephen Hawking",
      post: "HR OF",
      company: "Design360",
    },
  ];

  return (
    <>
      <div className="pt-20 pb-20 px-5">
        <h3 className="font-bold text-3xl text-center">Costummer's Feedback</h3>

        <div className="grid lg:grid-cols-3 sm:grid-cols-1 gap-10 mt-10">
          {ReviewCards.map((prop) => (
            <div key={prop.id} className="bg-[#ECF6ED] p-5 rounded-lg">
              <div className="flex items-center gap-1 pb-2">
                <span className="flex text-yellow-500 text-xl">
                  <MdStar />
                  <MdStar />
                  <MdStar />
                  <MdStar />
                  <MdStar />
                </span>
                <span>{prop.rating}</span>
              </div>
              <p className="text-gray-600">{prop.review}</p>
              <div className="flex gap-4 mt-5 ">
                <div className="w-14 h-14 rounded-full">
                  <img src={prop.img} alt="" />
                </div>
                <div>
                  <h3 className="font-bold text-2xl">{prop.name}</h3>
                  <span>
                    <span>{prop.post}</span>
                    <span className="text-green-600 ml-1">{prop.company}</span>
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="flex gap-4 text-green-400 justify-center pt-5 ">
          <div className="w-10 h-10 rounded-full border-2 border-green-700 hover:bg-green-500 hover:text-white inline-flex items-center justify-center text-3xl">
            <MdOutlineKeyboardArrowLeft />
          </div>
          <div className="w-10 h-10 rounded-full border-2 border-green-700 hover:bg-green-500 hover:text-white inline-flex items-center justify-center text-3xl">
            <a href="#">
              <MdOutlineKeyboardArrowRight />
            </a>
          </div>
        </div>
      </div>
    </>
  );
};

export default Reviewsabout;
