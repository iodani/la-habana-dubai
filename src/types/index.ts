// ============================================
// La Habana Dubai — Interfaces TypeScript
// Dominio del negocio — v1.0
// ============================================

// Plato del menú
export interface Dish {
  id: string;
  name: string;
  description: string;
  price: number;
  currency: string;
  image: string;
  rating: number;
  reviewCount: number;
  isNew?: boolean;
  isBestSeller?: boolean;
  category: DishCategory;
}

export type DishCategory =
  | "main"
  | "appetizer"
  | "dessert"
  | "drink"
  | "special";

// Feature card (sección de características)
export interface Feature {
  id: string;
  icon: string;
  titleKey: string;
  descriptionKey: string;
  learnMoreKey: string;
  href: string;
  highlighted?: boolean; // Fast Delivery está en rojo en el diseño
}

// Razón "Why Choose Us"
export interface WhyChooseItem {
  id: string;
  icon: string;
  titleKey: string;
  descriptionKey: string;
}

// Testimonio de cliente
export interface Testimonial {
  id: string;
  name: string;
  role: string;
  avatar: string;
  comment: string;
  rating: number;
}

// Evento / Catering
export interface EventService {
  id: string;
  titleKey: string;
  descriptionKey: string;
  icon: string;
}

// Link de navegación
export interface NavLink {
  key: string;
  href: string;
  isExternal?: boolean;
}

// Link de footer
export interface FooterLink {
  labelKey: string;
  href: string;
  isExternal?: boolean;
  isNew?: boolean;
}

export interface FooterColumn {
  titleKey: string;
  links: FooterLink[];
}
