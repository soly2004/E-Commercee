"use client"
import React, { useState } from 'react'
import { Controller, useForm } from 'react-hook-form';
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { zodResolver } from '@hookform/resolvers/zod';
import { LoginPayloadType, loginSchema,defaultValues } from '@/schema/login.schema';
import pfpImage from "../../../assets/images/groceries.png";
import { Clock, Icon, icons, ShieldCheck, Star, Truck } from 'lucide-react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Checkbox } from 'radix-ui';
import { loginHandle } from '@/actions/login.action';
import { signIn } from 'next-auth/react';



export default function LoginPage() {

const{handleSubmit,control} =useForm <LoginPayloadType>({
  defaultValues,
  resolver:zodResolver( loginSchema )
})

async function onSubmit(formValues:LoginPayloadType){
  console.log(formValues)



   const response= await signIn('credentials',{...formValues,redirect:false,callbackUrl:'/'  });
   console.log(response)

   if(response?.ok){
    
   }
// const data= await loginHandle(formValues)
// console.log(data)
// if(!data)return
// if(data.message === 'success'){
//   alert('welcome back')
// }else{
//   alert(data.message)
// }
}
  return (
    <div>
      <section className='py-12'>
        <div className="container mx-auto">









 


    <div className="min-h-scree p-4 font-sans container mx-auto">
     <div className="flex justify-around">
     



  <div className="flex flex-col items-center justify-between h-full p-8  rounded-xl">
      
      {/* Grocery Cart Image */}
      <div className="w-full flex items-center justify-center  rounded-xl ">
        <Image
          src={pfpImage} 
          alt="Fresh groceries in a cart"
          className="w-full  h-full object-cover rounded-2xl"/>
      </div>

      {/* Text Content */}
      <div className="text-center mt-6">
        <h2 className="text-2xl font-bold text-gray-900">
          FreshCart - Your One-Stop Shop for Fresh <br></br> Products
        </h2>
        <p className="text-gray-500 text mt-2 leading-relaxed">
          Join thousands of happy customers who trust FreshCart for their daily  <br></br>grocery needs
        </p>
      </div>

      {/* Bottom Badges */}
      <div className="flex items-center justify-center gap-6 mt-6 pt-4 w-full">
        <div className="flex items-center gap-1.5 text-gray-600 text-xs font-medium">
          <Truck size={14} className="text-green-600" />
          Free Delivery
        </div>
        <div className="flex items-center gap-1.5 text-gray-600 text-xs font-medium">
          <ShieldCheck size={14} className="text-green-600" />
          Secure Payment
        </div>
        <div className="flex items-center gap-1.5 text-gray-600 text-xs font-medium">
          <Clock size={14} className="text-green-600" />
          24/7 Support
        </div>
      </div>

    </div>


     
    
  







 <div className=" shadow-lg shadow-gray-200 rounded-2xl w-130 p-6">
<div className=" flex flex-col">
  <h1 className='text-3xl font-bold text-center mt-15 mb-3'>Fresh <span className='text-green-600'>Cart</span></h1>
   <h3 className='text-xl text-gray-800 text-center font-bold mb-2'>Welcome Back!</h3>
   <p className='text-gray-600 text-center mb-3'>Sign in to continue your fresh shopping experience</p>
   <Button className='w-full rounded-lg  mb-3 bg-white text-gray-600 p-5 shadow-gray-50 border-gray-200 border-2'>  Continue with Google</Button>
   <Button className='w-full rounded-lg mb-3 bg-white text-gray-600 p-5 shadow-gray-50 border-gray-200 border-2 '>  Continue with Facebook</Button>
         <p className='text-center text-gray-600 my-2 mb-3'>Or Continue with EMAIL</p>
        
          <form onSubmit={handleSubmit(onSubmit)} >

{/* email */}

<Controller
  name="email"
  control={control}
  render={({ field, fieldState }) => (
    <Field data-invalid={fieldState.invalid}>
      <FieldLabel htmlFor={field.name} className='my-1' >Email Address</FieldLabel>
      <Input
        {...field}
        id={field.name}
        aria-invalid={fieldState.invalid}
        placeholder="Enter your email"
        autoComplete="off"
        className='p-5 shadow-lg shadow-gray-50 border-gray-200 border-2'
      />
    
      {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
    </Field>
  )}
/>
{/* {password} */}
<Controller
  name="password"
  control={control}
  render={({ field, fieldState }) => (
    <Field data-invalid={fieldState.invalid}>
      <FieldLabel htmlFor={field.name} className='my-1 mt-4'>Password</FieldLabel>
      <Input
        {...field}
        id={field.name}
        aria-invalid={fieldState.invalid}
        placeholder="Enter your password"
        autoComplete="off"
        type='password'
        className='p-5 shadow-lg shadow-gray-50 border-gray-200 border-2'
      />
    
      {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
    </Field>
  )}
/>
<div className="flex items-center gap-2 mt-6">
<Input type="checkbox" className='w-4 h-4'></Input>
<p>keep me signed in</p>
</div>
 <Button type='submit' className='w-full rounded-lg mb-3 text-white bg-green-600 p-6 shadow-gray-400 shadow-2xl text-xl  my-10'>Sign In</Button>






          </form>
          </div>
          </div>
        </div>
        </div>
        </div>
      </section>
    </div>
  )
}




















