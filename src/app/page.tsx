"use client";
import { useEffect, useState } from "react";
import { ProductCarousel } from "@/components/ProductCarousel";
import { Product } from "./component/producs/Product";
import { CartProvider } from "./component/cart/CartContext";
import { CartBar } from "./component/cart/CartBar";
import "./globals.css";

export default function HomePage() {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    fetch("/api/products.json")
      .then((res) => res.json())
      .then((data) => setProducts(data));
  }, []);

  return (
    <main className="pt-20 px-4">
      <h1 className="text-5xl font-bold mb-4 p-12 text-yellow-400">
        Mini Mercado
      </h1>
      <CartProvider>
        <CartBar />
        <ProductCarousel products={products} />
      </CartProvider>
    </main>
  );
}
