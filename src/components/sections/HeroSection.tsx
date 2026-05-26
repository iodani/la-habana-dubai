"use client";

import { useTranslations } from "next-intl";
import { MapPin, Rocket, Star, Heart } from "lucide-react";
import Image from "next/image";
import { getWhatsAppUrl } from "@/lib/constants";

// Medidas originales Figma (node 1:341) — contenedor: ~675 x 565px
// Shape: left:122px top:98px w:553px h:467px radius:68px
// Imagen: left:122px top:0 w:587px h:553px (sobresale por arriba del shape)
// Delivery card: left:28px top:132px
// Ali Ahmad: left:0 top:494px
// Location: left:515px top:459px

export function HeroSection() {
  const t = useTranslations("hero");
  const whatsappUrl = getWhatsAppUrl();

  return (
    <section id="home" className="w-full bg-[var(--brand-bg)] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-8 py-10 lg:py-6">

          {/* ── Columna izquierda — Texto ── */}
          <div className="flex flex-col gap-5">
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-3 flex-wrap">
                <h1 className="text-[42px] font-bold text-[var(--brand-foreground)] leading-[1.1]">
                  {t("headline")}
                </h1>
                <span className="text-[42px] font-bold text-white leading-[1.15] bg-[var(--brand-secondary)] px-4 rounded-[40px] inline-block">
                  {t("highlight")}
                </span>
              </div>
              <h1 className="text-[42px] font-bold text-[var(--brand-foreground)] leading-[1.1]">
                {t("headlineEnd")}
              </h1>
            </div>
            <p className="text-[15px] text-[var(--grey-05)] leading-relaxed max-w-[360px]">
              {t("description")}
            </p>
            <div>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-[var(--brand-primary)] text-white font-bold text-[15px] px-8 py-3 rounded-full hover:bg-[#d42a20] transition-colors"
              >
                {t("cta")}
              </a>
            </div>
          </div>

          {/* ── Columna derecha — Hero visual (proporciones fiel a Figma) ── */}
          {/* Contenedor Figma: ~675px ancho x 565px alto — escalamos proporcionalmente */}
          <div className="relative w-full" style={{ paddingBottom: "83.7%" /* 565/675 */ }}>
            <div className="absolute inset-0">

              {/* Shape naranja */}
              <div className="absolute bg-[var(--brand-secondary)] rounded-[10%] inset-20" />

              {/* Imagen chef — Figma: left:18% top:0 w:87% h:97.9% — sobresale por arriba */}
              <div
                className="absolute z-[2]"
                style={{
                  left: "18.1%",
                  top: 0,
                  width: "87%",
                  height: "97.9%",
                }}
              >
                <Image
                  src="/images/hero.png"
                  alt="Chef La Habana Dubai"
                  fill
                  className="object-contain object-bottom"
                  priority
                />
              </div>

              {/* Floating card — Delivery */}
              <div className="absolute z-[3] bg-white rounded-[14px] shadow-[0px_2px_4px_rgba(0,0,0,0.08)] px-4 py-2.5 flex items-center gap-3 left-4 top-16">
                <div className="w-10 h-10 bg-[var(--brand-primary)]/10 rounded-full flex items-center justify-center shrink-0">
                  <Rocket size={18} className="text-[var(--brand-primary)]" />
                </div>
                <div>
                  <p className="text-[14px] font-bold text-[#404040] leading-tight">Delivery</p>
                  <p className="text-[12px] font-medium text-[#666]">in 30 mint</p>
                </div>
              </div>

              {/* Floating card — Ali Ahmad */}
              <div className="absolute z-[3] bg-white rounded-[14px] shadow-[0px_2px_4px_rgba(0,0,0,0.08)] px-4 py-2.5 flex items-center gap-3 left-0 bottom-8">
                <div className="w-10 h-10 rounded-full bg-[var(--grey-09)] shrink-0 flex items-center justify-center text-base border border-[#2d2d2d]">
                  👤
                </div>
                <div className="flex flex-col gap-1">
                  <p className="text-[14px] font-bold text-[#404040] leading-tight whitespace-nowrap">{t("reviewer.name")}</p>
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1">
                      <Star size={12} className="text-[var(--brand-secondary)] fill-[var(--brand-secondary)]" />
                      <span className="text-[12px] font-medium text-[#666]">{t("reviewer.rating")}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Heart size={11} className="text-[var(--brand-primary)] fill-[var(--brand-primary)]" />
                      <span className="text-[12px] font-medium text-[#666]">{t("reviewer.likes")}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating card — Location */}
              <div className="absolute z-[3] bg-white rounded-[14px] shadow-[0px_2px_4px_rgba(0,0,0,0.08)] px-4 py-2.5 flex items-center gap-3 right-0 bottom-8">
                <div className="w-10 h-10 bg-[var(--brand-secondary)]/20 rounded-full flex items-center justify-center shrink-0">
                  <MapPin size={18} className="text-[var(--brand-secondary)]" />
                </div>
                <div>
                  <p className="text-[14px] font-bold text-[#404040] leading-tight">Location</p>
                  <p className="text-[12px] font-medium text-[#666]">at destination</p>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
