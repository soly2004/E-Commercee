// "use client";

// import Image from "next/image";
// import Link from "next/link";
// import { useEffect, useState } from "react";
// import { useParams } from "next/navigation";
// import { Star, Heart, ShoppingCart, Package, Tag, ArrowLeft, ChevronLeft, ChevronRight } from "lucide-react";
// import { useSession } from "next-auth/react";
// import { getProducts } from "@/services/products.service";
// import { addProductToCart } from "@/services/cart.service";
// import { addProductToWishlist, removeProductFromWishlist } from "@/services/wishlist.service";
// import { Product } from "@/interfaces/products.interface";
// import { formatPrice } from "@/lib/formatter";
// import ProductCard from "@/components/shared/productCard/ProductCard";

// export default function ProductDetailPage() {
//   const { productId } = useParams<{ productId: string }>();
//   const { data: session } = useSession();
//   const [product, setProduct] = useState<Product | null>(null);
//   const [related, setRelated] = useState<Product[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [selectedImg, setSelectedImg] = useState(0);
//   const [cartLoading, setCartLoading] = useState(false);
//   const [cartDone, setCartDone] = useState(false);
//   const [inWishlist, setInWishlist] = useState(false);
//   const [wishLoading, setWishLoading] = useState(false);

//   useEffect(() => {
//     setLoading(true);
//     setSelectedImg(0);
//     getProducts().then((data) => {
//       const all: Product[] = data.data || [];
//       const found = all.find((p) => p._id === productId) || null;
//       setProduct(found);
//       if (found) {
//         setRelated(all.filter((p) => p.category?._id === found.category?._id && p._id !== found._id).slice(0, 5));
//       }
//       setLoading(false);
//     });
//   }, [productId]);

//   const handleAddToCart = async () => {
//     if (!session?.user || !(session.user as any).token) return;
//     setCartLoading(true);
//     await addProductToCart(product!._id, (session.user as any).token);
//     setCartLoading(false);
//     setCartDone(true);
//     setTimeout(() => setCartDone(false), 2500);
//   };

//   const handleWishlist = async () => {
//     if (!session?.user || !(session.user as any).token) return;
//     setWishLoading(true);
//     if (inWishlist) {
//       await removeProductFromWishlist(product!._id, (session.user as any).token);
//       setInWishlist(false);
//     } else {
//       await addProductToWishlist(product!._id, (session.user as any).token);
//       setInWishlist(true);
//     }
//     setWishLoading(false);
//   };

//   if (loading) {
//     return (
//       <div className="container mx-auto px-4 py-10">
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
//           <div className="h-96 bg-gray-100 rounded-2xl animate-pulse" />
//           <div className="space-y-4">
//             {[...Array(5)].map((_, i) => <div key={i} className="h-6 bg-gray-100 rounded animate-pulse" style={{ width: `${80 - i * 10}%` }} />)}
//           </div>
//         </div>
//       </div>
//     );
//   }

//   if (!product) {
//     return (
//       <div className="container mx-auto px-4 py-20 text-center">
//         <p className="text-5xl mb-4">😕</p>
//         <p className="text-xl font-bold">Product not found</p>
//         <Link href="/products" className="text-green-600 mt-4 inline-block hover:underline">← Back</Link>
//       </div>
//     );
//   }

//   const images = [product.imageCover, ...(product.images || [])].filter(Boolean);
//   const discount = product.priceAfterDiscount ? Math.round(((product.price - product.priceAfterDiscount) / product.price) * 100) : null;
//   const token = (session?.user as any)?.token;

//   return (
//     <div className="container mx-auto px-4 py-10">
//       <Link href="/products" className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-green-600 mb-6">
//         <ArrowLeft className="w-4 h-4" /> Back to Products
//       </Link>

