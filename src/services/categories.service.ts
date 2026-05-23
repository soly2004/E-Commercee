 export async function getCategories() {
    try{
  const response=await fetch('https://ecommerce.routemisr.com/api/v1/categories');
  if(!response.ok){
    throw new Error(response.statusText+"error occurred");
  }
  const data=await response.json();
  return data

    }
    catch(error){
       console.log(error)
       return error
    }
}