import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { getBrandById } from "@/services/brands.service";
import { getProducts } from "@/services/products.service";
import { Brand } from "@/interfaces/brands.interface";
import { Product } from "@/interfaces/products.interface";
import SectionTitle from "@/components/shared/sectionTitle/SectionTitle";
import ProductCard from "@/components/shared/productCard/ProductCard";

interface Props {
  params: { brandId: string };
}

export default async function BrandDetailPage({ params }: Props) {
  const [brandData, productsData] = await Promise.all([
    getBrandById(params.brandId),
    getProducts(),
  ]);
  const brand: Brand = brandData.data;
  const allProducts: Product[] = productsData.data || [];
  const brandProducts = allProducts.filter((p) => p.brand?._id === params.brandId);

  return (
    <div className="container mx-auto px-4 py-10">
      <Link href="/brands" className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-green-600 mb-6">
        <ArrowLeft className="w-4 h-4" /> Back to Brands
      </Link>
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-8 flex flex-col sm:flex-row items-center gap-6 mb-10">
        <div className="relative w-28 h-28 rounded-2xl overflow-hidden bg-gray-50 border border-gray-100 flex-shrink-0">
          <Image src={brand.image} alt={brand.name} fill className="object-contain p-3" sizes="112px" />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-gray-900">{brand.name}</h1>
          <p className="text-gray-500 mt-1 text-sm">{brandProducts.length} products available</p>
        </div>
      </div>
      {brandProducts.length > 0 ? (
        <>
          <SectionTitle title={`${brand.name} Products`} />
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5 mt-6">
            {brandProducts.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        </>
      ) : (
        <div className="text-center py-20">
          <p className="text-5xl mb-4">📦</p>
          <p className="text-xl font-semibold text-gray-700">No products found for this brand</p>
        </div>
      )}
    </div>
  );
}