//       <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 md:p-8 grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
//         {/* Images */}
//         <div>
//           <div className="relative h-80 md:h-96 bg-gray-50 rounded-2xl overflow-hidden mb-3">
//             <Image src={images[selectedImg]} alt={product.title} fill className="object-contain p-6" sizes="(max-width:768px) 100vw, 50vw" priority />
//             {images.length > 1 && (
//               <>
//                 <button onClick={() => setSelectedImg((p) => Math.max(0, p - 1))} disabled={selectedImg === 0} className="absolute left-2 top-1/2 -translate-y-1/2 p-2 bg-white/80 rounded-full shadow disabled:opacity-30">
//                   <ChevronLeft className="w-4 h-4" />
//                 </button>
//                 <button onClick={() => setSelectedImg((p) => Math.min(images.length - 1, p + 1))} disabled={selectedImg === images.length - 1} className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-white/80 rounded-full shadow disabled:opacity-30">
//                   <ChevronRight className="w-4 h-4" />
//                 </button>
//               </>
//             )}
//           </div>
//           {images.length > 1 && (
//             <div className="flex gap-2 overflow-x-auto">
//               {images.map((img, i) => (
//                 <button key={i} onClick={() => setSelectedImg(i)} className={`flex-shrink-0 relative w-16 h-16 rounded-xl overflow-hidden border-2 transition-colors ${selectedImg === i ? "border-green-500" : "border-gray-100"}`}>
//                   <Image src={img} alt="" fill className="object-contain p-1" sizes="64px" />
//                 </button>
//               ))}
//             </div>
//           )}
//         </div>

//         {/* Info */}
//         <div className="flex flex-col">
//           <div className="flex flex-wrap gap-2 mb-3">
//             <span className="inline-flex items-center gap-1 bg-green-50 text-green-700 text-xs font-semibold px-3 py-1 rounded-full">
//               <Tag className="w-3 h-3" /> {product.category?.name}
//             </span>
//             {product.brand && (
//               <span className="bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1 rounded-full">{product.brand.name}</span>
//             )}
//           </div>

//           <h1 className="text-2xl md:text-3xl font-bold text-gray-900 leading-tight mb-3">{product.title}</h1>

//           <div className="flex items-center gap-2 mb-4">
//             <div className="flex">
//               {[1, 2, 3, 4, 5].map((i) => (
//                 <Star key={i} className={`w-4 h-4 ${i <= Math.floor(product.ratingsAverage) ? "fill-yellow-400 text-yellow-400" : "fill-gray-200 text-gray-200"}`} />
//               ))}
//             </div>
//             <span className="text-sm text-gray-500">{product.ratingsAverage?.toFixed(1)} · {product.ratingsQuantity} reviews</span>
//           </div>

//           <div className="flex items-baseline gap-3 mb-4">
//             <span className="text-3xl font-bold text-gray-900">{formatPrice(product.priceAfterDiscount ?? product.price)}</span>
//             {product.priceAfterDiscount && (
//               <>
//                 <span className="text-lg text-gray-400 line-through">{formatPrice(product.price)}</span>
//                 <span className="bg-red-100 text-red-600 text-sm font-bold px-2.5 py-0.5 rounded-full">-{discount}%</span>
//               </>
//             )}
//           </div>

//           <div className="flex items-center gap-2 mb-5">
//             <Package className="w-4 h-4 text-green-600" />
//             {product.quantity > 0
//               ? <span className="text-sm text-green-600 font-semibold">In Stock · {product.quantity} left</span>
//               : <span className="text-sm text-red-500 font-semibold">Out of Stock</span>}
//           </div>

//           <hr className="border-gray-100 mb-4" />
//           <p className="text-gray-600 text-sm leading-relaxed mb-6">{product.description}</p>

