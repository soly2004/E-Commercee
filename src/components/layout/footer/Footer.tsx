import { LocateIcon, Mail, Phone, ShoppingCart } from 'lucide-react'
import React from 'react'

export default function Footer() {
  return (
    <div>
      <div className=" bg-gray-900  py-10">
        <div className="container mx-auto flex justify-around mb-5">
       <div className="flex flex-col w-80">
        <div className="flex bg-white px-4 rounded-lg w-50 justify-center items-center my-4 gap-2">
          <ShoppingCart className='text-green-600 w-10 h-10 '/> 
         <h1 className=' w-50 font-bold text-3xl  text-black  '>
            FreshCart</h1>
           </div>
         <p className='text-gray-400 mb-1'>FreshCart is your one-stop destination for quality products. From fashion to electronics, we bring you the best brands at competitive prices with a seamless shopping experience.</p>
         <div className="flex items-center gap-2">
          <Phone className='text-green-700 w-4 h-4'/>
           <p className='text-gray-400 mb-1'>  +1 (800) 123-4567</p>
         </div>
         <div className="flex items-center gap-2">
          <Mail className='text-green-700 w-4 h-4 '/>
          
            <p className='text-gray-400 mb-1'>support@freshcart.com</p>
          </div>
         
         
           <div className="flex items-center gap-2">
           <LocateIcon className='text-green-700 w-4 h-4'/> 
            <p className='text-gray-400 mb-1'>123 Commerce Street, New York, NY 10001</p>
                 </div>
       </div>
       <div className="flex flex-col">
         <h1 className='text-white font-bold text-xl mb-4'>Shop</h1>
         <p className='text-gray-400 mb-1'>All Products</p>
          <p className='text-gray-400 mb-1'>Categories</p>
           <p className='text-gray-400 mb-1'>Brands</p>
            <p className='text-gray-400 mb-1'>Electronics</p>
             <p className='text-gray-400 mb-1'>Men's Fashion</p>
              <p className='text-gray-400 mb-1'>Women's Fashion</p>
       </div>
        <div className="flex flex-col">
          <h1 className='text-white font-bold text-xl mb-4'>Account</h1>
         <p className='text-gray-400 mb-1'>My Account</p>
          <p className='text-gray-400 mb-1'>Order History</p>
           <p className='text-gray-400 mb-1'>Wishlist</p>
            <p className='text-gray-400 mb-1'>Shopping Cart</p>
             <p className='text-gray-400 mb-1'>Sign In</p>
              <p className='text-gray-400 mb-1'>Create Account</p>
       </div>
       

<div className="flex flex-col">
        <h1 className='text-white font-bold text-xl mb-4'>Support</h1>
         <p className='text-gray-400 mb-1'>Contact Us</p>
          <p className='text-gray-400 mb-1'>Help Center</p>
           <p className='text-gray-400 mb-1'>Shipping Info</p>
            <p className='text-gray-400 mb-1'>Returns & Refunds</p>
             <p className='text-gray-400 mb-1'>Track Order</p>
       </div>

<div className="flex flex-col">
         <h1 className='text-white font-bold text-xl mb-4'>Legal</h1>
         <p className='text-gray-400 mb-1'>Privacy Policy</p>
          <p className='text-gray-400 mb-1'>Terms of Service</p>
           <p className='text-gray-400 mb-1'>Cookie Policy</p>
            

       </div>

</div>
<hr></hr>
 <p className='text-gray-500 text-lg mt-5 ml-3'>© 2026 FreshCart. All rights reserved.</p>
</div>

      </div>
    
  )
}
