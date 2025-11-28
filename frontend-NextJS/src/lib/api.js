export const API_URL = "http://localhost:4000";


function isBrowser() {
  return typeof window !== "undefined";
}

export function getAuthToken() {
  if (!isBrowser()) return null;
  return localStorage.getItem("auth_token");
}

export function saveAuth(token, user) {
  if (!isBrowser()) return;
  localStorage.setItem("auth_token", token);
  localStorage.setItem("auth_user", JSON.stringify(user));
}

export function getUser() {
  if (!isBrowser()) return null;
  const u = localStorage.getItem("auth_user");
  return u ? JSON.parse(u) : null;
}

export function clearAuth() {
  if (!isBrowser()) return;
  localStorage.removeItem("auth_token");
  localStorage.removeItem("auth_user");
}