//           {!token ? (
//             <div className="bg-green-50 border border-green-200 rounded-xl p-4 text-center">
//               <p className="text-sm text-gray-600 mb-3">Sign in to add to cart or wishlist</p>
//               <Link href="/login" className="inline-block bg-green-600 hover:bg-green-700 text-white font-semibold px-6 py-2.5 rounded-xl text-sm transition-colors">Sign In</Link>
//             </div>
//           ) : (
//             <div className="flex gap-3 mt-auto">
//               <button
//                 onClick={handleAddToCart}
//                 disabled={cartLoading || product.quantity === 0}
//                 className={`flex-1 flex items-center justify-center gap-2 font-semibold py-3.5 rounded-xl transition-all text-sm ${cartDone ? "bg-green-700 text-white" : product.quantity === 0 ? "bg-gray-100 text-gray-400 cursor-not-allowed" : "bg-green-600 hover:bg-green-700 text-white"}`}
//               >
//                 <ShoppingCart className="w-5 h-5" />
//                 {cartLoading ? "Adding..." : cartDone ? "✓ Added!" : "Add to Cart"}
//               </button>
//               <button
//                 onClick={handleWishlist}
//                 disabled={wishLoading}
//                 className={`p-3.5 rounded-xl border-2 transition-all ${inWishlist ? "border-red-400 bg-red-50 text-red-500" : "border-gray-200 text-gray-500 hover:border-red-300"}`}
//               >
//                 <Heart className={`w-5 h-5 ${inWishlist ? "fill-current" : ""}`} />
//               </button>
//             </div>
//           )}
//           <p className="text-xs text-gray-400 mt-3 text-center">🔥 {product.sold} people bought this</p>
//         </div>
//       </div>

//       {related.length > 0 && (
//         <section>
//           <h2 className="text-xl font-bold text-gray-900 mb-6">Related Products</h2>
//           <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">
//             {related.map((p) => <ProductCard key={p._id} product={p} />)}
//           </div>
//         </section>
//       )}
//     </div>
//   );
// }
"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Star, Heart, ShoppingCart, Package, Tag, ArrowLeft, ChevronLeft, ChevronRight, Truck, RotateCcw, ShieldCheck, Zap } from "lucide-react";
import { useSession } from "next-auth/react";
import { getProducts } from "@/services/products.service";
import { addProductToCart } from "@/services/cart.service";
import { addProductToWishlist, removeProductFromWishlist } from "@/services/wishlist.service";
import { Product } from "@/interfaces/products.interface";
import { formatPrice } from "@/lib/formatter";
import ProductCard from "@/components/shared/productCard/ProductCard";

