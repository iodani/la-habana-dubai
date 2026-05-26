"use client";

import { useTranslations } from "next-intl";
import Image from "next/image";
import { useState } from "react";

// Assets — descargar a local cuando estén disponibles
const CHEF_IMAGE = "/images/chef-feedback.png";
const AVATAR_IMAGE = "/images/avatar-tayyab.png";

// Fondo naranja decorativo — triángulo inferior derecho del contenedor imagen
// Fiel al diseño Figma node 1:388

const TESTIMONIALS = [
  {
    id: 1,
    name: "Tayyab Sohail",
    role: "UX/UI Designer",
    avatar: AVATAR_IMAGE,
    comment:
      "I recently dined at your restaurant and wanted to share my experience. The food was absolutely delicious, and I was impressed by the freshness of the ingredients. Each dish was bursting with flavor, and the portion sizes were perfect. The service was quick and efficient, and the staff was incredibly friendly and welcoming.",
  },
  {
    id: 2,
    name: "Maria González",
    role: "Food Blogger",
    avatar: AVATAR_IMAGE,
    comment:
      "Absolutely amazing Cuban food in the heart of Dubai! The flavors are authentic and the service is top notch. I will definitely be coming back for more.",
  },
  {
    id: 3,
    name: "Ahmed Al Rashid",
    role: "Business Owner",
    avatar: AVATAR_IMAGE,
    comment:
      "We hired La Habana Dubai for our corporate event and they exceeded all expectations. The food was incredible and our guests couldn't stop talking about it.",
  },
];

export function FeedbackSection() {
  const t = useTranslations("feedback");
  const [active, setActive] = useState(0);
  const testimonial = TESTIMONIALS[active];

  return (
    <section id="feedback" className="w-full bg-[var(--brand-bg)] py-14">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* ── Columna izquierda — Testimonio ── */}
          <div className="flex flex-col gap-8">

            {/* Título */}
            <h2 className="text-[32px] lg:text-[40px] font-bold text-black leading-[1.2]">
              {t("title")}{" "}
              <span className="text-[var(--brand-primary)]">
                {t("titleHighlight")}
              </span>
            </h2>

            {/* Texto del testimonio */}
            <p className="text-[15px] text-[#3d3d3d] leading-[1.5] max-w-[540px]">
              {testimonial.comment}
            </p>

            {/* Avatar + nombre + dots */}
            <div className="flex items-center justify-between">

              {/* Reviewer */}
              <div className="flex items-center gap-4">
                <div className="w-[60px] h-[60px] rounded-full border border-[#2d2d2d] overflow-hidden shrink-0">
                  <Image
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    width={60}
                    height={60}
                    className="object-cover w-full h-full"
                  />
                </div>
                <div className="flex flex-col gap-0.5">
                  <p className="text-[16px] font-bold text-[var(--brand-primary)] leading-[1.3]">
                    {testimonial.name}
                  </p>
                  <p className="text-[13px] font-medium text-black leading-[1.3]">
                    {testimonial.role}
                  </p>
                </div>
              </div>

              {/* Dots carousel */}
              <div className="flex items-center gap-2">
                {TESTIMONIALS.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActive(i)}
                    className={`rounded-full transition-all ${
                      i === active
                        ? "w-4 h-4 bg-[var(--brand-primary)] border-2 border-[var(--brand-primary)]"
                        : "w-4 h-4 border-2 border-[var(--brand-primary)] bg-transparent"
                    }`}
                    aria-label={`Testimonial ${i + 1}`}
                  />
                ))}
              </div>

            </div>
          </div>

          {/* ── Columna derecha — Chef image con shape naranja ── */}
          <div className="relative w-full h-[420px] lg:h-[480px]">
            {/* Shape naranja — arranca desde la mitad, diagonal en esquina superior izquierda */}
            <div
              className="absolute bottom-0 right-0 left-[8%] h-[58%] bg-[var(--brand-secondary)] rounded-[20px]"
              style={{ clipPath: "polygon(12% 0%, 100% 0%, 100% 100%, 0% 100%)" }}
            />

            {/* Imagen chef — sobresale por arriba del shape */}
            <div className="absolute inset-0 z-[2]">
              <Image
                src={CHEF_IMAGE}
                alt="Chef La Habana Dubai"
                fill
                className="object-contain object-bottom"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
