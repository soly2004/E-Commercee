"use client"
import React, { useState } from 'react'
import { Controller, useForm } from 'react-hook-form';
import {
  Field,
  FieldError,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { zodResolver } from '@hookform/resolvers/zod';
import { LoginPayloadType, loginSchema, defaultValues } from '@/schema/login.schema';
import pfpImage from "../../../assets/images/groceries.png";
import { Clock, ShieldCheck, Truck } from 'lucide-react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { signIn } from 'next-auth/react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const { handleSubmit, control } = useForm<LoginPayloadType>({
    defaultValues,
    resolver: zodResolver(loginSchema)
  });

  async function onSubmit(formValues: LoginPayloadType) {
    setLoading(true);
    setError("");

    const response = await signIn('credentials', {
      ...formValues,
      redirect: false,
      callbackUrl: '/'
    });

    setLoading(false);

    if (response?.ok) {
      router.push('/');        // ✅ redirect to home on success
    } else {
      setError("Invalid email or password. Please try again.");
    }
  }

  return (
    <div>
      <section className='py-12'>
        <div className="container mx-auto">
          <div className="min-h-scree p-4 font-sans container mx-auto">
            <div className="flex justify-around">

              {/* Left side */}
              <div className="flex flex-col items-center justify-between h-full p-8 rounded-xl">
                <div className="w-full flex items-center justify-center rounded-xl">
                  <Image
                    src={pfpImage}
                    alt="Fresh groceries in a cart"
                    className="w-full h-full object-cover rounded-2xl"
                  />
                </div>
                <div className="text-center mt-6">
                  <h2 className="text-2xl font-bold text-gray-900">
                    FreshCart - Your One-Stop Shop for Fresh <br /> Products
                  </h2>
                  <p className="text-gray-500 mt-2 leading-relaxed">
                    Join thousands of happy customers who trust FreshCart for their daily <br /> grocery needs
                  </p>
                </div>
                <div className="flex items-center justify-center gap-6 mt-6 pt-4 w-full">
                  <div className="flex items-center gap-1.5 text-gray-600 text-xs font-medium">
                    <Truck size={14} className="text-green-600" /> Free Delivery
                  </div>
                  <div className="flex items-center gap-1.5 text-gray-600 text-xs font-medium">
                    <ShieldCheck size={14} className="text-green-600" /> Secure Payment
                  </div>
                  <div className="flex items-center gap-1.5 text-gray-600 text-xs font-medium">
                    <Clock size={14} className="text-green-600" /> 24/7 Support
                  </div>
                </div>
              </div>

              {/* Right side - Form */}
              <div className="shadow-lg shadow-gray-200 rounded-2xl w-130 p-6">
                <div className="flex flex-col">
                  <h1 className='text-3xl font-bold text-center mt-15 mb-3'>
                    Fresh <span className='text-green-600'>Cart</span>
                  </h1>
                  <h3 className='text-xl text-gray-800 text-center font-bold mb-2'>Welcome Back!</h3>
                  <p className='text-gray-600 text-center mb-3'>Sign in to continue your fresh shopping experience</p>

                  <Button className='w-full rounded-lg mb-3 bg-white text-gray-600 p-5 shadow-gray-50 border-gray-200 border-2'>
                    Continue with Google
                  </Button>
                  <Button className='w-full rounded-lg mb-3 bg-white text-gray-600 p-5 shadow-gray-50 border-gray-200 border-2'>
                    Continue with Facebook
                  </Button>
                  <p className='text-center text-gray-600 my-2 mb-3'>Or Continue with EMAIL</p>

                  
                  {error && (
                    <div className="bg-red-50 border border-red-200 text-red-600 text-sm px-4 py-3 rounded-xl mb-4 text-center">
                      {error}
                    </div>
                  )}

                  <form onSubmit={handleSubmit(onSubmit)}>
                    {/* Email */}
                    <Controller
                      name="email"
                      control={control}
                      render={({ field, fieldState }) => (
                        <Field data-invalid={fieldState.invalid}>
                          <FieldLabel htmlFor={field.name} className='my-1'>
                            Email Address
                          </FieldLabel>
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

                    {/* Password */}
                    <Controller
                      name="password"
                      control={control}
                      render={({ field, fieldState }) => (
                        <Field data-invalid={fieldState.invalid}>
                          <FieldLabel htmlFor={field.name} className='my-1 mt-4'>
                            Password
                          </FieldLabel>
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
                      <Input type="checkbox" className='w-4 h-4' />
                      <p>keep me signed in</p>
                    </div>

                    
                    <Button
                      type='submit'
                      disabled={loading}
                      className='w-full rounded-lg mb-3 text-white bg-green-600 hover:bg-green-700 disabled:bg-green-300 p-6 shadow-gray-400 shadow-2xl text-xl my-10 flex items-center justify-center gap-2'
                    >
                      {loading ? (
                        <>
                          <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          Signing in...
                        </>
                      ) : (
                        "Sign In"
                      )}
                    </Button>

                    <p className='text-center text-gray-600 mt-4'>
                      New to FreshCart?{" "}
                      <Link href='/register' className='text-green-600 font-semibold hover:underline'>
                        Create an account
                      </Link>
                    </p>

                    <div className="flex items-center justify-center gap-6 mt-4">
                      <div className="flex items-center gap-1.5 text-gray-500 text-xs">
                        🔒 SSL Secured
                      </div>
                      <div className="flex items-center gap-1.5 text-gray-500 text-xs">
                        👥 50K+ Users
                      </div>
                      <div className="flex items-center gap-1.5 text-gray-500 text-xs">
                        ⭐ 4.9 Rating
                      </div>
                    </div>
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