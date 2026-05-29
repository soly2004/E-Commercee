"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, ShoppingCart, Star } from "lucide-react";
import { useState } from "react";
import { useSession } from "next-auth/react";
import { Product } from "@/interfaces/products.interface";
import { addProductToCart } from "@/services/cart.service";
import { addProductToWishlist, removeProductFromWishlist } from "@/services/wishlist.service";
import { formatPrice } from "@/lib/formatter";

interface Props {
  product: Product;
}

export default function ProductCard({ product }: Props) {
  const { data: session } = useSession();
  const [cartLoading, setCartLoading] = useState(false);
  const [cartDone, setCartDone] = useState(false);
  const [inWishlist, setInWishlist] = useState(false);
  const [wishLoading, setWishLoading] = useState(false);

  const token = (session?.user as any)?.token;
  const discount = product.priceAfterDiscount
    ? Math.round(((product.price - product.priceAfterDiscount) / product.price) * 100)
    : null;

  const handleCart = async (e: React.MouseEvent) => {
    e.preventDefault();
    if (!token) return;
    setCartLoading(true);
    await addProductToCart(product._id, token);
    setCartLoading(false);
    setCartDone(true);
    setTimeout(() => setCartDone(false), 2000);
  };

  const handleWishlist = async (e: React.MouseEvent) => {
    e.preventDefault();
    if (!token) return;
    setWishLoading(true);
    if (inWishlist) {
      await removeProductFromWishlist(product._id, token);
      setInWishlist(false);
    } else {
      await addProductToWishlist(product._id, token);
      setInWishlist(true);
    }
    setWishLoading(false);
  };

  return (
    <Link href={`/products/${product._id}`}>
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group cursor-pointer flex flex-col">
        <div className="relative h-48 bg-gray-50 overflow-hidden">
          <Image
            src={product.imageCover}
            alt={product.title}
            fill
            className="object-contain p-4 group-hover:scale-105 transition-transform duration-300"
            sizes="(max-width:640px) 50vw, 25vw"
          />
          {discount && (
            <span className="absolute top-2 left-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">
              -{discount}%
            </span>
          )}
          <button
            onClick={handleWishlist}
            disabled={wishLoading}
            className="absolute top-2 right-2 p-2 bg-white rounded-full shadow-md hover:scale-110 transition-transform"
          >
            <Heart className={`w-4 h-4 transition-colors ${inWishlist ? "fill-red-500 text-red-500" : "text-gray-400"}`} />
          </button>
        </div>

        <div className="p-4 flex flex-col flex-grow">
          <p className="text-xs text-green-600 font-medium mb-1">{product.category?.name}</p>
          <h3 className="text-sm font-semibold text-gray-800 line-clamp-2 mb-2 leading-snug">{product.title}</h3>

          <div className="flex items-center gap-1 mb-3">
            {[1, 2, 3, 4, 5].map((i) => (
              <Star key={i} className={`w-3 h-3 ${i <= Math.round(product.ratingsAverage) ? "fill-yellow-400 text-yellow-400" : "fill-gray-200 text-gray-200"}`} />
            ))}
            <span className="text-xs text-gray-400 ml-1">({product.ratingsQuantity})</span>
          </div>

          <div className="flex items-baseline gap-2 mb-3 mt-auto">
            <span className="text-base font-bold text-gray-900">{formatPrice(product.priceAfterDiscount ?? product.price)}</span>
            {product.priceAfterDiscount && (
              <span className="text-xs text-gray-400 line-through">{formatPrice(product.price)}</span>
            )}
          </div>

          <button
            onClick={handleCart}
            disabled={cartLoading}
            className="w-full flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 disabled:bg-green-400 text-white text-sm font-medium py-2.5 rounded-xl transition-colors"
          >
            <ShoppingCart className="w-4 h-4" />
            {cartDone ? "Added ✓" : cartLoading ? "Adding..." : "Add to Cart"}
          </button>
        </div>
      </div>
    </Link>
  );
}
