export async function getLoggedUserWishlist(token: string) {
  try {
    const response = await fetch("https://ecommerce.routemisr.com/api/v1/wishlist", {
      headers: { token },
      cache: "no-store",
    });
    if (!response.ok) {
      throw new Error(response.statusText + "error occurred");
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.log(error);
    return error;
  }
}

export async function addProductToWishlist(productId: string, token: string) {
  try {
    const response = await fetch("https://ecommerce.routemisr.com/api/v1/wishlist", {
      method: "POST",
      headers: { "Content-Type": "application/json", token },
      body: JSON.stringify({ productId }),
    });
    if (!response.ok) {
      throw new Error(response.statusText + "error occurred");
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.log(error);
    return error;
  }
}

export async function removeProductFromWishlist(productId: string, token: string) {
  try {
    const response = await fetch(`https://ecommerce.routemisr.com/api/v1/wishlist/${productId}`, {
      method: "DELETE",
      headers: { token },
    });
    if (!response.ok) {
      throw new Error(response.statusText + "error occurred");
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.log(error);
    return error;
  }
}
