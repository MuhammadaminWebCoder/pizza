import { apiClient } from "@/lib/api/client";

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterCredentials {
  email: string;
  password: string;
  name: string;
}

export interface User {
  id: string;
  email: string;
  name: string;
  role: "user" | "admin";
}

interface StoredUser extends User {
  password: string;
  createdAt?: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}

export class AuthService {
  private static readonly USERS_PATH = "/users";
  private static readonly TOKEN_KEY = "authToken";
  private static readonly USER_KEY = "user";

  static async login(credentials: LoginCredentials): Promise<AuthResponse> {
    const users = await apiClient.get<StoredUser[]>(
      `${this.USERS_PATH}?email=${encodeURIComponent(credentials.email)}`
    );
    const user = users[0];

    if (!user || user.password !== credentials.password) {
      throw new Error("Email yoki parol noto'g'ri");
    }

    return this.persistSession(user);
  }

  static async register(credentials: RegisterCredentials): Promise<AuthResponse> {
    const normalizedEmail = credentials.email.trim().toLowerCase();
    const existingUsers = await apiClient.get<StoredUser[]>(
      `${this.USERS_PATH}?email=${encodeURIComponent(normalizedEmail)}`
    );

    if (existingUsers.length > 0) {
      throw new Error("Bu email bilan akkaunt allaqachon mavjud");
    }

    const createdUser = await apiClient.post<StoredUser>(this.USERS_PATH, {
      name: credentials.name.trim(),
      email: normalizedEmail,
      password: credentials.password,
      role: "user",
      createdAt: new Date().toISOString(),
    });

    return this.persistSession(createdUser);
  }

  static async logout(): Promise<void> {
    if (typeof window === "undefined") return;
    localStorage.removeItem(this.TOKEN_KEY);
    localStorage.removeItem(this.USER_KEY);
  }

  static async getCurrentUser(): Promise<User | null> {
    return this.getUserFromStorage();
  }

  static isAuthenticated(): boolean {
    if (typeof window === "undefined") return false;
    return Boolean(localStorage.getItem(this.TOKEN_KEY));
  }

  static getToken(): string | null {
    if (typeof window === "undefined") return null;
    return localStorage.getItem(this.TOKEN_KEY);
  }

  static getUserFromStorage(): User | null {
    if (typeof window === "undefined") return null;

    const userStr = localStorage.getItem(this.USER_KEY);
    if (!userStr) return null;

    try {
      return JSON.parse(userStr);
    } catch {
      localStorage.removeItem(this.USER_KEY);
      localStorage.removeItem(this.TOKEN_KEY);
      return null;
    }
  }

  static async forgotPassword(_email: string): Promise<void> {
    throw new Error("Parolni tiklash demo serverda yoqilmagan");
  }

  static async resetPassword(): Promise<void> {
    throw new Error("Parolni tiklash demo serverda yoqilmagan");
  }

  private static persistSession(user: StoredUser): AuthResponse {
    const publicUser: User = {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
    };
    const token = `demo-token-${user.id}-${Date.now()}`;

    if (typeof window !== "undefined") {
      localStorage.setItem(this.TOKEN_KEY, token);
      localStorage.setItem(this.USER_KEY, JSON.stringify(publicUser));
    }

    return { token, user: publicUser };
  }
}

export default AuthService;
