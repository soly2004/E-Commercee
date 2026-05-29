// import SectionTitle from '@/components/shared/sectionTitle/SectionTitle'
// import { Button } from '@/components/ui/button'
// import { formatPrice } from '@/lib/formatter'
// import { getProducts } from '@/services/products.service'
// import { ProductsResponse } from '@/types/response.type'
// import { Eye, Heart, Plus, RefreshCw, Star } from 'lucide-react'
// import Image from 'next/image'
// import React from 'react'

// export default  async function Products() {
 
//  const products:ProductsResponse =await getProducts()
//  console.log(products)
//     return (
//     <div>
//        <section className='py-12'>
//        <div className="container mx-auto">
//         <SectionTitle title='featured products'/>
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-8 relative">
//            {
//             products.data.map(product=>
//             <div className='col-span-1  relative group border border-gray-200 shadow rounded-lg hover:shadow-lg shadow-gray-200' key={product._id}>

//             <div className="wrapper  ">
//                 <Image src={product.imageCover} alt={product.title} width={180} height={190} className='mx-auto mb-4' />
//                 <Button className=' absolute right-5 text-2xl bottom-5 rounded-full bg-green-600 text-white font-bold p-2 '> <Plus className='text-xl font-bold'/> </Button>
//             </div>
//             {product.priceAfterDiscount && (
//          <span className="absolute top-3 left-3 bg-red-600 text-white text-xs font-bold px-2 py-1 rounded-sm z-10">
//           -{Math.round(((product.price - product.priceAfterDiscount) / product.price) * 100)}%
//         </span>
//           )}
//           <div className="absolute top-4 right-2 flex flex-col gap-2 z-20">
  
//   <button className="bg-white p-2 rounded-full border border-gray-100 shadow-sm hover:bg-emerald-500 hover:text-white transition-colors text-gray-500 hover:shadow-md">
//     <Heart size={18} />
//   </button>
  
//   <button className="bg-white p-2 rounded-full border border-gray-100 shadow-sm hover:bg-emerald-500 hover:text-white transition-colors text-gray-500 hover:shadow-md">
//     <RefreshCw size={18} />
//   </button>
  
//   <button className="bg-white p-2 rounded-full border border-gray-100 shadow-sm hover:bg-emerald-500 hover:text-white transition-colors text-gray-500 hover:shadow-md">
//     <Eye size={18} />
//   </button>

// </div>
//             <p className=' text-gray-500 mx-3 '>{product.category.name} </p>
//              <h3 className='text-lg font-semibold mb-2 truncate mx-3 text-gray-700' title={product.title}>{product.title} </h3>

//            <div className="flex mb-2 mx-3">
//             <div className="flex mr-2">
//           {[1, 2, 3, 4, 5].map((star) => (
//           <Star
//           key={star}
//            className={`w-4 h-4 ${
//            star <= Math.round(product.ratingsAverage)
//             ? "text-yellow-400 fill-yellow-400"
//             : "text-yellow-500"  }`}  />
//             ))}
//             </div>
            
//             <span className='text-gray-500'>{product.ratingsAverage}</span>
//             <span className='text-gray-500'>({product.ratingsQuantity})</span>
//            </div>
           
//             <p className={product.priceAfterDiscount? "text-gray-500 line-through ml-2":" mx-3 text-2xl font-bold mb-4 "}>{formatPrice(product.price)}</p>
//             {product?.priceAfterDiscount && (
//                 <p className='text-green-600 mb-2 text-xl font-bold ml-2'> {formatPrice(product.priceAfterDiscount)} </p>
//             )

//             }
            
//             </div>)
//            }
//         </div>
//        </div>

//        </section>
//     </div>
//   )
// }
import SectionTitle from '@/components/shared/sectionTitle/SectionTitle'
import { formatPrice } from '@/lib/formatter'
import { getProducts } from '@/services/products.service'
import { ProductsResponse } from '@/types/response.type'
import { Star } from 'lucide-react'
import Image from 'next/image'
import React from 'react'
import AddToCartBtn from '@/components/shared/productCard/AddToCartBtn'
import WishlistBtn from '@/components/shared/productCard/WishlistBtn'
import EyeBtn from '@/components/shared/productCard/EyeBtn'
import Link from 'next/link'

export default async function Products() {
  const products: ProductsResponse = await getProducts()

  return (
    <div>
      <section className='py-12'>
        <div className="container mx-auto">
          <SectionTitle title='featured products' />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-8 relative">
            {products.data.filter(p => p && p._id).map(product => (
              <div className='col-span-1 relative group border border-gray-200 shadow rounded-lg hover:shadow-lg shadow-gray-200' key={product._id}>

                <div className="wrapper">
                  <Link href={`/products/${product._id}`}>
                    <Image src={product.imageCover} alt={product.title} width={180} height={190} className='mx-auto mb-4' />
                  </Link>
                  
                  <AddToCartBtn productId={product._id} />
                </div>

                {product.priceAfterDiscount && (
                  <span className="absolute top-3 left-3 bg-red-600 text-white text-xs font-bold px-2 py-1 rounded-sm z-10">
                    -{Math.round(((product.price - product.priceAfterDiscount) / product.price) * 100)}%
                  </span>
                )}

                <div className="absolute top-4 right-2 flex flex-col gap-2 z-20">
                  
                  <WishlistBtn productId={product._id} />

                  {/* Refresh decorative */}
                  <button className="bg-white p-2 rounded-full border border-gray-100 shadow-sm hover:bg-emerald-500 hover:text-white transition-colors text-gray-500 hover:shadow-md">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/></svg>
                  </button>

                  
                  <EyeBtn productId={product._id} />
                </div>

                <Link href={`/products/${product._id}`}>
                  <p className='text-gray-500 mx-3'>{product.category.name}</p>
                  <h3 className='text-lg font-semibold mb-2 truncate mx-3 text-gray-700' title={product.title}>
                    {product.title}
                  </h3>

                  <div className="flex mb-2 mx-3">
                    <div className="flex mr-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          className={`w-4 h-4 ${
                            star <= Math.round(product.ratingsAverage)
                              ? "text-yellow-400 fill-yellow-400"
                              : "text-yellow-500"
                          }`}
                        />
                      ))}
                    </div>
                    <span className='text-gray-500'>{product.ratingsAverage}</span>
                    <span className='text-gray-500'>({product.ratingsQuantity})</span>
                  </div>

                  <p className={product.priceAfterDiscount ? "text-gray-500 line-through ml-2" : "mx-3 text-2xl font-bold mb-4"}>
                    {formatPrice(product.price)}
                  </p>
                  {product?.priceAfterDiscount && (
                    <p className='text-green-600 mb-2 text-xl font-bold ml-2'>
                      {formatPrice(product.priceAfterDiscount)}
                    </p>
                  )}
                </Link>

              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}