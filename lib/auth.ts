const AUTH_TOKEN_KEY = "auth_token";
const AUTH_USER_KEY = "auth_user";

export type AuthUser = {
  user_id: string;
  name: string;
  email: string;
  role: string;
  status: string;
  profilePicture: string;
};

export type AuthApiResponse = {
  success: boolean;
  code: number;
  message: string;
  data?: AuthUser & {
    token?: string;
    phone?: string;
    is_new_user?: boolean;
  };
};

export function normalizePhoneDigits(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  return digits.length >= 10 ? digits.slice(-10) : digits;
}

export function toE164Phone(phone: string): string {
  const digits = normalizePhoneDigits(phone);
  return digits ? `+91${digits}` : "";
}

export function formatPhoneDisplay(phone: string): string {
  const digits = normalizePhoneDigits(phone);
  return digits ? `+91-${digits}` : "";
}

export function getAuthToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(AUTH_TOKEN_KEY);
}

export function getAuthUser(): AuthUser | null {
  if (typeof window === "undefined") return null;

  const raw = localStorage.getItem(AUTH_USER_KEY);
  if (!raw) return null;

  try {
    return JSON.parse(raw) as AuthUser;
  } catch {
    return null;
  }
}

export function saveAuthSession(data: AuthUser & { token: string }) {
  if (typeof window === "undefined") return;

  const { token, ...user } = data;
  localStorage.setItem(AUTH_TOKEN_KEY, token);
  localStorage.setItem(AUTH_USER_KEY, JSON.stringify(user));
}

export function clearAuthSession() {
  if (typeof window === "undefined") return;
  localStorage.removeItem(AUTH_TOKEN_KEY);
  localStorage.removeItem(AUTH_USER_KEY);
}

export async function sendLoginOtp(phone: string): Promise<AuthApiResponse> {
  const response = await fetch("/api/login_twilio_otp", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      phone: normalizePhoneDigits(phone),
    }),
  });

  const json = (await response.json()) as AuthApiResponse;

  if (!response.ok) {
    throw Object.assign(new Error(json.message || "Failed to send OTP"), {
      status: response.status,
      payload: json,
    });
  }

  return json;
}

export async function verifyLoginOtp(
  phone: string,
  otp: string
): Promise<AuthApiResponse> {
  const response = await fetch("/api/login_twilio_otp_verify", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      phone: toE164Phone(phone),
      otp: otp.trim(),
    }),
  });

  const json = (await response.json()) as AuthApiResponse;

  if (!response.ok) {
    throw Object.assign(new Error(json.message || "OTP verification failed"), {
      status: response.status,
      payload: json,
    });
  }

  if (json.data?.token) {
    saveAuthSession({
      user_id: json.data.user_id || "",
      name: json.data.name || "",
      email: json.data.email || "",
      role: json.data.role || "User",
      status: json.data.status || "",
      profilePicture: json.data.profilePicture || "",
      token: json.data.token,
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

export function closeBootstrapModal(modalId: string) {
  const modalElement = document.getElementById(modalId);
  if (!modalElement || !window.bootstrap?.Modal) return;

  const instance = window.bootstrap.Modal.getInstance(modalElement);
  instance?.hide();
}
