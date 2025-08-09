import { create } from "zustand";
import { useEffect } from "react";
import { api } from "../services/api";

const store = create((set, get) => ({
  user: null,
  token: localStorage.getItem("tweety_token") || null,
  setAuth: ({ token, user }) => {
    if (token) localStorage.setItem("tweety_token", token);
    set({ token, user });
  },
  logout: () => {
    localStorage.removeItem("tweety_token");
    set({ token: null, user: null });
  },
  signup: async ({ name, email, username, password }) => {
    const res = await api.post("/auth/signup", {
      name,
      email,
      username,
      password,
    });
    get().setAuth(res);
  },
  login: async ({ username, password }) => {
    const res = await api.post("/auth/login", { username, password });
    get().setAuth(res);
  },
}));

export const authState = {
  use: store,
};

export function useAuthInit() {
  const token = store((s) => s.token);
  useEffect(() => {
    if (!token) return;
    let cancelled = false;
    api
      .get("/auth/me")
      .then((res) => {
        if (!cancelled) store.setState({ user: res.user });
      })
      .catch(() => {
        if (!cancelled) {
          localStorage.removeItem("tweety_token");
          store.setState({ token: null, user: null });
        }
      });
    return () => {
      cancelled = true;
    };
  }, [token]);
}
