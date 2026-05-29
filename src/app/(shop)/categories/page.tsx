import Image from "next/image";
import Link from "next/link";
import { getCategories } from "@/services/categories.service";
import { category } from "@/interfaces/categories.interface";
import SectionTitle from "@/components/shared/sectionTitle/SectionTitle";

export default async function CategoriesPage() {
  const data = await getCategories();
  const categories: category[] = data.data || [];

  return (
    <div className="container mx-auto px-4 py-10">
      <SectionTitle title="All Categories" />
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6 mt-8">
        {categories.map((cat) => (
          <Link
            key={cat._id}
            href={`/categories/${cat._id}`}
            className="group relative overflow-hidden rounded-2xl aspect-square shadow-sm hover:shadow-lg transition-all"
          >
            <Image
              src={cat.image}
              alt={cat.name}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-500"
              sizes="(max-width:640px) 50vw, 25vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-4">
              <h3 className="text-white font-bold text-lg">{cat.name}</h3>
              <p className="text-green-300 text-xs font-medium mt-1 opacity-0 group-hover:opacity-100 transition-opacity">
                Shop now →
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
