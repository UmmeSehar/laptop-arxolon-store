/* ------------------------------------------------------------------ */
/* Arxolon Store — data access layer                                   */
/*                                                                     */
/* Everything persists in localStorage today. Every function below is  */
/* the single place that touches storage, so swapping to a real server */
/* (REST/GraphQL/Youbase) later only means re-implementing this file — */
/* no page or component needs to change.                              */
/* ------------------------------------------------------------------ */

import {
  DEFAULT_SETTINGS,
  SEED_MESSAGES,
  SEED_PRODUCTS,
} from "../data/seed";
import type {
  CustomerInfo,
  Message,
  Order,
  OrderItem,
  OrderStatus,
  PaymentMethod,
  Product,
  PublicUser,
  Settings,
  User,
} from "../types";
import { makeId } from "../lib/format";

const K = {
  seed: "arxolon:seeded:v1",
  products: "arxolon:products",
  orders: "arxolon:orders",
  users: "arxolon:users",
  messages: "arxolon:messages",
  settings: "arxolon:settings",
  reset: "arxolon:reset-codes",
} as const;

const ADMIN_SESSION_KEY = "arxolon:admin-unlocked";

/* --------------------------- storage helpers ----------------------- */

function read<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (raw === null) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function write<T>(key: string, value: T): void {
  localStorage.setItem(key, JSON.stringify(value));
}

/* ------------------------------- seed ------------------------------ */

export function ensureSeed(): void {
  if (!localStorage.getItem(K.seed)) {
    write(K.products, SEED_PRODUCTS);
    write(K.messages, SEED_MESSAGES);
    localStorage.setItem(K.seed, "1");
  }
  if (!localStorage.getItem(K.settings)) {
    write(K.settings, DEFAULT_SETTINGS);
  }
  if (!localStorage.getItem(K.products)) {
    write(K.products, SEED_PRODUCTS);
  }
}

ensureSeed();

/* ------------------------------ settings --------------------------- */

export function getSettings(): Settings {
  return { ...DEFAULT_SETTINGS, ...read<Partial<Settings>>(K.settings, {}) };
}

export function saveSettings(next: Settings): void {
  write(K.settings, next);
}

/* ----------------------------- products ---------------------------- */

export function listProducts(): Product[] {
  return read<Product[]>(K.products, []).sort((a, b) => b.createdAt - a.createdAt);
}

export function getProduct(id: string): Product | undefined {
  return read<Product[]>(K.products, []).find((p) => p.id === id);
}

export function saveProduct(
  input: Omit<Product, "createdAt" | "updatedAt"> & { id?: string }
): Product {
  const all = read<Product[]>(K.products, []);
  const now = Date.now();
  const existingIndex = input.id ? all.findIndex((p) => p.id === input.id) : -1;

  if (existingIndex >= 0) {
    const updated: Product = {
      ...all[existingIndex],
      ...input,
      id: all[existingIndex].id,
      updatedAt: now,
    };
    all[existingIndex] = updated;
    write(K.products, all);
    return updated;
  }

  const created: Product = {
    ...input,
    id: input.id || makeId("prod"),
    createdAt: now,
    updatedAt: now,
  };
  write(K.products, [created, ...all]);
  return created;
}

export function deleteProduct(id: string): void {
  write(
    K.products,
    read<Product[]>(K.products, []).filter((p) => p.id !== id)
  );
}

export function listBrands(): string[] {
  return Array.from(new Set(listProducts().map((p) => p.brand))).sort();
}

export function listCategories(): string[] {
  return Array.from(new Set(listProducts().map((p) => p.category))).sort();
}

/* ------------------------------ orders ----------------------------- */

export interface PlaceOrderInput {
  items: OrderItem[];
  customer: CustomerInfo;
  paymentMethod: PaymentMethod;
  notes?: string;
}

export type PlaceOrderResult =
  | { ok: true; order: Order }
  | { ok: false; error: string };

