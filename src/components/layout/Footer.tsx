"use client";

import { useTranslations } from "next-intl";
import { ArrowUpRight } from "lucide-react";
import { SOCIAL_LINKS, getWhatsAppUrl } from "@/lib/constants";

// Badge "New" — fiel al diseño Figma
function NewBadge() {
  return (
    <span className="bg-[#fef4e5] border border-[#ff9e0c] text-[#ff9e0c] text-[12px] font-normal px-2.5 py-0.5 rounded-full whitespace-nowrap">
      New
    </span>
  );
}

interface FooterLinkProps {
  href: string;
  label: string;
  isNew?: boolean;
  isExternal?: boolean;
}

function FooterLink({ href, label, isNew, isExternal }: FooterLinkProps) {
  return (
    <a
      href={href}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noopener noreferrer" : undefined}
      className="flex items-center gap-2 text-[#5c5c5c] text-[14px] font-normal leading-[1.2] hover:text-[var(--brand-primary)] transition-colors"
    >
      <span>{label}</span>
      {isNew && <NewBadge />}
      {isExternal && <ArrowUpRight size={14} />}
    </a>
  );
}

// Columnas del footer — adaptadas al negocio La Habana Dubai
const FOOTER_COLUMNS = [
  {
    title: "Menú",
    links: [
      { label: "Platos Principales", href: "#menu" },
      { label: "Entradas", href: "#menu" },
      { label: "Postres", href: "#menu" },
      { label: "Bebidas", href: "#menu" },
      { label: "Especiales", href: "#menu", isNew: true },
    ],
  },
  {
    title: "Eventos",
    links: [
      { label: "Catering", href: "#contact" },
      { label: "Bodas", href: "#contact" },
      { label: "Eventos Corporativos", href: "#contact" },
      { label: "Fiestas Privadas", href: "#contact" },
      { label: "Cotización", href: "#contact", isExternal: false },
    ],
  },
  {
    title: "Contacto",
    links: [
      { label: "WhatsApp", href: getWhatsAppUrl(), isExternal: true },
      { label: "Instagram", href: SOCIAL_LINKS.instagram, isExternal: true },
      { label: "Facebook", href: SOCIAL_LINKS.facebook, isExternal: true },
      { label: "TikTok", href: SOCIAL_LINKS.tiktok, isExternal: true },
      { label: "Ubicación", href: "#contact" },
    ],
  },
  {
    title: "Información",
    links: [
      { label: "Sobre Nosotros", href: "#about" },
      { label: "Nuestra Historia", href: "#about" },
      { label: "Nuestro Equipo", href: "#about" },
      { label: "Trabaja con Nosotros", href: "#contact", isNew: true },
      { label: "Prensa", href: "#contact", isExternal: false },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacidad", href: "#" },
      { label: "Términos", href: "#" },
      { label: "Cookies", href: "#" },
    ],
  },
];

export function Footer() {
  const t = useTranslations("newsletter");

  return (
    <footer className="w-full bg-white border-t border-[rgba(240,51,40,0.2)]">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16 flex flex-col gap-16">

        {/* ── Newsletter ── */}
        <div className="flex flex-col gap-8">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            {/* Texto */}
            <div className="flex flex-col gap-2">
              <p className="text-[22px] font-bold text-[#101113] leading-[1.2]">
                {t("title")}{" "}
                <span className="text-[var(--brand-primary)]">{t("titleHighlight")}</span>
              </p>
              <p className="text-[14px] font-medium text-[#5c5c5c] leading-[1.5]">
                {t("subtitle")}
              </p>
            </div>

            {/* Input + botón */}
            <div className="flex gap-3 items-center shrink-0">
              <input
                type="email"
                placeholder={t("placeholder")}
                className="border border-[#d6d6d6] rounded-lg px-4 py-3 text-[13px] text-[#5c5c5c] w-[280px] outline-none focus:border-[var(--brand-primary)] transition-colors"
              />
              <button className="bg-[var(--brand-primary)] text-white text-[13px] font-normal px-5 py-3 rounded-lg hover:bg-[#d42a20] transition-colors whitespace-nowrap">
                {t("cta")}
              </button>
            </div>
          </div>

          {/* Divider */}
          <div className="h-px bg-[#e6e6e6] w-full" />
        </div>

        {/* ── Columnas de links ── */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8">
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.title} className="flex flex-col gap-4">
              <p className="text-[14px] font-medium text-[#1f1f1f] leading-[1.2]">
                {col.title}
              </p>
              <div className="flex flex-col gap-3">
                {col.links.map((link) => (
                  <FooterLink
                    key={link.label}
                    href={link.href}
                    label={link.label}
                    isNew={link.isNew}
                    isExternal={link.isExternal}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* ── Bottom bar ── */}
        <div className="flex flex-col gap-6">
          <div className="h-px bg-[#e6e6e6] w-full" />
          <div className="flex items-center justify-between">
            {/* Logo pequeño */}
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 bg-[var(--brand-primary)] rounded-lg flex items-center justify-center">
                <span className="text-white text-xs font-bold">LH</span>
              </div>
              <span className="text-[13px] font-bold text-[var(--brand-primary)]">La Habana Dubai</span>
            </div>

            {/* Links legales */}
            <div className="flex items-center gap-8">
              {["English", "Privacy", "Legal"].map((item) => (
                <a key={item} href="#" className="text-[12px] text-[#5c5f66] hover:text-[var(--brand-primary)] transition-colors">
                  {item}
                </a>
              ))}
            </div>

            {/* Copyright */}
            <p className="text-[12px] text-[#a6a7ab] whitespace-nowrap">
              © 2025 La Habana Dubai. All Rights Reserved.
            </p>
          </div>
        </div>

      </div>
    </footer>
  );
}