export default function ProductDetailPage() {
  const { productId } = useParams<{ productId: string }>();
  const { data: session } = useSession();
  const [product, setProduct] = useState<Product | null>(null);
  const [related, setRelated] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedImg, setSelectedImg] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [cartLoading, setCartLoading] = useState(false);
  const [cartDone, setCartDone] = useState(false);
  const [inWishlist, setInWishlist] = useState(false);
  const [wishLoading, setWishLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    setSelectedImg(0);
    setQuantity(1);
    getProducts().then((data) => {
      const all: Product[] = data.data || [];
      const found = all.find((p) => p._id === productId) || null;
      setProduct(found);
      if (found) {
        setRelated(all.filter((p) => p.category?._id === found.category?._id && p._id !== found._id).slice(0, 5));
      }
      setLoading(false);
    });
  }, [productId]);

  const handleAddToCart = async () => {
    if (!session?.user || !(session.user as any).token) return;
    setCartLoading(true);
    await addProductToCart(product!._id, (session.user as any).token);
    setCartLoading(false);
    setCartDone(true);
    setTimeout(() => setCartDone(false), 2500);
  };

  const handleWishlist = async () => {
    if (!session?.user || !(session.user as any).token) return;
    setWishLoading(true);
    if (inWishlist) {
      await removeProductFromWishlist(product!._id, (session.user as any).token);
      setInWishlist(false);
    } else {
      await addProductToWishlist(product!._id, (session.user as any).token);
      setInWishlist(true);
    }
    setWishLoading(false);
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="h-96 bg-gray-100 rounded-2xl animate-pulse" />
          <div className="space-y-4">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="h-6 bg-gray-100 rounded animate-pulse" style={{ width: `${80 - i * 10}%` }} />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <p className="text-5xl mb-4">😕</p>
        <p className="text-xl font-bold">Product not found</p>
        <Link href="/products" className="text-green-600 mt-4 inline-block hover:underline">← Back</Link>
      </div>
    );
  }

  const images = [product.imageCover, ...(product.images || [])].filter(Boolean);
  const discount = product.priceAfterDiscount
    ? Math.round(((product.price - product.priceAfterDiscount) / product.price) * 100)
    : null;
  const token = (session?.user as any)?.token;
  const totalPrice = (product.priceAfterDiscount ?? product.price) * quantity;

  return (
    <div className="container mx-auto px-4 py-10">

      {/* Back link */}
      <Link href="/products" className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-green-600 mb-6">
        <ArrowLeft className="w-4 h-4" /> Back to Products
      </Link>

      {/* Main card */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 md:p-8 grid grid-cols-1 md:grid-cols-2 gap-8 mb-6">

        {/* ── Left: Images ── */}
        <div>
          <div className="relative h-80 md:h-96 bg-gray-50 rounded-2xl overflow-hidden mb-3">
            <Image
              src={images[selectedImg]}
              alt={product.title}
              fill
              className="object-contain p-6"
              sizes="(max-width:768px) 100vw, 50vw"
              priority
            />
            {discount && (
              <span className="absolute top-3 left-3 bg-red-600 text-white text-xs font-bold px-2 py-1 rounded-sm z-10">
                -{discount}%
              </span>
            )}
            {images.length > 1 && (
              <>
                <button
                  onClick={() => setSelectedImg((p) => Math.max(0, p - 1))}
                  disabled={selectedImg === 0}
                  className="absolute left-2 top-1/2 -translate-y-1/2 p-2 bg-white/80 rounded-full shadow disabled:opacity-30"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setSelectedImg((p) => Math.min(images.length - 1, p + 1))}
                  disabled={selectedImg === images.length - 1}
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-white/80 rounded-full shadow disabled:opacity-30"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </>
            )}
          </div>

          {/* Thumbnail strip */}
          {images.length > 1 && (
            <div className="flex gap-2 overflow-x-auto">
              {images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedImg(i)}
                  className={`flex-shrink-0 relative w-16 h-16 rounded-xl overflow-hidden border-2 transition-colors ${selectedImg === i ? "border-green-500" : "border-gray-100"}`}
                >
                  <Image src={img} alt="" fill className="object-contain p-1" sizes="64px" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* ── Right: Info ── */}
        <div className="flex flex-col">

          {/* Badges */}
          <div className="flex flex-wrap gap-2 mb-3">
            <span className="inline-flex items-center gap-1 bg-green-50 text-green-700 text-xs font-semibold px-3 py-1 rounded-full">
              <Tag className="w-3 h-3" /> {product.category?.name}
            </span>
            {product.brand && (
              <span className="bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1 rounded-full">
                {product.brand.name}
              </span>
            )}
          </div>

          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 leading-tight mb-3">
            {product.title}
          </h1>

          {/* Rating */}
          <div className="flex items-center gap-2 mb-4">
            <div className="flex">
              {[1, 2, 3, 4, 5].map((i) => (
                <Star key={i} className={`w-4 h-4 ${i <= Math.floor(product.ratingsAverage) ? "fill-yellow-400 text-yellow-400" : "fill-gray-200 text-gray-200"}`} />
              ))}
            </div>
            <span className="text-sm text-gray-500">
              {product.ratingsAverage?.toFixed(1)} ({product.ratingsQuantity} reviews)
            </span>
          </div>

          {/* Price */}
          <div className="flex items-baseline gap-3 mb-3">
            <span className="text-3xl font-bold text-gray-900">
              {formatPrice(product.priceAfterDiscount ?? product.price)}
            </span>
            {product.priceAfterDiscount && (
              <>
                <span className="text-lg text-gray-400 line-through">{formatPrice(product.price)}</span>
                <span className="bg-red-100 text-red-600 text-sm font-bold px-2.5 py-0.5 rounded-full">-{discount}%</span>
              </>
            )}
          </div>

          {/* Stock */}
          <div className="flex items-center gap-2 mb-4">
            <Package className="w-4 h-4 text-green-600" />
            {product.quantity > 0
              ? <span className="text-sm text-green-600 font-semibold">● In Stock</span>
              : <span className="text-sm text-red-500 font-semibold">Out of Stock</span>
            }
          </div>

          <p className="text-gray-600 text-sm leading-relaxed mb-5">{product.description}</p>

          <hr className="border-gray-100 mb-5" />

          {/* Quantity selector */}
          <div className="mb-5">
            <p className="text-sm font-semibold text-gray-700 mb-2">Quantity</p>
            <div className="flex items-center gap-4">
              <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="px-4 py-2 text-gray-600 hover:bg-gray-100 transition-colors text-lg font-bold"
                >
                  −
                </button>
                <span className="px-5 py-2 text-gray-900 font-semibold border-x border-gray-200">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity((q) => Math.min(product.quantity, q + 1))}
                  className="px-4 py-2 text-gray-600 hover:bg-gray-100 transition-colors text-lg font-bold"
                >
                  +
                </button>
              </div>
              <span className="text-sm text-gray-400">{product.quantity} available</span>
            </div>
          </div>

          {/* Total price */}
          <div className="flex items-center justify-between mb-5">
            <span className="text-sm text-gray-500">Total Price:</span>
            <span className="text-xl font-bold text-green-600">{formatPrice(totalPrice)}</span>
          </div>

          {/* Action buttons */}
          {!token ? (
            <div className="bg-green-50 border border-green-200 rounded-xl p-4 text-center">
              <p className="text-sm text-gray-600 mb-3">Sign in to add to cart or wishlist</p>
              <Link href="/login" className="inline-block bg-green-600 hover:bg-green-700 text-white font-semibold px-6 py-2.5 rounded-xl text-sm transition-colors">
                Sign In
              </Link>
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              {/* Add to Cart + Buy Now */}
              <div className="flex gap-3">
                <button
                  onClick={handleAddToCart}
                  disabled={cartLoading || product.quantity === 0}
                  className={`flex-1 flex items-center justify-center gap-2 font-semibold py-3.5 rounded-xl transition-all text-sm ${
                    cartDone
                      ? "bg-green-700 text-white"
                      : product.quantity === 0
                      ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                      : "bg-green-600 hover:bg-green-700 text-white"
                  }`}
                >
                  <ShoppingCart className="w-5 h-5" />
                  {cartLoading ? "Adding..." : cartDone ? "✓ Added!" : "Add to Cart"}
                </button>

                <button
                  onClick={handleAddToCart}
                  disabled={cartLoading || product.quantity === 0}
                  className="flex-1 flex items-center justify-center gap-2 font-semibold py-3.5 rounded-xl bg-gray-900 hover:bg-gray-800 text-white text-sm transition-all"
                >
                  <Zap className="w-5 h-5" />
                  Buy Now
                </button>
              </div>

              {/* Add to Wishlist full width */}
              <button
                onClick={handleWishlist}
                disabled={wishLoading}
                className={`w-full flex items-center justify-center gap-2 font-semibold py-3.5 rounded-xl border-2 transition-all text-sm ${
                  inWishlist
                    ? "border-red-400 bg-red-50 text-red-500"
                    : "border-gray-200 text-gray-600 hover:border-red-300 hover:text-red-400"
                }`}
              >
                <Heart className={`w-5 h-5 ${inWishlist ? "fill-current" : ""}`} />
                {inWishlist ? "In Wishlist" : "Add to Wishlist"}
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Trust badges */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 grid grid-cols-3 gap-4 mb-10 text-center">
        {[
          { icon: Truck, title: "Free Delivery", sub: "Orders over 550" },
          { icon: RotateCcw, title: "30 Days Return", sub: "Money back" },
          { icon: ShieldCheck, title: "Secure Payment", sub: "100% Protected" },
        ].map(({ icon: Icon, title, sub }) => (
          <div key={title} className="flex flex-col items-center gap-2">
            <div className="bg-green-50 p-3 rounded-full">
              <Icon className="w-5 h-5 text-green-600" />
            </div>
            <p className="font-semibold text-gray-800 text-sm">{title}</p>
            <p className="text-xs text-gray-400">{sub}</p>
          </div>
        ))}
      </div>

      {/* Related products */}
      {related.length > 0 && (
        <section>
          <h2 className="text-xl font-bold text-gray-900 mb-6">
            You May Also <span className="text-green-600">Like</span>
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">
            {related.map((p) => <ProductCard key={p._id} product={p} />)}
          </div>
        </section>
      )}
    </div>
  );
}