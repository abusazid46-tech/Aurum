import type { LucideIcon } from "lucide-react";

export type ProductCategory =
  | "Tiles"
  | "Sanitaryware"
  | "Bath Fittings"
  | "Modular Kitchen"
  | "Kitchen Accessories"
  | "Marble & Stone";

export type Product = {
  id: string;
  slug: string;
  name: string;
  sku: string;
  category: ProductCategory;
  brand: string;
  finish: string;
  color: string;
  priceRange: "Premium" | "Luxury" | "Signature";
  size: string;
  image: string;
  gallery: string[];
  style: string;
  description: string;
  features: string[];
  specifications: Record<string, string>;
  availableSizes: string[];
  finishOptions: string[];
};

export type Category = {
  title: ProductCategory;
  description: string;
  image: string;
  href: string;
};

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
};

export type IconFeature = {
  title: string;
  description: string;
  icon: LucideIcon;
};
