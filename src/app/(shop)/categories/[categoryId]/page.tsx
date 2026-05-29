import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { getCategories } from "@/services/categories.service";
import { getProducts } from "@/services/products.service";
import { category } from "@/interfaces/categories.interface";
import { Product } from "@/interfaces/products.interface";
import SectionTitle from "@/components/shared/sectionTitle/SectionTitle";
import ProductCard from "@/components/shared/productCard/ProductCard";

interface Props {
  params: { categoryId: string };
}

export default async function CategoryDetailPage({ params }: Props) {
  const [categoriesData, productsData] = await Promise.all([
    getCategories(),
    getProducts(),
  ]);
  const categories: category[] = categoriesData.data || [];
  const cat = categories.find((c) => c._id === params.categoryId);
  const allProducts: Product[] = productsData.data || [];
  const catProducts = allProducts.filter((p) => p.category?._id === params.categoryId);

  if (!cat) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <p className="text-5xl mb-4">😕</p>
        <p className="text-xl font-bold">Category not found</p>
        <Link href="/categories" className="text-green-600 mt-4 inline-block hover:underline">← Back</Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-10">
      <Link href="/categories" className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-green-600 mb-6">
        <ArrowLeft className="w-4 h-4" /> Back to Categories
      </Link>
      <div className="relative h-52 rounded-2xl overflow-hidden mb-10">
        <Image src={cat.image} alt={cat.name} fill className="object-cover" sizes="100vw" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/20 flex items-center px-8">
          <div>
            <h1 className="text-4xl font-bold text-white">{cat.name}</h1>
            <p className="text-green-300 mt-2 text-sm">{catProducts.length} products found</p>
          </div>
        </div>
      </div>
      {catProducts.length > 0 ? (
        <>
          <SectionTitle title={`${cat.name} Products`} />
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5 mt-6">
            {catProducts.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        </>
      ) : (
        <div className="text-center py-20">
          <p className="text-5xl mb-4">📦</p>
          <p className="text-xl font-semibold text-gray-700">No products in this category yet</p>
        </div>
      )}
    </div>
  );
}
