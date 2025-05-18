"use client";

import { useCart } from "./CartContext";
import { useRouter } from "next/navigation";

interface CartDrawerProps {
  isOpen: boolean;
  onCloseAction: () => void;
}

interface CartDrawerProps {
  isOpen: boolean;
  onCloseAction: () => void;
}

export function CartDrawer({ isOpen, onCloseAction }: CartDrawerProps) {
  const { cartItems, removeFromCart, clearCart } = useCart();
  const router = useRouter();

  const handleCheckout = () => {
    localStorage.setItem("lastOrder", JSON.stringify(cartItems));
    clearCart();
    onCloseAction();
    router.push("/order-confirmation");
  };

  return (
    <div
      className={`fixed top-0 right-0 h-full w-80 bg-gray-200 shadow-lg z-50 transform transition-transform duration-300 ease-in-out ${isOpen ? "translate-x-0" : "translate-x-full"}`}
    >
      <div className="p-4 border-b flex justify-between items-center">
        <h3 className="text-lg font-semibold text-gray-700">Yuor Cart</h3>
        <button
          onClick={onCloseAction}
          className="text-red-500 font-bold hover:text-red-800 cursor-pointer"
        >
          X
        </button>
      </div>
      <div className="p-4 space-y-4 overflow-y-auto max-h-[calc(100%-8rem)]">
        {cartItems.length === 0 ? (
          <p className="text-gray-500">Your cart is empty.</p>
        ) : (
          cartItems.map((item) => (
            <div
              key={item.id}
              className="border p-2 text-gray-800 rounded flex justify-between items-center"
            >
              <div>
                <h4 className="font-medium">{item.name}</h4>
                <p className="text-sm text-gray-600">
                  € {item.price.toFixed(2)}
                </p>
              </div>
              <button
                onClick={() => removeFromCart(item.id)}
                className="text-red-500 text-sm font-bold hover:text-red-800 cursor-pointer"
              >
                Remove
              </button>
            </div>
          ))
        )}
      </div>
      {cartItems.length > 0 && (
        <div className="p-4 border-t">
          <button
            onClick={handleCheckout}
            className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700 transition"
          >
            checkout!
          </button>
        </div>
      )}
    </div>
  );
}
