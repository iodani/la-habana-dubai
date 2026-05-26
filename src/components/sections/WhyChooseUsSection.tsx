"use client";

import { useTranslations } from "next-intl";
import Image from "next/image";

// Assets locales
const ICON_01 = "https://www.figma.com/api/mcp/asset/d7b35c89-3ae7-4907-b514-ea63b9ecf558";
const ICON_02 = "https://www.figma.com/api/mcp/asset/5cfd9075-23cf-4008-a492-2eca98cd7127";
const ICON_03 = "https://www.figma.com/api/mcp/asset/4caaa0a5-8df7-4d42-a170-cb706f1c97aa";

const ICONS = [ICON_01, ICON_02, ICON_03];
const ITEM_KEYS = ["convenient", "variety", "authentic"] as const;

export function WhyChooseUsSection() {
  const t = useTranslations("whyUs");

  return (
    <section id="about" className="w-full bg-[var(--brand-bg)] py-14">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          {/* ── Columna izquierda — Imagen ── */}
          <div className="relative w-full h-[480px] rounded-[20px] overflow-hidden">
            <Image
              src="/images/why.png"
              alt="Why Choose Us"
              fill
              className="object-cover"
            />
          </div>

          {/* ── Columna derecha — Título + items ── */}
          <div className="flex flex-col gap-8">

            <h2 className="text-[36px] font-bold text-[#2d2d2d] leading-[1.2]">
              {t("title")}
            </h2>

            <div className="flex flex-col gap-8">
              {ITEM_KEYS.map((key, i) => (
                <div key={key} className="flex gap-5 items-start">

                  {/* Ícono circular blanco con sombra */}
                  <div className="bg-white rounded-full shadow-[0px_2px_4px_rgba(0,0,0,0.08)] w-14 h-14 shrink-0 flex items-center justify-center">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={ICONS[i]}
                      alt={t(`items.${key}.title`)}
                      className="w-7 h-7 object-contain"
                    />
                  </div>

                  {/* Texto */}
                  <div className="flex flex-col gap-1.5 pt-1">
                    <p className="text-[18px] font-semibold text-black leading-[1.2]">
                      {t(`items.${key}.title`)}
                    </p>
                    <p className="text-[14px] font-medium text-[#404040] leading-[1.5]">
                      {t(`items.${key}.description`)}
                    </p>
                  </div>

                </div>
              ))}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
