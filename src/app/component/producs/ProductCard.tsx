"use client";
import Image from "next/image";
import { useCart } from "../cart/CartContext";
import { Product } from "./Product";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();

  return (
    <div className="border p-4 rounded-xl">
      <h2 className="text-lg font-semibold mb-2">{product.name}</h2>
      <p className="text-sm text-gray-600 mb-2">{product.description}</p>
      <p className="text-md font-bold mb-4">€ {product.price.toFixed(2)}</p>
      <Image src={product.image} alt={product.name} width={150} height={150} />
      <button
        onClick={() => addToCart(product)}
        style={{ backgroundColor: "var(--bg-primary)" }}
        className=" text-white px-4 py-2 rounded hover:bg-blue-700 transition"
      >
        Adicionar ao Carrinho
      </button>
    </div>
  );
}
