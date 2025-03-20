"use client";

import ProductItem from "@/components/ProductItem";
import { Context } from "@/context/context";
import { getRequest } from "@/services/getRequest";
import { ProductType } from "@/types/ProductType";
import React, { useContext } from "react";

const Products = () => {
    const { categoryId } = useContext(Context);
    const { data: products = [], isLoading } = getRequest(`/products`, "products", categoryId);

    return (
        <div>
            <h2 className="font-black text-[32px] mb-[35px]">Все пиццы</h2>
            <div className="flex justify-between flex-wrap">
                {isLoading ? "Loading ..." : products?.map((item: ProductType) => (
                    <ProductItem key={item.id} item={item} />
                ))}
            </div>
        </div>
    );
};

export default Products;
