"use client"
import { ArrowTopIcon } from "@/icons";
import { getRequest } from "@/services/getRequest";
import { CategoryType } from "@/types/CategoryType";
import ButtonUI from "@/ui/ButtonUI";
import React, { useContext, useEffect, useState } from "react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Context } from "@/context/context";
import { useQueryClient } from "@tanstack/react-query";

const Categories = () => {
    const { data, isLoading } = getRequest("categories", "category");
    const [sortTitle, setSortTitle] = useState<"популярности" | "по цене" | "по алфавиту" >( "популярности");
    const [categories, setCategories] = useState(data);
    const { setCategoryId } = useContext(Context);
    const queryClient = useQueryClient();

    const handleChangeCategoryBtnClick = (obj: CategoryType) => {
        if (obj.id === "0") {
            setCategoryId(null);
        } else {
            setCategoryId(obj.id);
        }

        setCategories(
            categories.map((item: CategoryType) => 
                item.id === obj.id ? { ...obj, isActive: true } : { ...item, isActive: false }
            )
        );
    };

    useEffect(() => {
        setCategories(data);
    }, [data]);

    return (
     <div className="flex items-center justify-between mb-[32px]">
       <div className="flex items-start gap-[9px]">
      {isLoading ? "Loading" : categories.map((item: CategoryType) => (
        <ButtonUI
          key={item.id}
          onClick={() => handleChangeCategoryBtnClick(item)}
          bgColor={true}
          extraClass={`${item.isActive ? "bg-black" : "bg-[#F9F9F9]"} text-black`}
        >
          {item.name}
        </ButtonUI>
      ))}
      </div>
        <div className="flex items-center gap-[8px]">
        <Popover>
          <PopoverTrigger className="leading-[110%]">
            <strong className="text-[#FF5F1E] inline-block w-[101px] cursor-pointer text-[14px]">
              {sortTitle}
            </strong>
          </PopoverTrigger>
          <PopoverContent className="w-[132px] p-0 bg-white rounded-[10px] border-none py-[9px]">
            <button
              onClick={() => setSortTitle("популярности")}
              className="w-full hover:bg-[#FF5F1E00] cursor-pointer hover:text-[#FF5F1E] hover:font-bold duration-300 py-[10px] pl-[14px] text-start leading-[100%] text-[14px]"
            >
              популярности
            </button>
            <button
              onClick={() => setSortTitle("по цене")}
              className="w-full hover:bg-[#FF5F1E00] cursor-pointer hover:text-[#FF5F1E] hover:font-bold duration-300 py-[10px] pl-[14px] text-start leading-[100%] text-[14px]"
            >
              по цене
            </button>
            <button
              onClick={() => setSortTitle("по алфавиту")}
              className="w-full hover:bg-[#FF5F1E00] cursor-pointer hover:text-[#FF5F1E] hover:font-bold duration-300 py-[10px] pl-[14px] text-start leading-[100%] text-[14px]"
            >
              по алфавиту
            </button>
          </PopoverContent>
        </Popover>
      </div>
     </div>
    );
};
export default Categories
