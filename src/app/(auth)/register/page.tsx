"use client";

import React, { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Star, Truck, ShieldCheck, Clock, UserPlus } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import pfpImage from "@/assets/images/loginpage pfp.png";
import { useRouter } from "next/navigation";

const registerSchema = z
  .object({
    name: z.string().min(3, "Name must be at least 3 characters"),
    email: z.string().email("Enter a valid email address"),
    password: z.string().min(6, "Password must be at least 6 characters"),
    rePassword: z.string(),
    phone: z
      .string()
      .regex(/^01[0-2,5]{1}[0-9]{8}$/, "Enter a valid Egyptian phone number"),
  })
  .refine((data) => data.password === data.rePassword, {
    message: "Passwords don't match",
    path: ["rePassword"],
  });

type RegisterFormType = z.infer<typeof registerSchema>;

const defaultValues: RegisterFormType = {
  name: "",
  email: "",
  password: "",
  rePassword: "",
  phone: "",
};

export default function RegisterPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState("");

  const { handleSubmit, control } = useForm<RegisterFormType>({
    defaultValues,
    resolver: zodResolver(registerSchema),
  });

  async function onSubmit(formValues: RegisterFormType) {
    setLoading(true);
    setApiError("");
    try {
      const res = await fetch(
        "https://ecommerce.routemisr.com/api/v1/auth/signup",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formValues),
        }
      );
      const data = await res.json();
      if (data.message === "success") {
        router.push("/login");
      } else {
        setApiError(data.message || "Registration failed. Please try again.");
      }
    } catch {
      setApiError("Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <section className="py-12">
        <div className="container mx-auto">
          <div className="min-h-screen p-4 font-sans container mx-auto">
            <div className="flex justify-around">

              {/* ── Left Side ── */}
              <div className="hidden lg:flex flex-col justify-center h-full p-8 rounded-xl max-w-lg">
                <h2 className="text-4xl font-bold text-gray-900 mb-3">
                  Welcome to{" "}
                  <span className="text-green-600">FreshCart</span>
                </h2>
                <p className="text-gray-500 mb-8 leading-relaxed">
                  Join thousands of happy customers who enjoy fresh groceries
                  delivered right to their doorstep.
                </p>

                {/* Feature list */}
                <div className="space-y-5 mb-8">
                  {[
                    {
                      icon: Star,
                      title: "Premium Quality",
                      desc: "Premium quality products sourced from trusted suppliers.",
                    },
                    {
                      icon: Truck,
                      title: "Fast Delivery",
                      desc: "Same-day delivery available in most areas",
                    },
                    {
                      icon: ShieldCheck,
                      title: "Secure Shopping",
                      desc: "Your data and payments are completely secure",
                    },
                  ].map(({ icon: Icon, title, desc }) => (
                    <div key={title} className="flex items-start gap-4">
                      <div className="bg-green-100 p-2.5 rounded-full flex-shrink-0">
                        <Icon className="w-5 h-5 text-green-600" />
                      </div>
                      <div>
                        <p className="font-bold text-gray-800">{title}</p>
                        <p className="text-gray-500 text-sm">{desc}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Testimonial */}
                <div className="border border-gray-100 rounded-2xl p-5 bg-gray-50">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-green-500">
                      <Image
                        src={pfpImage}
                        alt="Sarah Johnson"
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <p className="font-bold text-gray-800 text-sm">
                        Sarah Johnson
                      </p>
                      <div className="flex gap-0.5">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400"
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                  <p className="text-gray-500 text-sm italic leading-relaxed">
                    "FreshCart has transformed my shopping experience. The
                    quality of the products is outstanding, and the delivery is
                    always on time. Highly recommend!"
                  </p>
                </div>
              </div>

              {/* ── Right Side — Form ── */}
              <div className="shadow-lg shadow-gray-200 rounded-2xl w-130 p-8">
                <div className="flex flex-col">
                  <h1 className="text-3xl font-bold text-center mt-6 mb-2">
                    Create Your Account
                  </h1>
                  <p className="text-gray-500 text-center mb-6">
                    Start your fresh journey with us today
                  </p>

                  {/* Social buttons */}
                  <div className="grid grid-cols-2 gap-3 mb-4">
                    <Button className="w-full rounded-lg bg-white text-gray-600 p-5 border-gray-200 border-2 hover:bg-gray-50">
                      🇬 Google
                    </Button>
                    <Button className="w-full rounded-lg bg-white text-gray-600 p-5 border-gray-200 border-2 hover:bg-gray-50">
                      𝕗 Facebook
                    </Button>
                  </div>

                  <div className="flex items-center gap-3 mb-4">
                    <hr className="flex-1 border-gray-200" />
                    <span className="text-gray-400 text-sm">or</span>
                    <hr className="flex-1 border-gray-200" />
                  </div>

                  {/* API Error */}
                  {apiError && (
                    <div className="bg-red-50 border border-red-200 text-red-600 text-sm px-4 py-3 rounded-xl mb-4">
                      {apiError}
                    </div>
                  )}

                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">

                    {/* Name */}
                    <Controller
                      name="name"
                      control={control}
                      render={({ field, fieldState }) => (
                        <Field data-invalid={fieldState.invalid}>
                          <FieldLabel htmlFor={field.name} className="my-1">
                            Name*
                          </FieldLabel>
                          <Input
                            {...field}
                            id={field.name}
                            aria-invalid={fieldState.invalid}
                            placeholder="Ali"
                            className="p-5 shadow-sm border-gray-200 border-2"
                          />
                          {fieldState.invalid && (
                            <FieldError errors={[fieldState.error]} />
                          )}
                        </Field>
                      )}
                    />

                    {/* Email */}
                    <Controller
                      name="email"
                      control={control}
                      render={({ field, fieldState }) => (
                        <Field data-invalid={fieldState.invalid}>
                          <FieldLabel htmlFor={field.name} className="my-1">
                            Email*
                          </FieldLabel>
                          <Input
                            {...field}
                            id={field.name}
                            aria-invalid={fieldState.invalid}
                            placeholder="ali@example.com"
                            autoComplete="off"
                            className="p-5 shadow-sm border-gray-200 border-2"
                          />
                          {fieldState.invalid && (
                            <FieldError errors={[fieldState.error]} />
                          )}
                        </Field>
                      )}
                    />

                    {/* Password */}
                    <Controller
                      name="password"
                      control={control}
                      render={({ field, fieldState }) => (
                        <Field data-invalid={fieldState.invalid}>
                          <FieldLabel htmlFor={field.name} className="my-1">
                            Password*
                          </FieldLabel>
                          <Input
                            {...field}
                            id={field.name}
                            type="password"
                            aria-invalid={fieldState.invalid}
                            placeholder="create a strong password"
                            className="p-5 shadow-sm border-gray-200 border-2"
                          />
                          {fieldState.invalid && (
                            <FieldError errors={[fieldState.error]} />
                          )}
                        </Field>
                      )}
                    />

                    {/* Confirm Password */}
                    <Controller
                      name="rePassword"
                      control={control}
                      render={({ field, fieldState }) => (
                        <Field data-invalid={fieldState.invalid}>
                          <FieldLabel htmlFor={field.name} className="my-1">
                            Confirm Password*
                          </FieldLabel>
                          <Input
                            {...field}
                            id={field.name}
                            type="password"
                            aria-invalid={fieldState.invalid}
                            placeholder="confirm your password"
                            className="p-5 shadow-sm border-gray-200 border-2"
                          />
                          {fieldState.invalid && (
                            <FieldError errors={[fieldState.error]} />
                          )}
                        </Field>
                      )}
                    />

                    {/* Phone */}
                    <Controller
                      name="phone"
                      control={control}
                      render={({ field, fieldState }) => (
                        <Field data-invalid={fieldState.invalid}>
                          <FieldLabel htmlFor={field.name} className="my-1">
                            Phone Number*
                          </FieldLabel>
                          <Input
                            {...field}
                            id={field.name}
                            type="tel"
                            aria-invalid={fieldState.invalid}
                            placeholder="01012345678"
                            className="p-5 shadow-sm border-gray-200 border-2"
                          />
                          {fieldState.invalid && (
                            <FieldError errors={[fieldState.error]} />
                          )}
                        </Field>
                      )}
                    />

                    {/* Terms checkbox */}
                    <div className="flex items-center gap-2 mt-2">
                      <Input type="checkbox" className="w-4 h-4" required />
                      <p className="text-sm text-gray-600">
                        I agree to the{" "}
                        <span className="text-green-600 font-medium cursor-pointer hover:underline">
                          Terms of Service
                        </span>{" "}
                        and{" "}
                        <span className="text-green-600 font-medium cursor-pointer hover:underline">
                          Privacy Policy
                        </span>{" "}
                        *
                      </p>
                    </div>

                    {/* Submit */}
                    <Button
                      type="submit"
                      disabled={loading}
                      className="w-full rounded-lg text-white bg-green-600 hover:bg-green-700 p-6 text-lg font-bold mt-4 flex items-center justify-center gap-2"
                    >
                      {loading ? (
                        <>
                          <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          Creating account...
                        </>
                      ) : (
                        <>
                          <UserPlus className="w-5 h-5" />
                          Create My Account
                        </>
                      )}
                    </Button>

                    {/* Sign in link */}
                    <p className="text-center text-gray-600 mt-4">
                      Already have an account?{" "}
                      <Link
                        href="/login"
                        className="text-green-600 font-semibold hover:underline"
                      >
                        Sign In
                      </Link>
                    </p>
                  </form>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>
    </div>
  );
}