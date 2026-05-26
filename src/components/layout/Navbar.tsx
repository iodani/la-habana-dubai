"use client";

import { useState } from "react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { Menu, X } from "lucide-react";
import { NAV_LINKS } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function Navbar() {
  const t = useTranslations("nav");
  const [isOpen, setIsOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("home");

  return (
    <header className="sticky top-0 z-50 w-full bg-[var(--brand-bg)] shadow-[0px_2px_8px_rgba(0,0,0,0.06)]">
      <nav className="max-w-7xl mx-auto px-6 lg:px-10 h-[72px] flex items-center justify-between">

        {/* ── Logo ── */}
        <Link
          href="#home"
          className="flex items-center gap-2 shrink-0"
          onClick={() => setActiveLink("home")}
        >
          {/* Ícono: cuadrado rojo redondeado con símbolo de restaurante — Figma */}
          <div className="w-10 h-10 bg-[var(--brand-primary)] rounded-xl flex items-center justify-center shrink-0">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              {/* Cara sonriente en bowl — fiel al ícono del diseño */}
              <circle cx="12" cy="13" r="7" fill="white" />
              <path
                d="M9 13.5c0 1.657 1.343 2.5 3 2.5s3-.843 3-2.5"
                stroke="var(--brand-primary)"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              <circle cx="10" cy="12" r="0.75" fill="var(--brand-primary)" />
              <circle cx="14" cy="12" r="0.75" fill="var(--brand-primary)" />
              <path
                d="M5 9h14"
                stroke="white"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </div>
          {/* Nombre de marca */}
          <span className="text-[22px] font-bold text-[var(--brand-primary)] leading-none">
            La Habana
          </span>
        </Link>

        {/* ── Nav links desktop ── */}
        <ul className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <li key={link.key}>
              <a
                href={link.href}
                onClick={() => setActiveLink(link.key)}
                className={cn(
                  "relative text-[15px] font-semibold transition-colors pb-1",
                  activeLink === link.key
                    ? "text-[var(--brand-primary)]"
                    : "text-[var(--brand-foreground)] hover:text-[var(--brand-primary)]"
                )}
              >
                {t(link.key)}
                {/* Underline activo — fiel al diseño Figma */}
                {activeLink === link.key && (
                  <span className="absolute -bottom-0.5 left-0 w-full h-[2.5px] bg-[var(--brand-primary)] rounded-full" />
                )}
              </a>
            </li>
          ))}
        </ul>

        {/* ── Botón Login desktop ── */}
        <div className="hidden md:flex items-center">
          <a
            href="#contact"
            className={cn(
              "text-[15px] font-bold px-6 py-2 rounded-full border-2 transition-colors",
              "border-[var(--brand-primary)] text-[var(--brand-primary)]",
              "hover:bg-[var(--brand-primary)] hover:text-white"
            )}
          >
            {t("login")}
          </a>
        </div>

        {/* ── Hamburger mobile ── */}
        <button
          className="md:hidden p-2 text-[var(--brand-foreground)]"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* ── Mobile menu ── */}
      {isOpen && (
        <div className="md:hidden bg-[var(--brand-bg)] border-t border-[var(--grey-07)] px-6 py-4 flex flex-col gap-1">
          {NAV_LINKS.map((link) => (
            <a
              key={link.key}
              href={link.href}
              onClick={() => {
                setActiveLink(link.key);
                setIsOpen(false);
              }}
              className={cn(
                "text-[16px] font-semibold py-3 border-b border-[var(--grey-09)] transition-colors",
                activeLink === link.key
                  ? "text-[var(--brand-primary)]"
                  : "text-[var(--brand-foreground)]"
              )}
            >
              {t(link.key)}
            </a>
          ))}
          <div className="pt-4">
            <a
              href="#contact"
              className="inline-block text-[15px] font-bold px-6 py-2 rounded-full border-2 border-[var(--brand-primary)] text-[var(--brand-primary)]"
              onClick={() => setIsOpen(false)}
            >
              {t("login")}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