export function placeOrder(input: PlaceOrderInput): PlaceOrderResult {
  if (!input.items.length) return { ok: false, error: "Your cart is empty." };
  if (!input.customer.name || !input.customer.phone || !input.customer.address)
    return { ok: false, error: "Please fill in all required fields." };

  const settings = getSettings();
  const products = read<Product[]>(K.products, []);

  // Validate & capture stock
  for (const item of input.items) {
    const prod = products.find((p) => p.id === item.productId);
    if (!prod) return { ok: false, error: `"${item.name}" is no longer available.` };
    if (prod.stock < item.qty)
      return {
        ok: false,
        error: `Only ${prod.stock} unit(s) of "${prod.name}" left in stock.`,
      };
  }

  const subtotal = input.items.reduce((sum, i) => sum + i.salePrice * i.qty, 0);
  const deliveryFee =
    subtotal >= settings.freeDeliveryOver ? 0 : settings.deliveryFee;

  const now = Date.now();
  const order: Order = {
    id: `ARX-${now.toString(36).toUpperCase()}`,
    items: input.items,
    subtotal,
    deliveryFee,
    total: subtotal + deliveryFee,
    customer: input.customer,
    paymentMethod: input.paymentMethod,
    status: "Pending",
    notes: input.notes,
    createdAt: now,
    updatedAt: now,
  };

  // Decrement stock
  const nextProducts = products.map((p) => {
    const item = input.items.find((i) => i.productId === p.id);
    return item ? { ...p, stock: Math.max(0, p.stock - item.qty) } : p;
  });
  write(K.products, nextProducts);

  write(K.orders, [order, ...read<Order[]>(K.orders, [])]);
  return { ok: true, order };
}

export function listOrders(): Order[] {
  return read<Order[]>(K.orders, []).sort((a, b) => b.createdAt - a.createdAt);
}

export function getOrder(id: string): Order | undefined {
  return read<Order[]>(K.orders, []).find((o) => o.id === id);
}

export function listOrdersByEmail(email: string): Order[] {
  const normalized = email.trim().toLowerCase();
  return listOrders().filter(
    (o) => o.customer.email.trim().toLowerCase() === normalized
  );
}

export function updateOrderStatus(id: string, status: OrderStatus): Order | undefined {
  const all = read<Order[]>(K.orders, []);
  const idx = all.findIndex((o) => o.id === id);
  if (idx < 0) return undefined;
  all[idx] = { ...all[idx], status, updatedAt: Date.now() };
  write(K.orders, all);
  return all[idx];
}

export function deleteOrder(id: string): void {
  write(
    K.orders,
    read<Order[]>(K.orders, []).filter((o) => o.id !== id)
  );
}

/* ------------------------------ users ------------------------------ */

