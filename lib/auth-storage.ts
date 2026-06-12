// lib/auth-storage.ts
const TOKEN_KEY = "studysync_token";
const USER_KEY = "studysync_user";

export type AuthUser = {
  _id: string;
  name: string;
  email: string;
  xp?: number;
  reputation?: number;
  level?: number;
};

export function saveAuth(token: string, user: AuthUser) {
  if (typeof window === "undefined") return;
  localStorage.setItem(TOKEN_KEY, token);
  localStorage.setItem(USER_KEY, JSON.stringify(user));
}

export function loadAuth():
  | { token: string | null; user: AuthUser | null }
  | null {
  if (typeof window === "undefined") return null;
  const token = localStorage.getItem(TOKEN_KEY);
  const userRaw = localStorage.getItem(USER_KEY);
  const user = userRaw ? (JSON.parse(userRaw) as AuthUser) : null;
  return { token, user };
}

export function clearAuth() {
  if (typeof window === "undefined") return;
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
}