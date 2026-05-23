
"use client";
import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination} from 'swiper/modules';
import Slide1 from '@/assets/images/veggies-mainSlider.png'
import Slide2 from '@/assets/images/shopping-main.jpg'
import Slide3 from '@/assets/images/appliances-mainSlider.jpg'
import Image from 'next/image';
import { Button } from "@/components/ui/button"
import { Headset, RotateCcw, Shield, Truck } from 'lucide-react';


const basicSwiperOptions={
    pagination:{
        clickable:true,
    },
    modules:[Pagination,Autoplay],
    spaceBetween:10,
     slidesPerView:1,
      autoplay:{
          delay: 2500,
          disableOnInteraction: false,
        }
    
}

export default function MainSlider() {
  return (
    <div>
      <section>
        <div className="relative">

  <Swiper {...basicSwiperOptions} className="relative  h-120 w-full" >
      {
        [Slide1 ,Slide2 ,Slide3].map((slide,idx)=> <SwiperSlide key={slide.src}>
          <Image src={slide} alt={`Slide ${idx+1}`} className='w-full h-120 object-cover' />
        </SwiperSlide>
        )}
    </Swiper>

            <div className="absolute inset-0 z-10 bg-green-500/40 pointer-events-none" />
            


<div className="absolute inset-0 z-20 flex flex-col left-20 justify-center  pointer-events-auto">
  <h1 className="text-4xl font-bold text-white">
    fresh products delivered  <br></br>to your door
  </h1>
  <p className="text-white/90  text-xl mt-5 font-medium">Get 20% off your first order</p>


<div className="flex gap-4 pointer-events-auto mt-10"> 
  
  <Button 
    size="lg"
    className="bg-white hover:bg-emerald-600 hover:text-white py-6 text-emerald-700 font-bold rounded-xl px-6"
  >
    Shop Now
  </Button>
  
  
  <Button 
    variant="outline" 
    size='lg'
    className="border-white text-white font-bold hover:bg-white/20 hover:text-emerald-800 bg-transparent rounded-xl px-6 py-6 backdrop-blur-sm"
  >
    View Details
  </Button>
</div>

</div>


           
        </div>
      </section>

<section>
<div className='flex justify-around mt-8'>
  <div className=" flex justify-between gap-5">
    <div className="flex gap-4 justify-center items-center rounded-2xl shadow shadow-gray-200 border border-gray-100 shadow-xl  p-3 px-10">
      <div className="rounded-full text-blue-600 p-3  font-bold  bg-blue-50">
        <Truck className='   text-2xl font-bold '/>
      </div>
      
      <div className="flex flex-col">
        <span className='font-bold '>
          Free Shipping
        </span>
        <p className='text-gray-500'>
          on orders over 500 EGP
        </p>
      </div>
    </div>
    <div className="flex gap-4 justify-center items-center rounded-2xl shadow shadow-gray-200 border-gray-100 shadow-xl border p-3 px-10">
      <div className="rounded-full text-green-600 p-3 font-bold  bg-green-50">
        <Shield className='   text-2xl font-bold '/>
      </div>
      
      <div className="flex flex-col">
        <span className='font-bold '>
        Secure Payment
        </span>
        <p className='text-gray-500'>
          100% secure transactions
        </p>
      </div>
    </div>
     <div className="flex gap-4 justify-center items-center rounded-2xl shadow shadow-gray-200 border-gray-100 shadow-xl border p-3 px-10">
      <div className="rounded-full text-orange-600 p-3 font-bold  bg-orange-50">
        <RotateCcw className='   text-2xl font-bold '/>
      </div>
      
      <div className="flex flex-col">
        <span className='font-bold '>
          Easy Returns
        </span>
        <p className='text-gray-500'>
        14-day return policy
        </p>
      </div>
    </div>
     
     <div className="flex gap-4 justify-center items-center rounded-2xl shadow shadow-gray-200 border-gray-100 shadow-xl border p-3 px-10">
      <div className="rounded-full text-purple-600 p-3 font-bold  bg-purple-50">
        <Headset className='   text-2xl font-bold '/>
      </div>
      
      <div className="flex flex-col">
        <span className='font-bold '>
          24/7 Support
        </span>
        <p className='text-gray-500'>
         Dedicated support team
        </p>
      </div>
    </div>
  </div>
</div>

</section>

    </div>
  )
}
