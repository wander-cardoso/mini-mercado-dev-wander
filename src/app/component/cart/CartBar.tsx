"use client";

import { useState } from "react";
import { useCart } from "./CartContext";
import { CartDrawer } from "./CartDrawer";
import { GiShoppingCart } from "react-icons/gi";

export function CartBar() {
  const { totalItems, totalPrice } = useCart();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <div className="w-fit bg-fuchsia-800 shadow fixed top-0 right-0 z-10 border-b px-4 py-2 grid grid-rows-3 justify-between items-center rounded-b-md">
        <GiShoppingCart className="text-3xl mx-auto" />
        <div className="text-sm flex items-center gap-4">
          {totalItems} item(s) - <strong>€ {totalPrice.toFixed(2)}</strong>
        </div>
        <button
          onClick={() => setIsOpen(true)}
          className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
        >
          Ver Carrinho
        </button>
      </div>
      <CartDrawer isOpen={isOpen} onCloseAction={() => setIsOpen(false)} />
    </>
  );
}
