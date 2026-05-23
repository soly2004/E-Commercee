
import { Brand } from "@/interfaces/brands.interface";
import { category } from "@/interfaces/categories.interface";
import { listingResponse } from "@/interfaces/listing.api.interface";
import { Product } from "@/interfaces/products.interface";

 export type CategoriesResponse=listingResponse<category>
 export type ProductsResponse=listingResponse<Product>
 export type BrandsResponse=listingResponse<Brand>