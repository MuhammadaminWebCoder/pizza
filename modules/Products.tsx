"use client";

import ProductItem from "@/components/ProductItem";
import { ProductType } from "@/types/ProductType";
import React from "react";
import { useProductsByCategory } from "@/lib/hooks";
import { useAppSelector } from "@/lib/store";

const ProductsSkeleton = () => (
  <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
    {Array.from({ length: 8 }).map((_, index) => (
      <div key={index} className="rounded-2xl bg-white p-5">
        <div className="mx-auto mb-5 h-56 w-56 animate-pulse rounded-full bg-neutral-200" />
        <div className="mx-auto mb-4 h-6 w-3/4 animate-pulse rounded bg-neutral-200" />
        <div className="mb-5 h-20 animate-pulse rounded-xl bg-neutral-100" />
        <div className="flex items-center justify-between">
          <div className="h-7 w-24 animate-pulse rounded bg-neutral-200" />
          <div className="h-11 w-32 animate-pulse rounded-full bg-neutral-200" />
        </div>
      </div>
    ))}
  </div>
);

const Products = () => {
  const selectedCategoryId = useAppSelector((state) => state.ui.selectedCategoryId);
  const { data: products = [], isLoading, error } = useProductsByCategory(selectedCategoryId);

  const sortBy = useAppSelector((state) => state.ui.sortBy);

  // tanlangan saralash bo'yicha pizzalarni tartiblash
  const sortedProducts = [...products];
  if (sortBy === "narx") {
    sortedProducts.sort((a, b) => a.price - b.price);
  } else if (sortBy === "nom") {
    sortedProducts.sort((a, b) => a.title.localeCompare(b.title));
  } else {
    sortedProducts.sort((a, b) => b.savedCount - a.savedCount);
  }

  if (error) {
    return (
      <section className="rounded-2xl bg-red-50 px-6 py-10 text-center">
        <p className="text-lg font-bold text-red-600">Pizzalarni yuklab bo'lmadi</p>
        <p className="mt-2 text-sm text-red-500">
          `npm run server` ishlayotganini tekshirib, sahifani yangilang.
        </p>
      </section>
    );
  }

  return (
    <section className="reveal-up">
      <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-black uppercase tracking-[0.22em] text-[#FE5F1E]">
            Menyu
          </p>
          <h2 className="mt-2 text-4xl font-black text-neutral-950">
            {selectedCategoryId ? "Tanlangan pizzalar" : "Barcha pizzalar"}
          </h2>
        </div>
        <p className="max-w-md text-sm font-semibold leading-6 text-neutral-500">
          Kategoriyani tanlang, xamir turi va o'lchamini sozlang, so'ng savatchaga qo'shing.
        </p>
      </div>

      {isLoading ? (
        <ProductsSkeleton />
      ) : products.length > 0 ? (
        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
          {sortedProducts.map((product: ProductType) => (
            <ProductItem key={product.id} item={product} />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl bg-neutral-50 px-6 py-12 text-center">
          <p className="text-lg font-bold text-neutral-700">Bu bo'limda pizza topilmadi</p>
          <p className="mt-2 text-sm text-neutral-500">Boshqa kategoriya tanlab ko'ring.</p>
        </div>
      )}
    </section>
  );
};

export default Products;
