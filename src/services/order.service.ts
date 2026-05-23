interface ShippingAddress {
  details: string;
  phone: string;
  city: string;
}

export async function createCashOrder(cartId: string, shippingAddress: ShippingAddress, token: string) {
  try {
    const response = await fetch(`https://ecommerce.routemisr.com/api/v1/orders/${cartId}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", token },
      body: JSON.stringify({ shippingAddress }),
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

export async function createOnlineOrder(cartId: string, shippingAddress: ShippingAddress, token: string) {
  try {
    const response = await fetch(
      `https://ecommerce.routemisr.com/api/v1/orders/checkout-session/${cartId}?url=${window.location.origin}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json", token },
        body: JSON.stringify({ shippingAddress }),
      }
    );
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
