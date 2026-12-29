"use client";

import React, { useState } from "react";
import { useAuth } from "@/lib/hooks";
import { isValidEmail } from "@/lib/utils";
import ButtonUI from "@/ui/ButtonUI";
import Link from "next/link";
import { Loader2 } from "lucide-react";

const RegisterPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const { register, isRegistering } = useAuth();

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = "Ismingizni kiriting";
    } else if (formData.name.trim().length < 2) {
      newErrors.name = "Ism kamida 2 ta belgidan iborat bo'lishi kerak";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email kiriting";
    } else if (!isValidEmail(formData.email)) {
      newErrors.email = "Email formati noto'g'ri";
    }

    if (!formData.password) {
      newErrors.password = "Parol kiriting";
    } else if (formData.password.length < 6) {
      newErrors.password = "Parol kamida 6 ta belgidan iborat bo'lishi kerak";
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = "Parolni takrorlang";
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Parollar mos kelmadi";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (validateForm()) {
      register({
        name: formData.name.trim(),
        email: formData.email.trim().toLowerCase(),
        password: formData.password,
      });
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-10">
      <div className="w-full max-w-md rounded-3xl bg-white p-8 shadow-2xl shadow-orange-950/10">
        <Link href="/" className="mb-8 inline-block text-sm font-bold text-[#FE5F1E]">
          Menyuga qaytish
        </Link>

        <div className="mb-8">
          <h1 className="text-3xl font-black text-neutral-950">Ro'yxatdan o'tish</h1>
          <p className="mt-2 text-sm text-neutral-500">
            Buyurtma berish uchun akkaunt yarating.
          </p>
        </div>

        <form className="space-y-5" onSubmit={handleSubmit}>
          <div>
            <label htmlFor="name" className="mb-2 block text-sm font-bold text-neutral-700">
              Ism
            </label>
            <input
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              value={formData.name}
              onChange={handleChange}
              className={`h-12 w-full rounded-xl border px-4 text-neutral-950 outline-none transition focus:border-[#FE5F1E] focus:ring-4 focus:ring-orange-100 ${
                errors.name ? "border-red-300" : "border-neutral-200"
              }`}
              placeholder="Ali Valiyev"
            />
            {errors.name && <p className="mt-2 text-sm font-medium text-red-600">{errors.name}</p>}
          </div>

          <div>
            <label htmlFor="email" className="mb-2 block text-sm font-bold text-neutral-700">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              value={formData.email}
              onChange={handleChange}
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
              autoComplete="new-password"
              value={formData.password}
              onChange={handleChange}
              className={`h-12 w-full rounded-xl border px-4 text-neutral-950 outline-none transition focus:border-[#FE5F1E] focus:ring-4 focus:ring-orange-100 ${
                errors.password ? "border-red-300" : "border-neutral-200"
              }`}
              placeholder="Kamida 6 ta belgi"
            />
            {errors.password && (
              <p className="mt-2 text-sm font-medium text-red-600">{errors.password}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="confirmPassword"
              className="mb-2 block text-sm font-bold text-neutral-700"
            >
              Parolni takrorlash
            </label>
            <input
              id="confirmPassword"
              name="confirmPassword"
              type="password"
              autoComplete="new-password"
              value={formData.confirmPassword}
              onChange={handleChange}
              className={`h-12 w-full rounded-xl border px-4 text-neutral-950 outline-none transition focus:border-[#FE5F1E] focus:ring-4 focus:ring-orange-100 ${
                errors.confirmPassword ? "border-red-300" : "border-neutral-200"
              }`}
              placeholder="Parolni qayta kiriting"
            />
            {errors.confirmPassword && (
              <p className="mt-2 text-sm font-medium text-red-600">
                {errors.confirmPassword}
              </p>
            )}
          </div>

          <ButtonUI type="submit" bgColor size="lg" extraClass="w-full" disabled={isRegistering}>
            {isRegistering && <Loader2 className="h-5 w-5 animate-spin" />}
            {isRegistering ? "Yaratilmoqda..." : "Akkaunt yaratish"}
          </ButtonUI>
        </form>

        <p className="mt-6 text-center text-sm text-neutral-500">
          Akkauntingiz bormi?{" "}
          <Link href="/login" className="font-bold text-[#FE5F1E]">
            Kirish
          </Link>
        </p>
      </div>
    </main>
  );
};

export default RegisterPage;
