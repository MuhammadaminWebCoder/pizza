"use client";

import React, { useState } from "react";
import { useAuth } from "@/lib/hooks";
import { isValidEmail } from "@/lib/utils";
import ButtonUI from "@/ui/ButtonUI";
import Link from "next/link";
import { Loader2 } from "lucide-react";

const LoginPage = () => {
  const [email, setEmail] = useState("demo@pizza.uz");
  const [password, setPassword] = useState("123456");
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});

  const { login, isLoggingIn } = useAuth();

  const validateForm = () => {
    const newErrors: { email?: string; password?: string } = {};

    if (!email.trim()) {
      newErrors.email = "Email kiriting";
    } else if (!isValidEmail(email)) {
      newErrors.email = "Email formati noto'g'ri";
    }

    if (!password) {
      newErrors.password = "Parol kiriting";
    } else if (password.length < 6) {
      newErrors.password = "Parol kamida 6 ta belgidan iborat bo'lishi kerak";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (validateForm()) {
      login({ email: email.trim().toLowerCase(), password });
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-10">
      <div className="w-full max-w-md rounded-3xl bg-white p-8 shadow-2xl shadow-orange-950/10">
        <Link href="/" className="mb-8 inline-block text-sm font-bold text-[#FE5F1E]">
          Menyuga qaytish
        </Link>

        <div className="mb-8">
          <h1 className="text-3xl font-black text-neutral-950">Akkauntga kirish</h1>
          <p className="mt-2 text-sm text-neutral-500">
            Demo: <b>demo@pizza.uz</b> / <b>123456</b>
          </p>
        </div>

        <form className="space-y-5" onSubmit={handleSubmit}>
          <div>
            <label htmlFor="email" className="mb-2 block text-sm font-bold text-neutral-700">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={`h-12 w-full rounded-xl border px-4 text-neutral-950 outline-none transition focus:border-[#FE5F1E] focus:ring-4 focus:ring-orange-100 ${
                errors.email ? "border-red-300" : "border-neutral-200"
              }`}
              placeholder="email@example.com"
            />
            {errors.email && <p className="mt-2 text-sm font-medium text-red-600">{errors.email}</p>}
          </div>

          <div>
            <label htmlFor="password" className="mb-2 block text-sm font-bold text-neutral-700">
              Parol
            </label>
            <input
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={`h-12 w-full rounded-xl border px-4 text-neutral-950 outline-none transition focus:border-[#FE5F1E] focus:ring-4 focus:ring-orange-100 ${
                errors.password ? "border-red-300" : "border-neutral-200"
              }`}
              placeholder="Kamida 6 ta belgi"
            />
            {errors.password && (
              <p className="mt-2 text-sm font-medium text-red-600">{errors.password}</p>
            )}
          </div>

          <ButtonUI type="submit" bgColor size="lg" extraClass="w-full" disabled={isLoggingIn}>
            {isLoggingIn && <Loader2 className="h-5 w-5 animate-spin" />}
            {isLoggingIn ? "Tekshirilmoqda..." : "Kirish"}
          </ButtonUI>
        </form>

        <p className="mt-6 text-center text-sm text-neutral-500">
          Akkauntingiz yo'qmi?{" "}
          <Link href="/register" className="font-bold text-[#FE5F1E]">
            Ro'yxatdan o'ting
          </Link>
        </p>
      </div>
    </main>
  );
};

export default LoginPage;
