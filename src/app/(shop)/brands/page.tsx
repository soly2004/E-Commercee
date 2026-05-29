import Image from "next/image";
import Link from "next/link";
import { Tags } from "lucide-react";
import { getBrands } from "@/services/brands.service";
import { Brand } from "@/interfaces/brands.interface";

export default async function BrandsPage() {
  const brandsData = await getBrands();
  const brands: Brand[] = brandsData.data || [];

  return (
    <div>
      {/* Purple Hero Section */}
      <div className="bg-gradient-to-r from-purple-600 to-purple-400 py-12 px-4 mb-10">
        <div className="container mx-auto">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-purple-200 text-sm mb-6">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-white font-medium">Brands</span>
          </div>

          {/* Title */}
          <div className="flex items-center gap-4">
            <div className="bg-purple-500/50 p-4 rounded-2xl">
              <Tags className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-4xl font-bold text-white">Top Brands</h1>
              <p className="text-purple-200 mt-1">
                Shop from your favorite brands
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Brands Grid */}
      <div className="container mx-auto px-4 pb-10">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-5">
          {brands.map((brand) => (
            <Link
              key={brand._id}
              href={`/brands/${brand._id}`}
              className="group bg-white border border-gray-200 rounded-2xl p-5 flex flex-col items-center gap-3 shadow-sm hover:shadow-md hover:border-green-400 transition-all"
            >
              <div className="relative w-24 h-24 rounded-xl overflow-hidden bg-gray-50">
                <Image
                  src={brand.image}
                  alt={brand.name}
                  fill
                  className="object-contain p-2 group-hover:scale-105 transition-transform"
                  sizes="96px"
                />
              </div>
              <p className="text-sm font-semibold text-gray-700 text-center group-hover:text-green-600 transition-colors">
                {brand.name}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}