"use client";

import ButtonUI from "@/ui/ButtonUI";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { useAppSelector } from "@/lib/store";
import { formatPrice } from "@/lib/utils";
import { useAuth } from "@/lib/hooks";
import { LogOut, ShoppingCart, UserRound } from "lucide-react";

const navLinks = [
  { href: "/#about", label: "Biz haqimizda" },
  { href: "/#portfolio", label: "Kolleksiyalar" },
  { href: "/#menu", label: "Menyu" },
];

const Header = () => {
  const { totalItems, totalPrice } = useAppSelector((state) => state.order);
  const { user, isAuthenticated, logout, isLoggingOut, isLoadingUser } = useAuth();

  return (
    <header className="sticky top-0 z-50 border-b border-orange-100/80 bg-white/90 backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-[1340px] flex-col gap-4 px-5 py-4 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:px-11">
        <div className="flex items-center justify-between gap-4">
          <Link className="flex items-center gap-4" href="/">
            <Image
              className="h-11 w-11"
              src="/logo.svg"
              alt="React Pizza"
              width={44}
              height={44}
              priority
            />
            <div>
              <h1 className="text-2xl font-black leading-none text-neutral-950">REACT PIZZA</h1>
              <p className="mt-1 text-sm font-semibold text-neutral-500">
                Issiq pizza, tez yetkazish
              </p>
            </div>
          </Link>
        </div>

        <nav className="flex flex-wrap items-center gap-2 rounded-full bg-orange-50 p-1 lg:mx-4">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-full px-4 py-2 text-sm font-black text-neutral-700 transition hover:bg-white hover:text-[#FE5F1E] hover:shadow-sm"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex flex-wrap items-center gap-3">
          {!isLoadingUser &&
            (isAuthenticated ? (
              <div className="flex items-center gap-2 rounded-full bg-neutral-100 px-4 py-2 text-sm font-bold text-neutral-700">
                <UserRound size={18} />
                <span>{user?.name}</span>
                <button
                  type="button"
                  onClick={() => logout()}
                  disabled={isLoggingOut}
                  className="ml-1 rounded-full p-1 text-neutral-500 transition hover:bg-white hover:text-[#FE5F1E] disabled:opacity-50"
                  aria-label="Akkauntdan chiqish"
                >
                  <LogOut size={16} />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link href="/login" className="text-sm font-bold text-neutral-700 hover:text-[#FE5F1E]">
                  Kirish
                </Link>
                <Link href="/register" className="text-sm font-bold text-[#FE5F1E]">
                  Ro'yxatdan o'tish
                </Link>
              </div>
            ))}

          <Link href="/cart">
            <ButtonUI bgColor size="lg" extraClass="gap-3 shadow-lg shadow-orange-500/20">
              <strong>{formatPrice(totalPrice)}</strong>
              <span className="h-6 w-px bg-white/30" />
              <span className="flex items-center gap-2">
                <ShoppingCart size={18} />
                {totalItems}
              </span>
            </ButtonUI>
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;
