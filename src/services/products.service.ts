 export async function getProducts(){
    try {
        const response=await fetch("https://ecommerce.routemisr.com/api/v1/products");
        if(!response.ok){
          throw new Error(response.statusText+"error occurred in fetching products");
        }
        const data=await response.json()
        return data;
    } catch (error) {
        return(error)
    }
}