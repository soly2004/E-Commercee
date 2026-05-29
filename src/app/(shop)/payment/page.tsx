"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { useSession } from "next-auth/react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { MapPin, Phone, Building2, CreditCard, Banknote, CheckCircle2, ShoppingBag } from "lucide-react";
import { getLoggedUserCart } from "@/services/cart.service";
import { createCashOrder, createOnlineOrder } from "@/services/order.service";
import { Cart } from "@/interfaces/cart.interface";

const schema = z.object({
  details: z.string().min(10, "Address must be at least 10 characters"),
  phone: z.string().regex(/^01[0-2,5]{1}[0-9]{8}$/, "Enter a valid Egyptian phone number"),
  city: z.string().min(2, "City is required"),
});

type FormData = z.infer<typeof schema>;

export default function PaymentPage() {
  const { data: session } = useSession();
  const [cart, setCart] = useState<Cart | null>(null);
  const [cartLoading, setCartLoading] = useState(true);
  const [paymentMethod, setPaymentMethod] = useState<"cash" | "card">("cash");
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const fetchCart = useCallback(async () => {
    if (!(session?.user as any)?.token) return;
const data = await getLoggedUserCart((session?.user as any).token);
    setCart(data.data || null);
    setCartLoading(false);
  }, [(session?.user as any)?.token]);

  useEffect(() => { fetchCart(); }, [fetchCart]);

  const onSubmit = async (formData: FormData) => {
    if (!(session?.user as any)?.token || !cart?._id) return;
    setSubmitting(true);
    const shippingAddress = { details: formData.details, phone: formData.phone, city: formData.city };
    if (paymentMethod === "cash") {
      await createCashOrder(cart._id, shippingAddress, (session?.user as any).token
);
      setSuccess(true);
    } else {
      const res = await createOnlineOrder(cart._id, shippingAddress, (session?.user as any).token
);
      if (res.session?.url) window.location.href = res.session.url;
    }
    setSubmitting(false);
  };

  if (success) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <CheckCircle2 className="w-20 h-20 text-green-500 mx-auto mb-6" />
        <h2 className="text-2xl font-bold text-gray-900 mb-3">Order Placed Successfully!</h2>
        <p className="text-gray-500 mb-8">Thank you! We'll deliver your order soon.</p>
        <div className="flex gap-3 justify-center">
          <Link href="/" className="bg-green-600 hover:bg-green-700 text-white font-semibold px-6 py-3 rounded-xl transition-colors">Go Home</Link>
          <Link href="/products" className="border border-gray-200 text-gray-600 hover:border-green-400 font-medium px-6 py-3 rounded-xl transition-colors">Keep Shopping</Link>
        </div>
      </div>
    );
  }

  if (!session) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <p className="text-5xl mb-4">🔒</p>
        <h2 className="text-xl font-bold text-gray-800 mb-3">Please sign in first</h2>
        <Link href="/login" className="text-green-600 hover:underline">Sign In</Link>
      </div>
    );
  }

  const total = cart?.totalAfterDiscount ?? cart?.totalCartPrice ?? 0;

  return (
    <div className="container mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-gray-900 mb-2">Checkout</h1>
      <p className="text-gray-500 mb-8">Complete your order</p>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Form */}
        <div className="lg:col-span-2">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">

            {/* Shipping */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
              <h2 className="text-lg font-bold text-gray-900 mb-5 flex items-center gap-2">
                <MapPin className="w-5 h-5 text-green-600" /> Shipping Address
              </h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Full Address Details</label>
                  <textarea {...register("details")} rows={3} placeholder="e.g. 12 El Tahrir St, Floor 3, Apt 5" className={`w-full border rounded-xl px-4 py-3 text-sm outline-none resize-none transition-colors ${errors.details ? "border-red-400 bg-red-50" : "border-gray-200 focus:border-green-400 focus:ring-2 focus:ring-green-100"}`} />
                  {errors.details && <p className="text-red-500 text-xs mt-1">{errors.details.message}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5"><Phone className="w-3.5 h-3.5 inline mr-1" />Phone Number</label>
                  <input {...register("phone")} type="tel" placeholder="e.g. 01012345678" className={`w-full border rounded-xl px-4 py-3 text-sm outline-none transition-colors ${errors.phone ? "border-red-400 bg-red-50" : "border-gray-200 focus:border-green-400 focus:ring-2 focus:ring-green-100"}`} />
                  {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone.message}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5"><Building2 className="w-3.5 h-3.5 inline mr-1" />City</label>
                  <input {...register("city")} type="text" placeholder="e.g. Cairo" className={`w-full border rounded-xl px-4 py-3 text-sm outline-none transition-colors ${errors.city ? "border-red-400 bg-red-50" : "border-gray-200 focus:border-green-400 focus:ring-2 focus:ring-green-100"}`} />
                  {errors.city && <p className="text-red-500 text-xs mt-1">{errors.city.message}</p>}
                </div>
              </div>
            </div>

            {/* Payment Method */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
              <h2 className="text-lg font-bold text-gray-900 mb-5 flex items-center gap-2">
                <CreditCard className="w-5 h-5 text-green-600" /> Payment Method
              </h2>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { key: "cash" as const, icon: Banknote, label: "Cash on Delivery", sub: "Pay when you receive" },
                  { key: "card" as const, icon: CreditCard, label: "Online Payment", sub: "Visa / Mastercard" },
                ].map(({ key, icon: Icon, label, sub }) => (
                  <button key={key} type="button" onClick={() => setPaymentMethod(key)} className={`flex flex-col items-center gap-3 p-5 rounded-2xl border-2 transition-all ${paymentMethod === key ? "border-green-500 bg-green-50" : "border-gray-100 bg-white hover:border-gray-300"}`}>
                    <Icon className={`w-8 h-8 ${paymentMethod === key ? "text-green-600" : "text-gray-400"}`} />
                    <div className="text-center">
                      <p className={`font-semibold text-sm ${paymentMethod === key ? "text-green-700" : "text-gray-700"}`}>{label}</p>
                      <p className="text-xs text-gray-400 mt-0.5">{sub}</p>
                    </div>
                    {paymentMethod === key && <CheckCircle2 className="w-5 h-5 text-green-500" />}
                  </button>
                ))}
              </div>
            </div>

            <button type="submit" disabled={submitting || cartLoading} className="w-full flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 disabled:bg-green-300 text-white font-semibold py-4 rounded-2xl transition-colors text-base">
              {submitting ? (
                <><div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Processing...</>
              ) : paymentMethod === "cash" ? (
                <><Banknote className="w-5 h-5" /> Place Order (Cash on Delivery)</>
              ) : (
                <><CreditCard className="w-5 h-5" /> Pay Now Online</>
              )}
            </button>
          </form>
        </div>

        {/* Sidebar summary */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 sticky top-24 h-fit">
          <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-green-600" /> Your Order
          </h3>
          {cartLoading ? (
            <div className="space-y-3">{[1, 2].map((i) => <div key={i} className="h-14 bg-gray-100 rounded-xl animate-pulse" />)}</div>
          ) : (
            <>
              <div className="space-y-3 mb-5 max-h-60 overflow-y-auto">
                {cart?.products.map((item) => (
                  <div key={item._id} className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gray-50 rounded-lg flex-shrink-0 relative overflow-hidden">
                      <img src={item.product.imageCover} alt={item.product.title} className="w-full h-full object-contain p-1" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium text-gray-800 line-clamp-1">{item.product.title}</p>
                      <p className="text-xs text-gray-400">x{item.count}</p>
                    </div>
                    <p className="text-xs font-bold text-gray-800 flex-shrink-0">{(item.price * item.count).toLocaleString()} EGP</p>
                  </div>
                ))}
              </div>
              <div className="border-t border-gray-100 pt-4 space-y-2 text-sm">
                <div className="flex justify-between text-gray-600"><span>Subtotal</span><span>{cart?.totalCartPrice?.toLocaleString()} EGP</span></div>
                <div className="flex justify-between text-gray-600"><span>Shipping</span><span className="text-green-600">Free</span></div>
                <div className="flex justify-between font-bold text-lg text-gray-900 pt-2 border-t border-gray-100">
                  <span>Total</span><span>{total.toLocaleString()} EGP</span>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
