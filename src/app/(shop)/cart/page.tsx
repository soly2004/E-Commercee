"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState, useCallback } from "react";
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight, Tag } from "lucide-react";
import { useSession } from "next-auth/react";
import {
  getLoggedUserCart,
  removeProductFromCart,
  updateCartProductCount,
  clearUserCart,
  applyCoupon,
} from "@/services/cart.service";
import { Cart, CartProduct } from "@/interfaces/cart.interface";

export default function CartPage() {
  const { data: session } = useSession();
  const [cart, setCart] = useState<Cart | null>(null);
  const [loading, setLoading] = useState(true);
  const [coupon, setCoupon] = useState("");
  const [couponLoading, setCouponLoading] = useState(false);
  const [couponMsg, setCouponMsg] = useState("");

  // ✅ Fix: cast user to any to access token
  const token = (session?.user as any)?.token;

  const fetchCart = useCallback(async () => {
    if (!token) return;
    const data = await getLoggedUserCart(token);
    setCart(data.data || null);
    setLoading(false);
  }, [token]);

  useEffect(() => {
    fetchCart();
  }, [fetchCart]);

  const handleRemove = async (productId: string) => {
    if (!token) return;
    const data = await removeProductFromCart(productId, token);
    setCart(data.data);
  };

  const handleCount = async (productId: string, count: number) => {
    if (!token || count < 1) return;
    const data = await updateCartProductCount(productId, count, token);
    setCart(data.data);
  };

  const handleClear = async () => {
    if (!token) return;
    await clearUserCart(token);
    setCart(null);
  };

  const handleCoupon = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token || !coupon.trim()) return;
    setCouponLoading(true);
    setCouponMsg("");
    const data = await applyCoupon(coupon, token);
    if (data.status === "success") {
      setCart(data.data);
      setCouponMsg("✓ Coupon applied!");
    } else {
      setCouponMsg("✗ Invalid coupon");
    }
    setCouponLoading(false);
  };

  if (!session) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <p className="text-7xl mb-6">🔒</p>
        <h2 className="text-2xl font-bold text-gray-800 mb-3">Please sign in first</h2>
        <Link href="/login" className="inline-block bg-green-600 hover:bg-green-700 text-white font-semibold px-8 py-3.5 rounded-full transition-colors mt-4">
          Sign In
        </Link>
      </div>
    );
  }

  if (!loading && (!cart || cart.products.length === 0)) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <p className="text-7xl mb-6">🛒</p>
        <h2 className="text-2xl font-bold text-gray-800 mb-3">Your cart is empty</h2>
        <Link href="/products" className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white font-semibold px-8 py-3.5 rounded-full transition-colors mt-4">
          <ShoppingBag className="w-5 h-5" /> Browse Products
        </Link>
      </div>
    );
  }

  const total = cart?.totalAfterDiscount ?? cart?.totalCartPrice ?? 0;
  const original = cart?.totalCartPrice ?? 0;

  return (
    <div className="container mx-auto px-4 py-10">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Shopping Cart</h1>
          <p className="text-gray-500 mt-1">{cart?.products.length ?? 0} items</p>
        </div>
        {cart && cart.products.length > 0 && (
          <button onClick={handleClear} className="text-sm text-red-400 hover:text-red-600 flex items-center gap-1.5">
            <Trash2 className="w-4 h-4" /> Clear All
          </button>
        )}
      </div>

      {loading ? (
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-32 bg-gray-100 rounded-2xl animate-pulse" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Items */}
          <div className="lg:col-span-2 space-y-4">
            {cart?.products.map((item: CartProduct) => (
              <div key={item._id} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 flex gap-4">
                <Link href={`/products/${item.product._id}`} className="flex-shrink-0">
                  <div className="relative w-20 h-20 bg-gray-50 rounded-xl overflow-hidden">
                    <Image src={item.product.imageCover} alt={item.product.title} fill className="object-contain p-1" sizes="80px" />
                  </div>
                </Link>
                <div className="flex-1 min-w-0">
                  <Link href={`/products/${item.product._id}`}>
                    <h3 className="text-sm font-semibold text-gray-800 line-clamp-2 hover:text-green-600 transition-colors">
                      {item.product.title}
                    </h3>
                  </Link>
                  <p className="text-xs text-green-600 mt-1">{item.product.category?.name}</p>
                  <p className="text-base font-bold text-gray-900 mt-2">{item.price} EGP</p>
                </div>
                <div className="flex flex-col items-end justify-between">
                  <button onClick={() => handleRemove(item.product._id)} className="p-1.5 text-gray-300 hover:text-red-500 transition-colors">
                    <Trash2 className="w-4 h-4" />
                  </button>
                  <div className="flex items-center gap-2 bg-gray-50 border border-gray-100 rounded-xl p-1">
                    <button
                      onClick={() => handleCount(item.product._id, item.count - 1)}
                      disabled={item.count <= 1}
                      className="w-7 h-7 flex items-center justify-center rounded-lg bg-white shadow-sm disabled:opacity-40"
                    >
                      <Minus className="w-3.5 h-3.5 text-gray-600" />
                    </button>
                    <span className="w-8 text-center text-sm font-bold text-gray-800">{item.count}</span>
                    <button
                      onClick={() => handleCount(item.product._id, item.count + 1)}
                      className="w-7 h-7 flex items-center justify-center rounded-lg bg-white shadow-sm"
                    >
                      <Plus className="w-3.5 h-3.5 text-gray-600" />
                    </button>
                  </div>
                  <p className="text-sm font-bold text-gray-900">{(item.price * item.count).toLocaleString()} EGP</p>
                </div>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="space-y-4">
            {/* Coupon */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
              <h3 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
                <Tag className="w-4 h-4 text-green-600" /> Promo Code
              </h3>
              <form onSubmit={handleCoupon} className="flex gap-2">
                <input
                  type="text"
                  value={coupon}
                  onChange={(e) => setCoupon(e.target.value)}
                  placeholder="Enter code"
                  className="flex-1 border border-gray-200 rounded-xl px-3 py-2.5 text-sm outline-none focus:border-green-400 transition-colors"
                />
                <button
                  type="submit"
                  disabled={couponLoading}
                  className="bg-green-600 hover:bg-green-700 disabled:bg-green-300 text-white text-sm font-medium px-4 py-2.5 rounded-xl transition-colors"
                >
                  {couponLoading ? "..." : "Apply"}
                </button>
              </form>
              {couponMsg && (
                <p className={`text-xs mt-2 ${couponMsg.startsWith("✓") ? "text-green-600" : "text-red-500"}`}>
                  {couponMsg}
                </p>
              )}
            </div>

            {/* Order total */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
              <h3 className="font-semibold text-gray-800 mb-4">Order Summary</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span><span>{original.toLocaleString()} EGP</span>
                </div>
                {cart?.totalAfterDiscount && (
                  <div className="flex justify-between text-green-600 font-medium">
                    <span>Discount</span>
                    <span>-{(original - cart.totalAfterDiscount).toLocaleString()} EGP</span>
                  </div>
                )}
                <div className="flex justify-between text-gray-600">
                  <span>Shipping</span>
                  <span className="text-green-600 font-medium">Free</span>
                </div>
                <div className="border-t border-gray-100 pt-3 flex justify-between font-bold text-lg text-gray-900">
                  <span>Total</span><span>{total.toLocaleString()} EGP</span>
                </div>
              </div>
              <Link
                href="/payment"
                className="mt-5 w-full flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white font-semibold py-3.5 rounded-xl transition-colors"
              >
                Checkout <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/products"
                className="mt-3 w-full flex items-center justify-center text-sm text-gray-500 hover:text-green-600 py-2 transition-colors"
              >
                ← Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}