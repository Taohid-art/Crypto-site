import React from 'react'
import Nav from '@/component/nav'
import "./home.css";
import Image from 'next/image';
import arrow from '../public/image/arrow.png'
import card from '../public/image/Cart Gradient 2.png'
import percent from '../public/image/Group 82.png'
import Banner from '@/component/Banner';
import Sectionthree from '@/component/Sectionthree';
import Sectionfive from '@/component/Sectionfive';
const Home = () => {
  return (
    <div className='w-full max-w-[1300px] bg-[#000510] text-white flex justify-center px-32'>

     <div>
       <Nav />
      <section className='w-[1200px] h-[645px] flex  items-center pt-[72px] '> 
        <div className='left flex flex-col gap-[40px]'>  
         <p className='leftP'>Future of crypto trading</p>
         <h1 className='h1'>Fast and Secure 
Cryptocurrency 
Exchange</h1>
<p >Trade cryptocurrencies with ease, security, and advanced 
features on our cutting-edge platform.</p>
<button>Explore More   </button>
        </div>
        <div className='right'> 
          <div className='hero-img'>
             <Image   src={arrow} alt='hero image' />
               <Image  className='card'  src={card} alt='hero image' />
                 <Image  className='percent'  src={percent} alt='hero image' />
          </div>
         
        </div>
      </section>
       <Banner />
       <Sectionthree />
       <Sectionfive />
      
     </div>
    </div>
  )
}

export default Home