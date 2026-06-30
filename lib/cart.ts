import { getAuthToken } from "./auth";

const GUEST_ID_KEY = "guest_id";

export type AddToCartPayload = {
  guest_id: string;
  product_id: string;
  quantity: string;
};

export type CartProduct = {
  name: string;
  slug: string;
  mainImage: string;
  currency: string;
  price: number;
  sellingPrice: number;
  stock: number;
  stockStatus: string;
};

export type CartItem = {
  product_id: string;
  quantity: number;
  product: CartProduct | null;
  itemTotal: number;
  priceTotal: number;
};

export type CartSummary = {
  items_total: number;
  price_total: number;
  discount: number;
  grandTotal: number;
  handling_charge?: number;
  delivery_charge?: number;
  delivery_waived?: boolean;
  small_cart_charge?: number;
};

export type CartListData = {
  guest_id?: string;
  items: CartItem[];
  totalItems: number;
  summary: CartSummary;
};

export type CartApiResponse = {
  success: boolean;
  code: number;
  message: string;
  data?: CartListData & {
    guest_created?: boolean;
    product_id?: string;
    quantity?: number;
    product?: CartProduct;
    itemTotal?: number;
    priceTotal?: number;
  };
};

export type CartListResponse = {
  success: boolean;
  code: number;
  message: string;
  data?: CartListData;
};

export function getGuestId(): string {
  if (typeof window === "undefined") return "";
  return localStorage.getItem(GUEST_ID_KEY) || "";
}

export function saveGuestId(guestId: string) {
  if (typeof window === "undefined" || !guestId) return;
  localStorage.setItem(GUEST_ID_KEY, guestId);
}

const emptyCartData = (): CartListData => ({
  items: [],
  totalItems: 0,
  summary: {
    items_total: 0,
    price_total: 0,
    discount: 0,
    grandTotal: 0,
  },
});

export async function addToCart(
  productId: string,
  quantity = "1"
): Promise<CartApiResponse> {
  const payload: AddToCartPayload = {
    guest_id: getGuestId(),
    product_id: productId,
    quantity,
  };

  const response = await fetch("/api/public/cart", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  const json = (await response.json()) as CartApiResponse;

  if (!response.ok) {
    throw Object.assign(new Error(json.message || "Unable to add to cart"), {
      status: response.status,
      payload: json,
    });
  }

  if (json.data?.guest_id) {
    saveGuestId(json.data.guest_id);
  }

  return json;
}

export async function setCartQuantity(
  productId: string,
  quantity: string
): Promise<CartApiResponse> {
  const payload = {
    guest_id: getGuestId(),
    quantity,
  };

  const response = await fetch(`/api/public/cart/${productId}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  const json = (await response.json()) as CartApiResponse;

  if (!response.ok) {
    throw Object.assign(
      new Error(json.message || "Unable to update cart quantity"),
      {
        status: response.status,
        payload: json,
      }
    );
  }

  if (json.data?.guest_id) {
    saveGuestId(json.data.guest_id);
  }

  return json;
}

export async function removeFromCart(
  productId: string
): Promise<CartApiResponse> {
  const payload = {
    guest_id: getGuestId(),
  };

  const response = await fetch(`/api/public/cart/${productId}`, {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  const json = (await response.json()) as CartApiResponse;

  if (!response.ok) {
    throw Object.assign(
      new Error(json.message || "Unable to remove cart item"),
      {
        status: response.status,
        payload: json,
      }
    );
  }

  return json;
}

export async function changeCartItemQuantity(
  productId: string,
  currentQuantity: number,
  delta: 1 | -1
): Promise<CartApiResponse> {
  if (delta === 1) {
    return addToCart(productId, "1");
  }

  const nextQuantity = currentQuantity - 1;

  if (nextQuantity <= 0) {
    return removeFromCart(productId);
  }

  return setCartQuantity(productId, String(nextQuantity));
}

export async function fetchCart(): Promise<CartListResponse> {
  const guestId = getGuestId();
  const token = getAuthToken();

  if (!guestId && !token) {
    return {
      success: true,
      code: 200,
      message: "Cart list fetched successfully",
      data: emptyCartData(),
    };
  }

  const url = guestId
    ? `/api/cart?guest_id=${encodeURIComponent(guestId)}`
    : "/api/cart";

  const response = await fetch(url, {
    method: "GET",
    headers: {
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    cache: "no-store",
  });

  const json = (await response.json()) as CartListResponse;

  if (!response.ok) {
    throw Object.assign(new Error(json.message || "Unable to fetch cart"), {
      status: response.status,
      payload: json,
    });
  }

  if (json.data?.guest_id) {
    saveGuestId(json.data.guest_id);
  }

  return json;
}

export function openLoginModal() {
  const loginModal = document.getElementById("loginModal");
  if (!loginModal || !window.bootstrap?.Modal) return;

  const Modal = window.bootstrap.Modal;
  const instance = Modal.getOrCreateInstance(loginModal);
  instance.show();
}
