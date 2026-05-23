import { Button } from '@/components/ui/button'
import { ArrowRight, Flame, Sparkle } from 'lucide-react'
import React from 'react'

export default function SaleCards() {
  return (
    <div>
       <div className="flex justify-around container mx-auto ">
         <div className="card flex flex-col bg-gradient-to-r from-emerald-700 to-green-600 gap-4  py-10 rounded-2xl pr-30 pl-8 w-150">
          <div className="badge flex bg-white/25 rounded-4xl p-2  flex-initial w-40">
            <Flame className='text-orange-800 mx-1 fill-orange-400'/><span className='text-white'>Deal of the Day</span> </div>
            <h3 className='text-white font-bold text-4xl'>FResh Organic Fruits</h3>
            <p className='text-white/75 text-xl'>Get up to 40% off on selected organic fruits</p>
            <div className="flex items-center gap-2">
                <span className='text-white font-bold text-2xl'>40% OFF</span>
                <h3 className='text-white/75 text-md'>use code: <span className="text-white font-bold">ORGANIC40</span> </h3>
               
            </div>
             <Button className='bg-white text-green-600 p-6 font-bold text-lg w-40 rounded-full flex flex-end'>
                 Shop Now    <ArrowRight/>
                </Button>
          
         </div>
         <div className="card flex flex-col bg-gradient-to-r from-orange-700 to-orange-500 gap-4  py-10 rounded-2xl pr-30 pl-8 w-150">
          <div className="badge flex bg-white/25 rounded-4xl p-2  flex-initial w-40">
            <Sparkle className='text-yellow-400 mx-2 fill-yellow-400'/><span className='text-white'>New Arrivals</span> </div>
            <h3 className='text-white font-bold text-4xl'>Exotic Vegetables</h3>
            <p className='text-white/75 text-xl'>Discover our latest collection of premium vegetables</p>
            <div className="flex items-center gap-2">
                <span className='text-white font-bold text-2xl'>25% OFF</span>
                <h3 className='text-white/75 text-md'>use code: <span className="text-white font-bold">FRESH25</span> </h3>
               
            </div>
             <Button className='bg-white text-orange-600 p-6 font-bold text-lg w-45 rounded-full flex flex-end'>
                Explore Now   <ArrowRight/>
                </Button>
          
         </div>

       </div>


    </div>
  )
}
