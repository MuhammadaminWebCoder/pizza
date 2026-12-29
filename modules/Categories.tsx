"use client";

import { ArrowTopIcon } from "@/icons";
import { CategoryType } from "@/types/CategoryType";
import ButtonUI from "@/ui/ButtonUI";
import React from "react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { useCategories } from "@/lib/hooks";
import { useAppDispatch, useAppSelector } from "@/lib/store";
import { setSelectedCategory, setSortBy, SortOption } from "@/lib/store/slices/uiSlice";

const sortLabels: Record<SortOption, string> = {
  mashhurlik: "mashhurlik",
  narx: "narx",
  nom: "nom",
};

const defaultCategories: CategoryType[] = [
  { id: "all", name: "Hammasi", isActive: true },
  { id: "meat", name: "Go'shtli", isActive: false },
  { id: "vegetarian", name: "Vegetarian", isActive: false },
  { id: "grill", name: "Grill", isActive: false },
  { id: "spicy", name: "Achchiq", isActive: false },
  { id: "closed", name: "Yopiq", isActive: false },
];

const Categories = () => {
  const { data: categories = [], isError } = useCategories();
  const visibleCategories = categories.length > 0 ? categories : defaultCategories;

  const dispatch = useAppDispatch();
  const sortBy = useAppSelector((state) => state.ui.sortBy);
  const selectedCategoryId = useAppSelector((state) => state.ui.selectedCategoryId);

  const handleCategoryClick = (category: CategoryType) => {
    dispatch(setSelectedCategory(category.id === "all" ? null : category.id));
  };

  return (
    <section className="mb-8 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
      <div className="flex flex-wrap items-center gap-2">
        {isError && (
          <p className="rounded-full bg-red-50 px-4 py-3 text-sm font-semibold text-red-600">
            Kategoriyalar yuklanmadi
          </p>
        )}

        {!isError &&
          visibleCategories.map((category) => {
            const isActive =
              selectedCategoryId === category.id ||
              (selectedCategoryId === null && category.id === "all");

            return (
              <ButtonUI
                key={category.id}
                onClick={() => handleCategoryClick(category)}
                bgColor={isActive}
                extraClass={
                  isActive
                    ? "bg-neutral-950 text-white hover:bg-neutral-800"
                    : "border-transparent bg-[#F9F9F9] text-neutral-950 hover:bg-neutral-200"
                }
              >
                {category.name}
              </ButtonUI>
            );
          })}
      </div>

      <div className="flex items-center gap-2 text-sm">
        <ArrowTopIcon />
        <span className="font-bold text-neutral-950">Saralash:</span>
        <Popover>
          <PopoverTrigger className="font-bold leading-none text-[#FF5F1E] outline-none">
            {sortLabels[sortBy]}
          </PopoverTrigger>
          <PopoverContent className="w-36 rounded-xl border border-neutral-100 bg-white p-2 shadow-xl">
            {(Object.keys(sortLabels) as SortOption[]).map((option) => (
              <button
                key={option}
                onClick={() => dispatch(setSortBy(option))}
                className="w-full rounded-lg px-3 py-2 text-left text-sm font-semibold text-neutral-700 transition hover:bg-orange-50 hover:text-[#FF5F1E]"
              >
                {sortLabels[option]}
              </button>
            ))}
          </PopoverContent>
        </Popover>
      </div>
    </section>
  );
};

export default Categories;
