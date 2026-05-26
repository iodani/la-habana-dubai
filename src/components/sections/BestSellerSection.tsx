"use client";

import { useTranslations } from "next-intl";
import { Star } from "lucide-react";
import { getWhatsAppUrl, WHATSAPP_MESSAGE_ORDER } from "@/lib/constants";

// Imágenes de platos — locales en public/images/dishes/
const DISH_IMAGES = [
  "/images/dishes/dish-1.png",
  "/images/dishes/dish-2.png",
  "/images/dishes/dish-3.png",
  "/images/dishes/dish-4.png",
  "/images/dishes/dish-5.png",
  "/images/dishes/dish-6.png",
];

const DISHES = [
  { name: "Breakfast Food", price: "$230", rating: 5 },
  { name: "Health Breakfast", price: "$230", rating: 5 },
  { name: "Breakfast Food", price: "$230", rating: 5 },
  { name: "Breakfast Food", price: "$230", rating: 5 },
  { name: "Breakfast Food", price: "$230", rating: 5 },
  { name: "Breakfast Food", price: "$230", rating: 5 },
];

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-1.5 items-center">
      {Array.from({ length: count }).map((_, i) => (
        <Star
          key={i}
          size={16}
          className="text-[var(--brand-secondary)] fill-[var(--brand-secondary)]"
        />
      ))}
    </div>
  );
}

interface DishCardProps {
  image: string;
  name: string;
  price: string;
  rating: number;
  buyNowLabel: string;
}

function DishCard({ image, name, price, rating, buyNowLabel }: DishCardProps) {
  const whatsappUrl = getWhatsAppUrl(WHATSAPP_MESSAGE_ORDER);

  return (
    <div className="bg-white rounded-[18px] shadow-[0px_2px_4px_rgba(0,0,0,0.08)] flex flex-col overflow-hidden">
      {/* Imagen del plato */}
      <div className="relative w-full h-[160px] bg-[#f5f5f5] overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={image}
          alt={name}
          className="absolute inset-0 w-full h-full object-cover"
        />
      </div>

      {/* Info del plato */}
      <div className="flex flex-col gap-3 px-4 py-3">
        {/* Nombre + Buy Now */}
        <div className="flex items-center justify-between gap-3">
          <p className="text-[15px] font-medium text-black leading-[1.2] flex-1 min-w-0">
            {name}
          </p>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[var(--brand-primary)] text-white text-[12px] font-medium px-3 py-1.5 rounded-full whitespace-nowrap shrink-0 hover:bg-[#d42a20] transition-colors"
          >
            {buyNowLabel}
          </a>
        </div>

        {/* Rating + Precio */}
        <div className="flex items-center justify-between">
          <StarRating count={rating} />
          <p className="text-[17px] font-bold text-black">{price}</p>
        </div>
      </div>
    </div>
  );
}

export function BestSellerSection() {
  const t = useTranslations("bestSeller");

  return (
    <section id="menu" className="w-full bg-[var(--brand-bg)] py-14">
      <div className="max-w-5xl mx-auto px-6 lg:px-10">

        {/* Header */}
        <div className="flex flex-col items-center gap-3 text-center mb-10">
          <h2 className="text-[28px] lg:text-[34px] font-bold text-[#1f1f1f] leading-[1.2]">
            {t("title")} 🔥🔥
          </h2>
          <p className="text-[14px] text-[#5c5c5c] max-w-[520px] leading-[1.5]">
            {t("subtitle")}
          </p>
        </div>

        {/* Grid 3×2 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {DISHES.map((dish, i) => (
            <DishCard
              key={i}
              image={DISH_IMAGES[i]}
              name={dish.name}
              price={dish.price}
              rating={dish.rating}
              buyNowLabel={t("buyNow")}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
