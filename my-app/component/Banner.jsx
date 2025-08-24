import React from 'react'
import "./banner.css";
import Image from 'next/image';
import banner from "../public/image/Frame 32.png"
const Banner = () => {
  return (
    <div className='banner' >
      <h1>Trusted by top <span className='text-[#99E39E]'>crypto platforms</span></h1>
      <Image src={banner} alt='bannner' />
    </div>
  )
}

export default Banner