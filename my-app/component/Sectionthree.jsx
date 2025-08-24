import Image from 'next/image';
import React from 'react'
import FRAME from '@/public/image/Frame 66.png'
import FRAME1 from '@/public/image/Frame 51.png'
import FRAME2 from '@/public/image/Frame 51 (1).png'
import FRAME3 from '@/public/image/Frame 51 (2).png'
const sectionthree = () => {
    return (
    <section className=" text-white px-6 py-20 font-sans">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-10">
        {/* Left Features */}
        <div className="flex-1">
          <h2 className='text-sm text-white font-medium'>Why choice <span className="text-sm text-green-400 font-medium">crypgo</span></h2>
          <h1 className="text-4xl font-bold mt-2 leading-snug">
            Features of the crypto framer <br /> mobile application
          </h1>
          <ul className="mt-8 space-y-6 text-lg text-gray-300 flex flex-wrap gap-3">
            <li className="flex items-center gap-3 w-[210px] text-[16px] ">
              <Image src={FRAME1} alt='crypto'  /> Designed for crypto trading platforms
            </li>
            <li className="flex items-center gap-3 w-[210px] text-[16px] ">
              <Image src={FRAME2} alt='crypto'  /> Kickstart your crypto 
website today
            </li>
             <li className="flex items-center gap-3 w-[210px] text-[16px] ">
              <Image src={FRAME3} alt='crypto'  /> Launch your blockchain 
platform today

            </li>
          </ul>
        </div>

        {/* Portfolio Card */}
        <div className='flex-1'>
          <Image src={FRAME} alt='crypto'  />
        </div>
      </div>
    </section>
  );
}

export default sectionthree