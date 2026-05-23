

import Categories from "@/components/home/categories/Categories";
import MainSlider from "@/components/home/MainSlider";
import Products from "@/components/home/products/Products";
import SaleCards from "@/components/home/saleCards/SaleCards";


export default function HomePage() {
  return (
    <div>

      <MainSlider/>
      <Categories/>
      <SaleCards/>
      <Products/>
    </div>
   
  );
}
