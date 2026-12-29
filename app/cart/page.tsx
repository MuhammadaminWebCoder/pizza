"use client";

import React, { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { OrderService } from "@/lib/services";
import { useAppDispatch, useAppSelector } from "@/lib/store";
import { clearOrder, decrementItem, incrementItem, removeItem } from "@/lib/store/slices/orderSlice";
import { formatPrice, isValidPhone } from "@/lib/utils";
import { PIZZA_SIZES, PIZZA_TYPES } from "@/lib/types";
import ButtonUI from "@/ui/ButtonUI";
import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, Trash2 } from "lucide-react";

const CartPage = () => {
  const dispatch = useAppDispatch();
  const { items, totalPrice, totalItems } = useAppSelector((state) => state.order);

  // buyurtma beruvchining ma'lumotlari
  const [customer, setCustomer] = useState({ name: "", phone: "", address: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setCustomer((prev) => ({ ...prev, [name]: value }));
  };

  // buyurtmani serverga yuboradi, muvaffaqiyatli bo'lsa savatni tozalaydi
  const orderMutation = useMutation({
    mutationFn: () => OrderService.createOrder({ items, customerInfo: customer }),
    onSuccess: () => {
      dispatch(clearOrder());
      toast.success("Buyurtma qabul qilindi!");
    },
    onError: () => toast.error("Buyurtma yuborilmadi, qayta urinib ko'ring"),
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // telefon raqami to'g'ri yozilganini tekshirish
    if (!isValidPhone(customer.phone.trim())) {
      toast.error("Telefon raqamini tekshiring: +998 90 123 45 67");
      return;
    }
    orderMutation.mutate();
  };

  const handleRemoveItem = (id: string, sizeId: number, typeId: number) => {
    dispatch(removeItem({ id, sizeId, typeId }));
  };

  const handleIncrementItem = (id: string, sizeId: number, typeId: number) => {
    dispatch(incrementItem({ id, sizeId, typeId }));
  };

  const handleDecrementItem = (id: string, sizeId: number, typeId: number) => {
    dispatch(decrementItem({ id, sizeId, typeId }));
  };

  if (items.length === 0) {
    return (
      <main className="mx-auto my-8 w-full max-w-4xl rounded-3xl bg-white p-8 text-center shadow-2xl shadow-orange-950/10">
        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-orange-50 text-[#FE5F1E]">
          <Trash2 size={34} />
        </div>
        <h1 className="text-3xl font-black text-neutral-950">Savat bo'sh</h1>
        <p className="mx-auto mt-3 max-w-md text-neutral-500">
          Buyurtma berish uchun menyudan yoqqan pizzangizni tanlang.
        </p>
        <Link href="/" className="mt-8 inline-block">
          <ButtonUI bgColor size="lg">Menyuga o'tish</ButtonUI>
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto my-8 w-full max-w-5xl rounded-3xl bg-white p-5 shadow-2xl shadow-orange-950/10 sm:p-8">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-black text-neutral-950">Savat</h1>
          <p className="mt-1 text-sm text-neutral-500">{totalItems} ta mahsulot tanlandi</p>
        </div>
        <ButtonUI
          onClick={() => dispatch(clearOrder())}
          extraClass="border-red-100 text-red-600 hover:bg-red-50"
        >
          <Trash2 size={18} />
          Savatni tozalash
        </ButtonUI>
      </div>

      <div className="divide-y divide-neutral-100">
        {items.map((item) => {
          const size = PIZZA_SIZES.find((s) => s.id === item.sizeId);
          const type = PIZZA_TYPES.find((t) => t.id === item.typeId);

          return (
            <div
              key={`${item.id}-${item.sizeId}-${item.typeId}`}
              className="grid gap-4 py-5 sm:grid-cols-[96px_1fr_auto_auto] sm:items-center"
            >
              <Image
                src={item.img}
                alt={item.title}
                width={96}
                height={96}
                className="h-24 w-24 rounded-full object-cover"
              />

              <div>
                <h2 className="text-xl font-black text-neutral-950">{item.title}</h2>
                <p className="mt-1 text-sm text-neutral-500">
                  {type?.name}, {size?.name}
                </p>
                <p className="mt-2 font-bold text-neutral-950">{formatPrice(item.price)}</p>
              </div>

              <div className="flex w-fit items-center rounded-full bg-neutral-100 p-1">
                <button
                  onClick={() => handleDecrementItem(item.id, item.sizeId, item.typeId)}
                  className="flex h-9 w-9 items-center justify-center rounded-full transition hover:bg-white"
                  aria-label="Kamaytirish"
                >
                  <Minus size={16} />
                </button>
                <span className="w-10 text-center font-black">{item.quantity}</span>
                <button
                  onClick={() => handleIncrementItem(item.id, item.sizeId, item.typeId)}
                  className="flex h-9 w-9 items-center justify-center rounded-full transition hover:bg-white"
                  aria-label="Ko'paytirish"
                >
                  <Plus size={16} />
                </button>
              </div>

              <button
                onClick={() => handleRemoveItem(item.id, item.sizeId, item.typeId)}
                className="flex h-10 w-10 items-center justify-center rounded-full text-neutral-400 transition hover:bg-red-50 hover:text-red-600"
                aria-label="O'chirish"
              >
                <Trash2 size={18} />
              </button>
            </div>
          );
        })}
      </div>

      <form onSubmit={handleSubmit} className="mt-8 rounded-2xl bg-neutral-50 p-5">
        <div className="mb-6 grid gap-3 sm:grid-cols-3">
          <input
            name="name"
            type="text"
            placeholder="Ismingiz"
            aria-label="Ismingiz"
            value={customer.name}
            onChange={handleChange}
            required
            className="h-12 w-full rounded-xl border border-neutral-200 bg-white px-4 outline-none transition focus:border-[#FE5F1E] focus:ring-4 focus:ring-orange-100"
          />
          <input
            name="phone"
            type="tel"
            placeholder="+998 90 123 45 67"
            aria-label="Telefon raqamingiz"
            value={customer.phone}
            onChange={handleChange}
            required
            className="h-12 w-full rounded-xl border border-neutral-200 bg-white px-4 outline-none transition focus:border-[#FE5F1E] focus:ring-4 focus:ring-orange-100"
          />
          <input
            name="address"
            type="text"
            placeholder="Yetkazish manzili"
            aria-label="Yetkazish manzili"
            value={customer.address}
            onChange={handleChange}
            required
            className="h-12 w-full rounded-xl border border-neutral-200 bg-white px-4 outline-none transition focus:border-[#FE5F1E] focus:ring-4 focus:ring-orange-100"
          />
        </div>
        <div className="mb-5 flex items-center justify-between text-lg">
          <span className="font-bold text-neutral-700">Jami:</span>
          <span className="text-2xl font-black text-neutral-950">{formatPrice(totalPrice)}</span>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link href="/" className="flex-1">
            <ButtonUI extraClass="w-full border-transparent bg-white text-neutral-800 hover:bg-neutral-100">
              Xaridni davom ettirish
            </ButtonUI>
          </Link>
          <ButtonUI type="submit" bgColor extraClass="flex-1" disabled={orderMutation.isPending}>
            {orderMutation.isPending ? "Yuborilmoqda..." : "Buyurtma berish"}
          </ButtonUI>
        </div>
      </form>
    </main>
  );
};

export default CartPage;
