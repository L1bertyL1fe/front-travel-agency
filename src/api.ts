import axios from "axios";
import { makeAutoObservable } from "mobx";
import { App } from "antd";
import { useEffect, useState } from "react";

type Session = {
  token: string;
  user: { email: string; id: number; admin: boolean };
};
class Account {
  session: Session | null = JSON.parse(
    sessionStorage.getItem("session") || "null",
  );
  constructor() {
    makeAutoObservable(this);
  }
  save(data: Session | null) {
    this.session = data;
    sessionStorage.setItem("session", JSON.stringify(data));
  }
}
export const account = new Account();
export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "/api",
  timeout: 12000,
});
api.interceptors.request.use((config) => {
  if (account.session)
    config.headers.Authorization = "Bearer " + account.session.token;
  return config;
});
api.interceptors.response.use(
  (r) => r,
  (e) => {
    if (
      e.response?.status === 401 &&
      e.config.headers.Authorization &&
      !e.config.url.startsWith("/auth")
    )
      account.save(null);
    return Promise.reject(e);
  },
);
export function errorText(e: unknown) {
  return (
    (axios.isAxiosError(e) && e.response?.data?.error) ||
    "Не удалось выполнить запрос. Проверьте подключение к серверу."
  );
}
export function useTask() {
  const { message } = App.useApp();
  const [busy, set] = useState(false);
  async function run(fn: () => Promise<void>) {
    set(true);
    try {
      await fn();
    } catch (e) {
      message.error(errorText(e));
    } finally {
      set(false);
    }
  }
  return { busy, run };
}
export function useData<T>(path: string) {
  const [version, update] = useState(0);
  const [result, set] = useState<{ path: string; data?: T; error?: string }>({
    path,
  });
  useEffect(() => {
    let alive = true;
    set({ path });
    read<T>(path)
      .then((r) => {
        if (alive) set({ path, data: r.data });
      })
      .catch((e) => {
        if (alive) set({ path, error: errorText(e) });
      });
    return () => {
      alive = false;
    };
  }, [path, version]);
  return {
    ...(result.path === path ? result : {}),
    refresh: () => update((v) => v + 1),
  };
}

export const catalogOnly =
  import.meta.env.MODE === "pages" && !import.meta.env.VITE_API_URL;
async function read<T>(path: string) {
  if (!catalogOnly) return api.get<T>(path);
  const { default: tours } = await import("./public-tours.json");
  if (path === "/tours") return { data: tours as T };
  const tour = tours.find((t) => path === "/tours/" + t.id);
  if (!tour) throw Error("Тур не найден");
  return { data: { ...tour, reviews: [] } as T };
}
