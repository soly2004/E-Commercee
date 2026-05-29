// "use client";

// import Image from "next/image";
// import Link from "next/link";
// import { useEffect, useState, useCallback } from "react";
// import { Heart, ShoppingCart, Trash2, ShoppingBag } from "lucide-react";
// import { useSession } from "next-auth/react";
// import { getLoggedUserWishlist, removeProductFromWishlist } from "@/services/wishlist.service";
// import { addProductToCart } from "@/services/cart.service";
// import { Product } from "@/interfaces/products.interface";

// export default function WishlistPage() {
//   const { data: session } = useSession();
//   const [wishlist, setWishlist] = useState<Product[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [cartLoading, setCartLoading] = useState<string | null>(null);
//   const [cartDone, setCartDone] = useState<string | null>(null);

//   const fetchWishlist = useCallback(async () => {
//     if (!(session?.user as any)?.token) return;
//     const data = await getLoggedUserWishlist((session?.user as any).token);
//     setWishlist(data.data || []);
//     setLoading(false);
//   }, [(session?.user as any).token]);

//   useEffect(() => {
//     fetchWishlist();
//   }, [fetchWishlist]);

//   const handleRemove = async (productId: string) => {
//     if (!(session?.user as any)?.token) return;
//     await removeProductFromWishlist(productId,(session?.user as any).token);
//     setWishlist((prev) => prev.filter((p) => p._id !== productId));
//   };

//   const handleAddToCart = async (productId: string) => {
//     if (!(session?.user as any)?.token) return;
//     setCartLoading(productId);
//     await addProductToCart(productId, (session?.user as any).token);
//     setCartLoading(null);
//     setCartDone(productId);
//     setTimeout(() => setCartDone(null), 2000);
//   };

//   if (!session) {
//     return (
//       <div className="container mx-auto px-4 py-20 text-center">
//         <p className="text-7xl mb-6">🔒</p>
//         <h2 className="text-2xl font-bold text-gray-800 mb-3">Please sign in first</h2>
//         <Link href="/login" className="inline-block bg-green-600 hover:bg-green-700 text-white font-semibold px-8 py-3.5 rounded-full transition-colors mt-4">Sign In</Link>
//       </div>
//     );
//   }

//   if (!loading && wishlist.length === 0) {
//     return (
//       <div className="container mx-auto px-4 py-20 text-center">
//         <p className="text-7xl mb-6">🤍</p>
//         <h2 className="text-2xl font-bold text-gray-800 mb-3">Your wishlist is empty</h2>
//         <p className="text-gray-500 mb-8">Save items you love by tapping the heart icon</p>
//         <Link href="/products" className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white font-semibold px-8 py-3.5 rounded-full transition-colors">
//           <ShoppingBag className="w-5 h-5" /> Browse Products
//         </Link>
//       </div>
//     );
//   }

//   return (
//     <div className="container mx-auto px-4 py-10">
//       <div className="flex items-center gap-3 mb-8">
//         <Heart className="w-7 h-7 fill-red-500 text-red-500" />
//         <div>
//           <h1 className="text-3xl font-bold text-gray-900">My Wishlist</h1>
//           <p className="text-gray-500 mt-0.5">{wishlist.length} saved items</p>
//         </div>
//       </div>

//       {loading ? (
//         <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">
//           {[1, 2, 3, 4].map((i) => <div key={i} className="h-72 bg-gray-100 rounded-2xl animate-pulse" />)}
//         </div>
//       ) : (
//         <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">
//           {wishlist.map((product) => {
//             const discount = product.priceAfterDiscount
//               ? Math.round(((product.price - product.priceAfterDiscount) / product.price) * 100)
//               : null;
//             return (
//               <div key={product._id} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden group">
//                 <Link href={`/products/${product._id}`}>
//                   <div className="relative h-48 bg-gray-50 overflow-hidden">
//                     <Image src={product.imageCover} alt={product.title} fill className="object-contain p-4 group-hover:scale-105 transition-transform duration-300" sizes="(max-width:640px) 50vw, 25vw" />
//                     {discount && <span className="absolute top-2 left-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">-{discount}%</span>}
//                     <button onClick={(e) => { e.preventDefault(); handleRemove(product._id); }} className="absolute top-2 right-2 p-2 bg-white rounded-full shadow-md hover:scale-110 transition-transform">
//                       <Heart className="w-4 h-4 fill-red-500 text-red-500" />
//                     </button>
//                   </div>
//                 </Link>
//                 <div className="p-4">
//                   <p className="text-xs text-green-600 font-medium mb-1">{product.category?.name}</p>
//                   <Link href={`/products/${product._id}`}>
//                     <h3 className="text-sm font-semibold text-gray-800 line-clamp-2 mb-2 hover:text-green-600 transition-colors">{product.title}</h3>
//                   </Link>
//                   <div className="flex items-baseline gap-2 mb-3">
//                     <span className="text-base font-bold text-gray-900">{product.priceAfterDiscount ?? product.price} EGP</span>
//                     {product.priceAfterDiscount && <span className="text-xs text-gray-400 line-through">{product.price} EGP</span>}
//                   </div>
//                   <div className="flex gap-2">
//                     <button onClick={() => handleAddToCart(product._id)} disabled={cartLoading === product._id} className="flex-1 flex items-center justify-center gap-1.5 bg-green-600 hover:bg-green-700 disabled:bg-green-400 text-white text-xs font-medium py-2.5 rounded-xl transition-colors">
//                       <ShoppingCart className="w-3.5 h-3.5" />
//                       {cartDone === product._id ? "Added ✓" : cartLoading === product._id ? "..." : "Add to Cart"}
//                     </button>
//                     <button onClick={() => handleRemove(product._id)} className="p-2.5 border border-gray-200 rounded-xl text-gray-400 hover:text-red-500 hover:border-red-200 transition-colors">
//                       <Trash2 className="w-3.5 h-3.5" />
//                     </button>
//                   </div>
//                 </div>
//               </div>
//             );
//           })}
//         </div>
//       )}
//     </div>
//   );
// }
"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState, useCallback } from "react";
import { Heart, ShoppingCart, Trash2, ShoppingBag } from "lucide-react";
import { useSession } from "next-auth/react";
import { getLoggedUserWishlist, removeProductFromWishlist } from "@/services/wishlist.service";
import { addProductToCart } from "@/services/cart.service";
import { Product } from "@/interfaces/products.interface";

