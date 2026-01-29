import React from 'react'
import video from "../assets/images/advertrisement-vedio.mp4"
import { FaPlayCircle } from 'react-icons/fa'
import { IoPlay } from 'react-icons/io5'

const VideoSection = () => {
  return (
    <>
        <section>
            <div className='w-full relative'>
                <div className="w-full h-[500px] relative overflow-hidden bg-green-400 opacity-100 z-10">
                    <video src={video} autoPlay loop muted className="w-full h-full object-cover object-center -z-10 opacity-60"/>
                </div>

                <div className='absolute bottom-1/2 right-1/2 w-28 h-28 rounded-full bg-white inline-flex items-center justify-center z-20'>
                    <a href='https://quomodosoft.com/html/ecoshop/assets/images/homepage-one/about/advertrisement-vedio.mp4' className='text-6xl text-green-500'>
                        <IoPlay />
                    </a>
                </div>
            </div>
        </section>
    </>
  )
}

export default VideoSection