export const API_ENDPOINTS = {
  PRODUCTS: "/products",
  CATEGORIES: "/categories",
  ORDERS: "/orders",
  USERS: "/users",
} as const;

export const QUERY_KEYS = {
  PRODUCTS: "products",
  CATEGORIES: "categories",
  ORDERS: "orders",
  USER: "user",
  AUTH: "auth",
} as const;

export const STORAGE_KEYS = {
  AUTH_TOKEN: "authToken",
  USER: "user",
  CART: "cart",
  THEME: "theme",
} as const;

export const ROUTES = {
  HOME: "/",
  LOGIN: "/login",
  REGISTER: "/register",
  CART: "/cart",
  CHECKOUT: "/checkout",
  PROFILE: "/profile",
  ORDERS: "/orders",
  ADMIN: "/admin",
} as const;

export const PIZZA_CONFIG = {
  SIZES: [
    { id: 0, name: "26 sm", price: 0 },
    { id: 1, name: "30 sm", price: 10000 },
    { id: 2, name: "40 sm", price: 20000 },
  ],
  TYPES: [
    { id: 0, name: "Yupqa" },
    { id: 1, name: "An'anaviy" },
  ],
} as const;

export const UI_CONSTANTS = {
  DEBOUNCE_DELAY: 300,
  TOAST_DURATION: 3000,
  ANIMATION_DURATION: 200,
} as const;

export const VALIDATION = {
  PASSWORD_MIN_LENGTH: 6,
  NAME_MIN_LENGTH: 2,
  EMAIL_REGEX: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  PHONE_REGEX: /^(\+998)?[\s-]?\(?[0-9]{2}\)?[\s-]?[0-9]{3}[\s-]?[0-9]{2}[\s-]?[0-9]{2}$/,
} as const;
