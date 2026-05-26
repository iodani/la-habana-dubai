"use client";

import { useTranslations } from "next-intl";

// Íconos extraídos directamente del Figma — node 1:359
// Reemplazar por assets locales en public/images/features/ cuando estén disponibles
const FEATURE_ICONS = {
  quality: "https://www.figma.com/api/mcp/asset/a24bb544-ceb1-426f-8ef9-8f3218c02f6c",
  delivery: "https://www.figma.com/api/mcp/asset/129708dc-38da-4694-b258-f4370516506d",
  cash: "https://www.figma.com/api/mcp/asset/9f478a27-6657-42a8-9f75-c91306ff271c",
  checkout: "https://www.figma.com/api/mcp/asset/5779630c-e9b1-4da8-a607-4f0a6f0d6871",
};

interface FeatureCardProps {
  icon: string;
  title: string;
  description: string;
  learnMore: string;
  highlighted?: boolean; // Fast Delivery — "Learn More" en rojo
}

function FeatureCard({ icon, title, description, learnMore, highlighted }: FeatureCardProps) {
  return (
    <div className="bg-white rounded-[20px] shadow-[0px_2px_4px_rgba(0,0,0,0.08)] flex flex-col items-center gap-[18px] py-[22px] px-4">
      {/* Ícono */}
      <div className="w-[80px] h-[80px] relative shrink-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={icon} alt={title} className="w-full h-full object-contain" />
      </div>

      {/* Título + descripción */}
      <div className="flex flex-col items-center gap-3 w-full">
        <p className="text-[18px] font-semibold text-black text-center leading-[1.2]">
          {title}
        </p>
        <p className="text-[13px] font-medium text-[#666] text-center leading-[1.4]">
          {description}
        </p>
      </div>

      {/* Learn More */}
      <p
        className={`text-[14px] font-bold text-center leading-[1.2] cursor-pointer hover:opacity-80 transition-opacity ${
          highlighted ? "text-[var(--brand-primary)]" : "text-[#2d2d2d]"
        }`}
      >
        {learnMore}
      </p>
    </div>
  );
}

export function FeaturesSection() {
  const t = useTranslations("features");

  const features = [
    { key: "quality", icon: FEATURE_ICONS.quality, highlighted: false },
    { key: "delivery", icon: FEATURE_ICONS.delivery, highlighted: true },
    { key: "cash", icon: FEATURE_ICONS.cash, highlighted: false },
    { key: "checkout", icon: FEATURE_ICONS.checkout, highlighted: false },
  ] as const;

  return (
    <section id="foods" className="w-full bg-[var(--brand-bg)] py-10">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature) => (
            <FeatureCard
              key={feature.key}
              icon={feature.icon}
              title={t(`items.${feature.key}.title`)}
              description={t(`items.${feature.key}.description`)}
              learnMore={t(`items.${feature.key}.learnMore`)}
              highlighted={feature.highlighted}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
