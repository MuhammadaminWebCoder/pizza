"use client";

import { PlusIcon } from "@/icons";
import { ProductType } from "@/types/ProductType";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import ButtonUI from "@/ui/ButtonUI";
import Image from "next/image";
import React, { FC, useMemo, useState } from "react";
import { useAppDispatch, useAppSelector } from "@/lib/store";
import { addItem, OrderItem } from "@/lib/store/slices/orderSlice";
import { PIZZA_SIZES, PIZZA_TYPES, PizzaSize, PizzaType } from "@/lib/types";
import { formatPrice } from "@/lib/utils";

interface ProductItemProps {
  item: ProductType;
}

const ProductItem: FC<ProductItemProps> = ({ item }) => {
  const [typeId, setTypeId] = useState<PizzaType>(item.typeId as PizzaType);
  const [sizeId, setSizeId] = useState<PizzaSize>(item.sizeId as PizzaSize);

  const dispatch = useAppDispatch();
  const orderItems = useAppSelector((state) => state.order.items);

  const currentQuantity = useMemo(() => {
    const existingItem = orderItems.find(
      (orderItem) =>
        orderItem.id === item.id &&
        orderItem.sizeId === sizeId &&
        orderItem.typeId === typeId
    );
    return existingItem?.quantity || 0;
  }, [orderItems, item.id, sizeId, typeId]);

  const currentPrice = useMemo(() => {
    const sizePrice = PIZZA_SIZES.find((size) => size.id === sizeId)?.price || 0;
    return item.price + sizePrice;
  }, [item.price, sizeId]);

  const handleAddToCart = () => {
    const orderItem: OrderItem = {
      ...item,
      quantity: currentQuantity + 1,
      sizeId,
      typeId,
      price: currentPrice,
    };

    dispatch(addItem(orderItem));
  };

  return (
    <article className="group flex h-full flex-col rounded-3xl border border-orange-100 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-orange-950/10">
      <div className="relative mx-auto mb-4 aspect-square w-full max-w-[230px] rounded-full bg-gradient-to-br from-orange-50 to-amber-100 p-4">
        <Image
          className="rounded-full object-cover transition duration-300 group-hover:scale-105 group-hover:rotate-2"
          src={item.img}
          alt={item.title}
          fill
          sizes="(max-width: 640px) 80vw, 230px"
        />
      </div>

      <strong className="mb-4 block min-h-14 text-center text-xl font-black leading-tight text-neutral-950">
        {item.title}
      </strong>

      <div className="mb-5 rounded-2xl bg-[#F7F2EA] p-2">
        <Tabs value={PIZZA_TYPES[typeId].name} className="mb-2 w-full">
          <TabsList className="grid w-full grid-cols-2 bg-transparent p-0">
            {PIZZA_TYPES.map((type) => (
              <TabsTrigger
                key={type.id}
                onClick={() => setTypeId(type.id)}
                className="product-item rounded-lg text-sm font-bold leading-none data-[state=active]:shadow-sm"
                value={type.name}
              >
                {type.name}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>

        <Tabs value={PIZZA_SIZES[sizeId].name} className="w-full">
          <TabsList className="grid w-full grid-cols-3 bg-transparent p-0">
            {PIZZA_SIZES.map((size) => (
              <TabsTrigger
                key={size.id}
                onClick={() => setSizeId(size.id)}
                className="product-item rounded-lg text-sm font-bold leading-none data-[state=active]:shadow-sm"
                value={size.name}
              >
                {size.name}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      </div>

      <div className="mt-auto flex items-center justify-between gap-3">
        <div className="text-xl font-black text-neutral-950">{formatPrice(currentPrice)}</div>
        <ButtonUI
          onClick={handleAddToCart}
          icon={<PlusIcon />}
          iconPosition="left"
          bgColor={currentQuantity > 0}
          extraClass={currentQuantity > 0 ? "px-4" : "px-4"}
        >
          Qo'shish
          {currentQuantity > 0 && (
            <span className="ml-1 rounded-full bg-white px-2 py-1 text-xs font-black text-[#FE5F1E]">
              {currentQuantity}
            </span>
          )}
        </ButtonUI>
      </div>
    </article>
  );
};

export default ProductItem;
