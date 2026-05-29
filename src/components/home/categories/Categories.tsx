// import SectionTitle from '@/components/shared/sectionTitle/SectionTitle'
// import { getCategories } from '@/services/categories.service'
// import { CategoriesResponse } from '@/types/response.type'
// import Image from 'next/image'
// import React from 'react'

// export default  async function Categories() {


// const categories:CategoriesResponse  =await getCategories()
// console.log(categories)

//   return (
//     <div>
//       <section className='py-12'>
//         <div className="container mx-auto">
//             <div className="flex justify-between items-center">
//  <SectionTitle title="Shop By Category"/>
//  <h2 className='text-xl text-green-900'>view all categories</h2>

//             </div>
         

//             <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
//        {
//         categories?.data?.map((cat) =>(
//             <div className='mx-auto '>
//             <div className='p-6 h-40 w-50 border border-gray-100 shadow-gray-200 shadow-xl rounded-2xl flex flex-col items-center justify-center content-center'>
//             <div className="col-span-1 flex justify-center flex-col items-center" key={cat._id} >

//           <div className="relative w-24 h-24 overflow-hidden rounded-full mb-3  ">
//               <Image src={cat.image} alt={cat.name}  fill className='object-cover rounded-full ' />
//           </div>

//             <h3 className='text-lg text-center font-medium'> {cat.name}</h3>
//             </div>
//             </div>
//             </div>
//         ))
//        }

//             </div>
//         </div>
//       </section>
//     </div>
//   )
// }
import SectionTitle from '@/components/shared/sectionTitle/SectionTitle'
import { getCategories } from '@/services/categories.service'
import { CategoriesResponse } from '@/types/response.type'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

export default async function Categories() {
  const categories: CategoriesResponse = await getCategories()

  return (
    <div>
      <section className='py-12'>
        <div className="container mx-auto">
          <div className="flex justify-between items-center">
            <SectionTitle title="Shop By Category" />
            <Link href="/categories" className='text-xl text-green-900 hover:text-green-600 transition-colors'>
              view all categories
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {categories?.data?.map((cat) => (
              <Link href={`/categories/${cat._id}`} key={cat._id}>  {/* ✅ key moved here */}
                <div className='mx-auto'>
                  <div className='p-6 h-40 w-50 border border-gray-100 shadow-gray-200 shadow-xl rounded-2xl flex flex-col items-center justify-center content-center hover:shadow-md hover:border-green-300 transition-all'>
                    <div className="col-span-1 flex justify-center flex-col items-center">
                      <div className="relative w-24 h-24 overflow-hidden rounded-full mb-3">
                        <Image src={cat.image} alt={cat.name} fill className='object-cover rounded-full' />
                      </div>
                      <h3 className='text-lg text-center font-medium'>{cat.name}</h3>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}