export default function WishlistPage() {
  const { data: session } = useSession();
  const [wishlist, setWishlist] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [cartLoading, setCartLoading] = useState<string | null>(null);
  const [cartDone, setCartDone] = useState<string | null>(null);

  
  const userToken = (session?.user as any)?.token;

  const fetchWishlist = useCallback(async () => {
    if (!userToken) return;
    try {
      const data = await getLoggedUserWishlist(userToken);
      setWishlist(data.data || []);
    } catch (error) {
      console.error("Error fetching wishlist:", error);
    } finally {
      setLoading(false);
    }
  }, [userToken]);

  useEffect(() => {
    if (userToken) {
      fetchWishlist();
    }
  }, [userToken, fetchWishlist]);

  const handleRemove = async (productId: string) => {
    if (!userToken) return;
    try {
      await removeProductFromWishlist(productId, userToken);
      setWishlist((prev) => prev.filter((p) => p._id !== productId));
    } catch (error) {
      console.error("Error removing item:", error);
    }
  };

  const handleAddToCart = async (productId: string) => {
    if (!userToken) return;
    setCartLoading(productId);
    try {
      await addProductToCart(productId, userToken);
      setCartLoading(null);
      setCartDone(productId);
      setTimeout(() => setCartDone(null), 2000);
    } catch (error) {
      console.error("Error adding to cart:", error);
      setCartLoading(null);
    }
  };

  if (!session) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <p className="text-7xl mb-6">🔒</p>
        <h2 className="text-2xl font-bold text-gray-800 mb-3">Please sign in first</h2>
        <Link href="/login" className="inline-block bg-green-600 hover:bg-green-700 text-white font-semibold px-8 py-3.5 rounded-full transition-colors mt-4">Sign In</Link>
      </div>
    );
  }

  if (!loading && wishlist.length === 0) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <p className="text-7xl mb-6">🤍</p>
        <h2 className="text-2xl font-bold text-gray-800 mb-3">Your wishlist is empty</h2>
        <p className="text-gray-500 mb-8">Save items you love by tapping the heart icon</p>
        <Link href="/products" className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white font-semibold px-8 py-3.5 rounded-full transition-colors">
          <ShoppingBag className="w-5 h-5" /> Browse Products
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-10">
      <div className="flex items-center gap-3 mb-8">
        <Heart className="w-7 h-7 fill-red-500 text-red-500" />
        <div>
          <h1 className="text-3xl font-bold text-gray-900">My Wishlist</h1>
          <p className="text-gray-500 mt-0.5">{wishlist.length} saved items</p>
        </div>
      </div>

      {loading ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">
          {[1, 2, 3, 4].map((i) => <div key={i} className="h-72 bg-gray-100 rounded-2xl animate-pulse" />)}
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">
          {wishlist.map((product) => {
            const discount = product.priceAfterDiscount
              ? Math.round(((product.price - product.priceAfterDiscount) / product.price) * 100)
              : null;
            return (
              <div key={product._id} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden group">
                <Link href={`/products/${product._id}`}>
                  <div className="relative h-48 bg-gray-50 overflow-hidden">
                    <Image src={product.imageCover} alt={product.title} fill className="object-contain p-4 group-hover:scale-105 transition-transform duration-300" sizes="(max-width:640px) 50vw, 25vw" />
                    {discount && <span className="absolute top-2 left-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">-{discount}%</span>}
                    <button onClick={(e) => { e.preventDefault(); handleRemove(product._id); }} className="absolute top-2 right-2 p-2 bg-white rounded-full shadow-md hover:scale-110 transition-transform">
                      <Heart className="w-4 h-4 fill-red-500 text-red-500" />
                    </button>
                  </div>
                </Link>
                <div className="p-4">
                  <p className="text-xs text-green-600 font-medium mb-1">{product.category?.name}</p>
                  <Link href={`/products/${product._id}`}>
                    <h3 className="text-sm font-semibold text-gray-800 line-clamp-2 mb-2 hover:text-green-600 transition-colors">{product.title}</h3>
                  </Link>
                  <div className="flex items-baseline gap-2 mb-3">
                    <span className="text-base font-bold text-gray-900">{product.priceAfterDiscount ?? product.price} EGP</span>
                    {product.priceAfterDiscount && <span className="text-xs text-gray-400 line-through">{product.price} EGP</span>}
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => handleAddToCart(product._id)} disabled={cartLoading === product._id} className="flex-1 flex items-center justify-center gap-1.5 bg-green-600 hover:bg-green-700 disabled:bg-green-400 text-white text-xs font-medium py-2.5 rounded-xl transition-colors">
                      <ShoppingCart className="w-3.5 h-3.5" />
                      {cartDone === product._id ? "Added ✓" : cartLoading === product._id ? "..." : "Add to Cart"}
                    </button>
                    <button onClick={() => handleRemove(product._id)} className="p-2.5 border border-gray-200 rounded-xl text-gray-400 hover:text-red-500 hover:border-red-200 transition-colors">
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}