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
import pfpImage from "../../../assets/images/loginpage pfp.png";
import { Clock, Icon, icons, ShieldCheck, Star, Truck } from 'lucide-react';
import Image from 'next/image';



export default function RegisterPage() {

const{handleSubmit,control} =useForm <LoginPayloadType>({
  defaultValues,
  resolver:zodResolver( loginSchema )
})

async function onSubmit(formValues:any){
  console.log(formValues)
}
  return (
    <div>
      <section className='py-12'>
        <div className="container mx-auto">









 


    <div className="min-h-screen bg-green-50 p-4 font-sans">
     <div className="flex ">
     

      


   {/* Card */}
      <div className="bg-white border border-green-100 rounded-b-2xl overflow-hidden flex flex-col md:flex-row">
        
        {/* LEFT: Marketing Panel */}
        <div className="flex-[1.1] p-8 ">
          <h1 className="font-serif text-3xl font-black text-gray-900 leading-tight mb-3">
            Welcome to <span className="text-green-600">FreshCart</span>
          </h1>
          <p className="text-gray-500 text-lg leading-relaxed mb-8">
            Join thousands of happy customers who enjoy <br></br> fresh groceries delivered right to their doorstep.
          </p>

          {/* Features */}
          <div className="flex flex-col gap-5 mb-8">
            
          </div>


          <div className="flex flex-col gap-5">

      <div className="flex items-start gap-4">
        <div className="w-11 h-11 rounded-full bg-green-100 flex items-center justify-center shrink-0">
          <Star size={20} className="text-green-600" strokeWidth={2} />
        </div>
        <div>
          <p className="font-bold text-gray-900 text-lg">Premium Quality</p>
          <p className="text-gray-500 text  leading-relaxed">
            Premium quality products sourced from trusted suppliers.
          </p>
        </div>
      </div>

      <div className="flex items-start gap-4">
        <div className="w-11 h-11 rounded-full bg-green-100 flex items-center justify-center shrink-0">
          <Truck size={20} className="text-green-600" strokeWidth={2} />
        </div>
        <div>
          <p className="font-bold text-gray-900 text-lg">Fast Delivery</p>
          <p className="text-gray-500 text  leading-relaxed">
            Same-day delivery available in most areas
          </p>
        </div>
        
      </div>

      <div className="flex items-start gap-4">
        <div className="w-11 h-11 rounded-full bg-green-100 flex items-center justify-center shrink-0">
          <ShieldCheck size={20} className="text-green-600" strokeWidth={2} />
        </div>
        <div>
          <p className="font-bold text-gray-900 text-lg ">Secure Shopping</p>
          <p className="text-gray-500 text  leading-relaxed">
            Your data and payments are completely secure
          </p>
        </div>
      </div>

          {/* Testimonial */}
          <div className="border-t border-gray-100 pt-5">
            <div className="flex items-center gap-3 mb-3">
              <Image
                src={pfpImage}
                alt="Sarah Johnson"
                className="w-12 h-12 rounded-full object-cover border-2 border-green-500" />
              <div>
                <div className="font-bold text-sm text-gray-900">Sarah Johnson</div>
                <div className="flex gap-0.5 mt-0.5">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-yellow-400 text-base">★</span>
                  ))}
                </div>
              </div>
            </div>
            <p className="text-gray-600 text italic leading-relaxed">
              "FreshCart has transformed my shopping experience. The <br></br> quality of the products is outstanding, and the delivery is <br></br> always on time. Highly recommend!"
            </p>
          </div>
        </div>
</div>
        
       
      </div>
  

  










          <form onSubmit={handleSubmit(onSubmit)} >

{/* email */}
<Controller
  name="email"
  control={control}
  render={({ field, fieldState }) => (
    <Field data-invalid={fieldState.invalid}>
      <FieldLabel htmlFor={field.name}>Email</FieldLabel>
      <Input
        {...field}
        id={field.name}
        aria-invalid={fieldState.invalid}
        placeholder="Enter your email"
        autoComplete="off"
      />
      <FieldDescription>
        Provide a concise title for your bug report.
      </FieldDescription>
      {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
    </Field>
  )}
/>





          </form>
        </div>
        </div>
        </div>
      </section>
    </div>
  )
}




















