import Image from 'next/image';
import React from 'react'
import FRAME from '@/public/image/Frame 105.png'
import FRAME2 from '@/public/image/Frame 51 (3).png'
import FRAME3 from '@/public/image/Frame 51 (4).png'
import FRAME4 from '@/public/image/Frame 51 (5).png'

const Sectionfive = () => {
   return (
    <section className=" text-white px-6 py-20 font-sans">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-10 w-[1200px] h-[644]">
        {/* Left Features */}
        <div className='flex-1'>
          <Image src={FRAME} alt='crypto'  />
        </div>
        <div className="flex-1">
           <h2 className='text-md text-white font-medium'>crypto landing page  <span className="text-sm text-green-400 font-medium">template</span></h2>
          <h1 className="text-4xl font-bold mt-2 leading-snug">
           Create your cryptocurrency <br />
portfolio today
          </h1>
          <ul className="mt-8 space-y-6 text-lg text-gray-300">
            <li className="flex items-center gap-3 w-[210px] text-[16px] ">
                          <Image src={FRAME2} alt='crypto'  /> Designed for crypto trading platforms
                        </li>
            <li className="flex items-center gap-3 w-[210px] text-[16px] ">
                          <Image src={FRAME3} alt='crypto'  /> Designed for crypto trading platforms
                        </li>
            <li className="flex items-center gap-3 w-[210px] text-[16px] ">
                          <Image src={FRAME4} alt='crypto'  /> Designed for crypto trading platforms
                        </li>
          </ul>
        </div>

        {/* Portfolio Card */}
       
      </div>
    </section>
  );
}

export default Sectionfive