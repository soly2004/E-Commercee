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
import { Button } from '@/components/ui/button'
import { formatPrice } from '@/lib/formatter'
import { getProducts } from '@/services/products.service'
import { ProductsResponse } from '@/types/response.type'
import { Eye, Heart, Plus, RefreshCw, Star } from 'lucide-react'
import Image from 'next/image'
import React from 'react'

export default async function Products() {
  const products: ProductsResponse = await getProducts()

  return (
    <div>
      <section className='py-12'>
        <div className="container mx-auto">
          <SectionTitle title='featured products' />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-8 relative">
            {products?.data?.map(product => (
              <div className='col-span-1 relative group border border-gray-200 shadow rounded-lg hover:shadow-lg shadow-gray-200 bg-white flex flex-col transition-transform hover:scale-104' key={product._id}>
                 <Button className='absolute right-4 bottom-8 h-10 w-10 rounded-full bg-green-600 text-white p-0 flex items-center justify-center hover:bg-emerald-700 transition-transform hover:scale-110'> 
                    <Plus strokeWidth={2} className='w-25 h-25'/> 
                  </Button>
                <div className="relative overflow-hidden p-4">
                  <Image 
                    src={product.imageCover} 
                    alt={product.title} 
                    width={180} 
                    height={190} 
                    className='mx-auto mb-4 object-contain' 
                  />
                  
                  {product.priceAfterDiscount && (
                    <span className="absolute top-3 left-3 bg-red-600 text-white text-xs font-bold px-2 py-1 rounded-sm z-10">
                      -{Math.round(((product.price - product.priceAfterDiscount) / product.price) * 100)}%
                    </span>
                  )}

                  <div className="absolute top-4 right-2 flex flex-col gap-2 z-20">
                    <button className="bg-white p-2 rounded-full border border-gray-100 shadow-sm hover:bg-emerald-500 hover:text-white transition-colors text-gray-500">
                      <Heart size={18} />
                    </button>
                    <button className="bg-white p-2 rounded-full border border-gray-100 shadow-sm hover:bg-emerald-500 hover:text-white transition-colors text-gray-500">
                      <RefreshCw size={18} />
                    </button>
                    <button className="bg-white p-2 rounded-full border border-gray-100 shadow-sm hover:bg-emerald-500 hover:text-white transition-colors text-gray-500">
                      <Eye size={18} />
                    </button>
                  </div>

                 
                </div>

                <div className="p-4 pt-0 flex flex-col flex-grow">
                  <p className='text-gray-400 text-xs mb-1'>{product.category?.name}</p>
                  <h3 className='text-sm font-bold mb-2 truncate text-gray-700' title={product.title}>{product.title}</h3>

                  <div className="flex items-center mb-4 gap-1">
                    <div className="flex">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          className={`w-3 h-3 ${star <= Math.round(product.ratingsAverage) ? "text-yellow-400 fill-yellow-400" : "text-gray-300 fill-gray-300"}`}
                        />
                      ))}
                    </div>
                    <span className='text-xs text-gray-400'>{product.ratingsAverage} ({product.ratingsQuantity})</span>
                  </div>

                  <div className="flex items-center justify-between mt-auto">
                    <div className="flex items-center gap-2">
                      {product.priceAfterDiscount ? (
                        <>
                          <span className="text-gray-800 font-bold text-base">{formatPrice(product.priceAfterDiscount)}</span>
                          <span className="text-gray-400 line-through text-xs">{formatPrice(product.price)}</span>
                        </>
                      ) : (
                        <span className="text-gray-800 font-bold text-base">{formatPrice(product.price)}</span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}