async function hashPassword(password: string): Promise<string> {
  try {
    if (globalThis.crypto?.subtle) {
      const data = new TextEncoder().encode(`arxolon::${password}`);
      const digest = await crypto.subtle.digest("SHA-256", data);
      return Array.from(new Uint8Array(digest))
        .map((b) => b.toString(16).padStart(2, "0"))
        .join("");
    }
  } catch {
    /* fall through */
  }
  // Fallback (non-secure contexts): deterministic FNV-1a style hash
  let h = 2166136261;
  const salted = `arxolon::${password}`;
  for (let i = 0; i < salted.length; i++) {
    h ^= salted.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return `fnv-${(h >>> 0).toString(16)}`;
}

function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

export type AuthResult =
  | { ok: true; user: PublicUser }
  | { ok: false; error: string };

export async function registerUser(input: {
  name: string;
  email: string;
  phone: string;
  password: string;
}): Promise<AuthResult> {
  const email = normalizeEmail(input.email);
  if (!input.name.trim()) return { ok: false, error: "Please enter your name." };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    return { ok: false, error: "Please enter a valid email address." };
  if (!/^[+\d][\d\s-]{7,}$/.test(input.phone.trim()))
    return { ok: false, error: "Please enter a valid phone number." };
  if (input.password.length < 6)
    return { ok: false, error: "Password must be at least 6 characters." };

  const users = read<User[]>(K.users, []);
  if (users.some((u) => u.email === email))
    return { ok: false, error: "An account with this email already exists." };

  const user: User = {
    id: makeId("user"),
    name: input.name.trim(),
    email,
    phone: input.phone.trim(),
    passwordHash: await hashPassword(input.password),
    createdAt: Date.now(),
  };
  write(K.users, [...users, user]);
  return { ok: true, user: toPublic(user) };
}

export async function loginUser(
  email: string,
  password: string
): Promise<AuthResult> {
  const users = read<User[]>(K.users, []);
  const user = users.find((u) => u.email === normalizeEmail(email));
  if (!user) return { ok: false, error: "No account found with this email." };
  const hash = await hashPassword(password);
  if (user.passwordHash !== hash)
    return { ok: false, error: "Incorrect password. Please try again." };
  return { ok: true, user: toPublic(user) };
}

function toPublic(user: User): PublicUser {
  const { passwordHash: _ph, createdAt: _ca, ...pub } = user;
  return pub;
}

/* --------------------- password reset (demo OTP) ------------------- */

interface ResetCode {
  code: string;
  expires: number;
}

/**
 * In a production store this would email a code to the customer.
 * With no mail service connected, the code is returned to the UI and
 * shown in a clearly-labelled demo notice.
 */
export function createResetCode(email: string): { ok: true; code: string } | { ok: false; error: string } {
  const users = read<User[]>(K.users, []);
  const normalized = normalizeEmail(email);
  if (!users.some((u) => u.email === normalized))
    return { ok: false, error: "No account found with this email." };

  const code = String(Math.floor(100000 + Math.random() * 900000));
  const codes = read<Record<string, ResetCode>>(K.reset, {});
  codes[normalized] = { code, expires: Date.now() + 10 * 60 * 1000 };
  write(K.reset, codes);
  return { ok: true, code };
}

export async function resetPassword(
  email: string,
  code: string,
  newPassword: string
): Promise<AuthResult> {
  const normalized = normalizeEmail(email);
  const codes = read<Record<string, ResetCode>>(K.reset, {});
  const entry = codes[normalized];
  if (!entry) return { ok: false, error: "Request a reset code first." };
  if (entry.expires < Date.now())
    return { ok: false, error: "This code has expired. Request a new one." };
  if (entry.code !== code.trim())
    return { ok: false, error: "Incorrect reset code." };
  if (newPassword.length < 6)
    return { ok: false, error: "Password must be at least 6 characters." };

  const users = read<User[]>(K.users, []);
  const idx = users.findIndex((u) => u.email === normalized);
  if (idx < 0) return { ok: false, error: "Account not found." };

  users[idx] = { ...users[idx], passwordHash: await hashPassword(newPassword) };
  write(K.users, users);
  delete codes[normalized];
  write(K.reset, codes);
  return { ok: true, user: toPublic(users[idx]) };
}

/* ----------------------------- messages ---------------------------- */

export function addMessage(
  input: Omit<Message, "id" | "read" | "createdAt">
): Message {
  const msg: Message = {
    ...input,
    email: normalizeEmail(input.email),
    id: makeId("msg"),
    read: false,
    createdAt: Date.now(),
  };
  write(K.messages, [msg, ...read<Message[]>(K.messages, [])]);
  return msg;
}

export function listMessages(): Message[] {
  return read<Message[]>(K.messages, []).sort((a, b) => b.createdAt - a.createdAt);
}

export function markMessageRead(id: string): void {
  write(
    K.messages,
    read<Message[]>(K.messages, []).map((m) =>
      m.id === id ? { ...m, read: true } : m
    )
  );
}

export function deleteMessage(id: string): void {
  write(
    K.messages,
    read<Message[]>(K.messages, []).filter((m) => m.id !== id)
  );
}

/* ------------------------------ admin ------------------------------ */

export function isAdminUnlocked(): boolean {
  try {
    return sessionStorage.getItem(ADMIN_SESSION_KEY) === "1";
  } catch {
    return false;
  }
}

export function unlockAdmin(password: string): boolean {
  if (password === getSettings().adminPassword) {
    try {
      sessionStorage.setItem(ADMIN_SESSION_KEY, "1");
    } catch {
      /* ignore */
    }
    return true;
  }
  return false;
}

export function lockAdmin(): void {
  try {
    sessionStorage.removeItem(ADMIN_SESSION_KEY);
  } catch {
    /* ignore */
  }
}

export function changeAdminPassword(oldPw: string, newPw: string): string | null {
  const settings = getSettings();
  if (oldPw !== settings.adminPassword) return "Current password is incorrect.";
  if (newPw.length < 6) return "New password must be at least 6 characters.";
  saveSettings({ ...settings, adminPassword: newPw });
  return null;
}
