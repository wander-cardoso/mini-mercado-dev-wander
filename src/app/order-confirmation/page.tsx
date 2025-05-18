"use client";
import Image from "next/image";
import { Product } from "../component/producs/Product";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function OrderConfirmation() {
  const [lastOrder, setLastOrder] = useState<Product[]>([]);
  const router = useRouter();
  useEffect(() => {
    const orderData = localStorage.getItem("lastOrder");
    if (orderData) {
      setLastOrder(JSON.parse(orderData));
    }
  }, []);

  return (
    <main className="h-screen flex flex-col items-center justify-center px-4">
      <Image
        src="/success.svg"
        alt="Pedido confirmado"
        width={120}
        height={120}
        className="mb-6"
      />
      <h1 className="text-2xl font-bold mb-4">✅ Pedido Confirmado!</h1>
      <p className="text-lg text-gray-700 text-center mb-6">
        Obrigado por sua compra. Em breve você receberá seu pedido.
      </p>
      <div className="w-full max-w-md bg-white rounded-xl shadow p-4">
        <h2 className="text-lg font-semibold mb-2">Resumo do Pedido:</h2>
        <ul className="space-y-2">
          {lastOrder.map((item) => (
            <li
              key={item.id}
              className="border rounded p-2 flex justify-between"
            >
              <span>{item.name}</span>
              <span className="font-bold">€ {item.price.toFixed(2)}</span>
            </li>
          ))}
        </ul>
      </div>

      <button type="button" onClick={() => router.back()}>
        Click here to go back
      </button>
    </main>
  );
}
