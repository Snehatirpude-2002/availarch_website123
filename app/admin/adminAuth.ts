export const ADMIN_AUTH_KEY = "availarch_admin_logged_in";

export function isAdminLoggedIn() {
  if (typeof window === "undefined") {
    return false;
  }

  return localStorage.getItem(ADMIN_AUTH_KEY) === "true";
}

export function adminLogin() {
  localStorage.setItem(ADMIN_AUTH_KEY, "true");
}

export function adminLogout() {
  localStorage.removeItem(ADMIN_AUTH_KEY);
}