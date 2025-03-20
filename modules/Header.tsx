"use client";

import { SavedIcon } from "@/icons";
import { ProductType } from "@/types/ProductType";
import ButtonUI from "@/ui/ButtonUI";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { useSelector } from "react-redux";

const Header = () => {
    const orderCount = useSelector((state: { orderList: ProductType[] }) => state.orderList);
console.log(orderCount);

    return (
        <header className="flex items-center justify-between mb-[-8px]">
            <Link className="flex items-center gap-[16px]" href="/">
                <Image className="w-[38px] h-[38px]" src="/logo.svg" alt="Site Logo" width={38} height={38} priority />
                <div>
                    <h1 className="font-black leading-[100%] text-[24px]">REACT PIZZA</h1>
                    <p className="text-[16px] text-[#787878] leading-[100%]">самая вкусная пицца во вселенной</p>
                </div>
            </Link>

            <ButtonUI bgColor={true} size="lg">
                <strong className="text-white pr-[5px] font-bold text-[16px] leading-[100%]">0 ₽</strong>
                <div className="flex items-center gap-[8px] border-l-[1px] border-[#FFFFFF40] pl-[13px]">
                    <SavedIcon />
                    <span className="font-bold text-[16px] leading-[100%] text-white">{orderCount.length}</span>
                </div>
            </ButtonUI>
        </header>
    );
};

export default Header;
