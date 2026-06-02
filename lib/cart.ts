export type AddToCartPayload = {
  product_id: string;
  quantity: string;
};

export type CartApiResponse = {
  success: boolean;
  code: number;
  message: string;
  data?: unknown;
};

export function getAuthToken(): string | null {
  if (typeof window === "undefined") return null;
  return (
    localStorage.getItem("auth_token") ||
    localStorage.getItem("token") ||
    localStorage.getItem("access_token")
  );
}

export async function addToCart(
  productId: string,
  quantity = "1"
): Promise<CartApiResponse> {
  const token = getAuthToken();

  const response = await fetch("/api/cart", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: JSON.stringify({
      product_id: productId,
      quantity,
    } satisfies AddToCartPayload),
  });

  const json = (await response.json()) as CartApiResponse;

  if (!response.ok) {
    throw Object.assign(new Error(json.message || "Unable to add to cart"), {
      status: response.status,
      payload: json,
    });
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

declare global {
  interface Window {
    bootstrap?: {
      Modal: {
        getOrCreateInstance: (element: Element) => { show: () => void };
      };
    };
  }
}
