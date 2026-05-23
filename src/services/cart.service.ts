export async function getLoggedUserCart(token: string) {
  try {
    const response = await fetch("https://ecommerce.routemisr.com/api/v1/cart", {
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

export async function addProductToCart(productId: string, token: string) {
  try {
    const response = await fetch("https://ecommerce.routemisr.com/api/v1/cart", {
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

export async function updateCartProductCount(productId: string, count: number, token: string) {
  try {
    const response = await fetch(`https://ecommerce.routemisr.com/api/v1/cart/${productId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json", token },
      body: JSON.stringify({ count }),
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

export async function removeProductFromCart(productId: string, token: string) {
  try {
    const response = await fetch(`https://ecommerce.routemisr.com/api/v1/cart/${productId}`, {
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

export async function clearUserCart(token: string) {
  try {
    const response = await fetch("https://ecommerce.routemisr.com/api/v1/cart", {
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

export async function applyCoupon(coupon: string, token: string) {
  try {
    const response = await fetch("https://ecommerce.routemisr.com/api/v1/cart/applyCoupon", {
      method: "PUT",
      headers: { "Content-Type": "application/json", token },
      body: JSON.stringify({ coupon }),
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
