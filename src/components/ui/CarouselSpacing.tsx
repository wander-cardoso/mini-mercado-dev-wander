"use client";

import * as React from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { CartProvider } from "@/app/component/cart/CartContext";

export function CarouselSpacing() {
  return (
    <Carousel className="w-full max-w-4xl mx-auto mb-8">
      <CarouselContent className="-ml-1">
        {Array.from({ length: 50 }).map((_, index) => (
          <CarouselItem key={index} className="pl-1 md:basis-1/3 lg:basis-1/5">
            <div className="p-1">
              <CartProvider>
                <div className="flex aspect-square items-center justify-center p-6">
                  <span className="text-2xl font-semibold">{index + 1}</span>
                </div>
              </CartProvider>
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious className="cursor-pointer" />
      <CarouselNext className="cursor-pointer" />
    </Carousel>
  );
}
