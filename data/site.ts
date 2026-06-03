import {
  BadgeCheck,
  Boxes,
  Building2,
  Clock3,
  Gem,
  Network,
  Sparkles,
  Truck
} from "lucide-react";
import type { Category, IconFeature, Product, Testimonial } from "@/types";

export const showroomPhone = "919876543210";

export const navItems = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/products" },
  { label: "Retailer Ordering", href: "/retailer-ordering" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" }
];

export const categories: Category[] = [
  {
    title: "Tiles",
    description: "Porcelain, vitrified and architectural wall surfaces.",
    image: "https://images.unsplash.com/photo-1600585154084-4e5fe7c39198?auto=format&fit=crop&w=1200&q=80",
    href: "/products?category=Tiles"
  },
  {
    title: "Sanitaryware",
    description: "Sculptural wash basins, WCs and premium bath ceramics.",
    image: "https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=1200&q=80",
    href: "/products?category=Sanitaryware"
  },
  {
    title: "Bath Fittings",
    description: "Matte black, brushed gold and chrome luxury fixtures.",
    image: "/images/bath-fitting.jpg",
    href: "/products?category=Bath%20Fittings"
  },
  {
    title: "Modular Kitchen",
    description: "Designer kitchens with hardware, shutters and storage.",
    image: "https://images.unsplash.com/photo-1556912173-3bb406ef7e77?auto=format&fit=crop&w=1200&q=80",
    href: "/products?category=Modular%20Kitchen"
  },
  {
    title: "Kitchen Accessories",
    description: "Pull-outs, organizers, baskets and smart storage systems.",
    image: "https://images.unsplash.com/photo-1556909211-36987daf7b4d?auto=format&fit=crop&w=1200&q=80",
    href: "/products?category=Kitchen%20Accessories"
  },
  {
    title: "Marble & Stone",
    description: "Natural stone, quartz and book-matched statement slabs.",
    image: "https://images.unsplash.com/photo-1615874694520-474822394e73?auto=format&fit=crop&w=1200&q=80",
    href: "/products?category=Marble%20%26%20Stone"
  }
];

export const products: Product[] = [
  {
    id: "p1",
    slug: "calacatta-oro-porcelain-slab",
    name: "Calacatta Oro Porcelain Slab",
    sku: "AUR-TIL-1208",
    category: "Tiles",
    brand: "Aurum Grande",
    finish: "Polished",
    color: "Ivory Gold",
    priceRange: "Signature",
    size: "1200 x 2400 mm",
    image: "https://images.unsplash.com/photo-1618221118493-9cfa1a1c00da?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1618221118493-9cfa1a1c00da?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1400&q=80"
    ],
    style: "Italian marble look",
    description: "A full-body porcelain slab with refined gold veining for statement living rooms, hotel lobbies and premium kitchens.",
    features: ["Book-match ready", "Stain resistant", "Low water absorption", "Rectified edges"],
    specifications: {
      Material: "Glazed vitrified porcelain",
      Thickness: "9 mm",
      Usage: "Floor, wall, countertop cladding",
      Warranty: "10 years limited"
    },
    availableSizes: ["600 x 1200 mm", "800 x 1600 mm", "1200 x 2400 mm"],
    finishOptions: ["Polished", "Silk matte", "Carved"]
  },
  {
    id: "p2",
    slug: "noir-fluted-wall-tile",
    name: "Noir Fluted Wall Tile",
    sku: "AUR-TIL-0842",
    category: "Tiles",
    brand: "Cera Forma",
    finish: "Structured Matte",
    color: "Charcoal",
    priceRange: "Luxury",
    size: "300 x 900 mm",
    image: "https://images.unsplash.com/photo-1616046229478-9901c5536a45?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1616046229478-9901c5536a45?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1618220252344-8ec99ec624b1?auto=format&fit=crop&w=1400&q=80"
    ],
    style: "Textured boutique wall",
    description: "A dramatic fluted wall tile designed for powder rooms, feature walls and retail display niches.",
    features: ["Tactile ribbed profile", "Easy vertical alignment", "Deep matte glaze", "Commercial-grade body"],
    specifications: {
      Material: "Ceramic wall tile",
      Thickness: "10 mm",
      Usage: "Interior wall",
      Warranty: "7 years limited"
    },
    availableSizes: ["300 x 600 mm", "300 x 900 mm"],
    finishOptions: ["Structured Matte"]
  },
  {
    id: "p3",
    slug: "rimless-smart-wc",
    name: "Rimless Smart WC",
    sku: "AUR-SAN-5021",
    category: "Sanitaryware",
    brand: "Klass Bath",
    finish: "Gloss White",
    color: "White",
    priceRange: "Premium",
    size: "Wall Hung",
    image: "https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=1400&q=80"
    ],
    style: "Minimal wall-hung sanitaryware",
    description: "A rimless WC with silent soft-close seat and hygienic glaze for premium residential and hospitality projects.",
    features: ["Rimless flush", "Soft-close seat", "Hygienic glaze", "Concealed installation"],
    specifications: {
      Material: "Vitreous china",
      Flush: "Dual flush compatible",
      Mounting: "Wall hung",
      Warranty: "10 years ceramic"
    },
    availableSizes: ["Compact", "Standard"],
    finishOptions: ["Gloss White", "Pearl Matte"]
  },
  {
    id: "p4",
    slug: "brushed-gold-rain-shower",
    name: "Brushed Gold Rain Shower",
    sku: "AUR-BAT-1907",
    category: "Bath Fittings",
    brand: "Hafele Select",
    finish: "Brushed Gold",
    color: "Gold",
    priceRange: "Signature",
    size: "300 mm",
    image: "/images/bath-fitting.jpg",
    gallery: [
      "/images/bath-fitting.jpg",
      "https://images.unsplash.com/photo-1595514535415-dae34f6b7e9d?auto=format&fit=crop&w=1400&q=80"
    ],
    style: "Spa shower fitting",
    description: "A refined ceiling or arm-mounted rain shower with anti-scale nozzles and durable PVD finish.",
    features: ["PVD coating", "Anti-scale nozzles", "High flow comfort", "Premium valve compatibility"],
    specifications: {
      Material: "Stainless steel",
      Finish: "Brushed PVD gold",
      Pressure: "1.5 bar minimum",
      Warranty: "5 years"
    },
    availableSizes: ["250 mm", "300 mm", "400 mm"],
    finishOptions: ["Brushed Gold", "Chrome", "Matte Black"]
  },
  {
    id: "p5",
    slug: "matte-lacquer-island-kitchen",
    name: "Matte Lacquer Island Kitchen",
    sku: "AUR-KIT-3301",
    category: "Modular Kitchen",
    brand: "Livspace Pro",
    finish: "Matte Lacquer",
    color: "Warm Grey",
    priceRange: "Signature",
    size: "Custom",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1556912173-3bb406ef7e77?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=1400&q=80"
    ],
    style: "Contemporary island kitchen",
    description: "A fully modular kitchen concept with soft-close hardware, quartz counters and architectural lighting-ready modules.",
    features: ["Soft-close drawers", "Quartz compatible", "Tall pantry option", "German hardware"],
    specifications: {
      Carcass: "BWP plywood",
      Shutter: "Matte lacquer",
      Countertop: "Quartz optional",
      Warranty: "10 years hardware"
    },
    availableSizes: ["L-shape", "Island", "Parallel", "U-shape"],
    finishOptions: ["Matte Lacquer", "Veneer", "Acrylic", "Glass"]
  },
  {
    id: "p6",
    slug: "corner-pantry-pullout",
    name: "Corner Pantry Pullout",
    sku: "AUR-ACC-7734",
    category: "Kitchen Accessories",
    brand: "Hafele Select",
    finish: "Anthracite",
    color: "Graphite",
    priceRange: "Luxury",
    size: "600 mm cabinet",
    image: "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1556909211-36987daf7b4d?auto=format&fit=crop&w=1400&q=80"
    ],
    style: "Smart storage hardware",
    description: "A heavy-duty corner pullout system for premium kitchens where storage access and durability matter.",
    features: ["Soft-close runners", "Adjustable baskets", "High load rating", "Left or right installation"],
    specifications: {
      Material: "Powder-coated steel",
      Load: "Up to 35 kg",
      Cabinet: "600 mm corner unit",
      Warranty: "5 years"
    },
    availableSizes: ["450 mm", "600 mm", "900 mm"],
    finishOptions: ["Anthracite", "Chrome"]
  },
  {
    id: "p7",
    slug: "travertine-linear-stone",
    name: "Travertine Linear Stone",
    sku: "AUR-STO-6102",
    category: "Marble & Stone",
    brand: "Stone Atelier",
    finish: "Honed",
    color: "Sand Beige",
    priceRange: "Luxury",
    size: "18 mm slab",
    image: "https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1615874694520-474822394e73?auto=format&fit=crop&w=1400&q=80"
    ],
    style: "Natural stone slab",
    description: "Honed travertine with linear movement for calm, architectural walls, vanities and hospitality counters.",
    features: ["Natural veining", "Honed surface", "Slab selection available", "Premium sealing recommended"],
    specifications: {
      Material: "Natural travertine",
      Thickness: "18 mm",
      Usage: "Interior wall, vanity, counter",
      Origin: "Imported block"
    },
    availableSizes: ["Custom slab", "Cut to size"],
    finishOptions: ["Honed", "Leather", "Polished"]
  },
  {
    id: "p8",
    slug: "basalt-matte-floor-tile",
    name: "Basalt Matte Floor Tile",
    sku: "AUR-TIL-4320",
    category: "Tiles",
    brand: "Kajaria Luxe",
    finish: "Matte",
    color: "Basalt Grey",
    priceRange: "Premium",
    size: "600 x 1200 mm",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=1400&q=80"
    ],
    style: "Urban large-format tile",
    description: "A durable basalt-inspired vitrified tile for modern apartments, retail floors and office lobbies.",
    features: ["Anti-skid matte", "Rectified edge", "Easy maintenance", "Heavy traffic ready"],
    specifications: {
      Material: "Glazed vitrified tile",
      Thickness: "9 mm",
      Usage: "Floor and wall",
      Warranty: "8 years limited"
    },
    availableSizes: ["600 x 600 mm", "600 x 1200 mm", "800 x 1600 mm"],
    finishOptions: ["Matte", "Sugar", "Carving"]
  }
];

export const brands = [
  "Aurum Grande",
  "Kajaria Luxe",
  "Cera Forma",
  "Klass Bath",
  "Hafele Select",
  "Stone Atelier",
  "Livspace Pro",
  "Kohler Studio"
];

export const testimonials: Testimonial[] = [
  {
    quote: "The slab curation and quotation speed make bulk specification much easier for our retail counters.",
    name: "Rajesh Malhotra",
    role: "Tile Retailer, Jaipur"
  },
  {
    quote: "Their bathware display feels premium and the finish options are easy for clients to understand.",
    name: "Nisha Anand",
    role: "Interior Designer, Delhi NCR"
  },
  {
    quote: "A strong partner for architectural projects where stock depth, sampling and delivery discipline matter.",
    name: "Ar. Siddharth Rao",
    role: "Principal Architect, Mumbai"
  }
];

export const whyChooseUs: IconFeature[] = [
  {
    title: "Trusted Quality",
    description: "Curated materials from proven premium manufacturing and import partners.",
    icon: BadgeCheck
  },
  {
    title: "Bulk Supply",
    description: "Dealer-ready stock planning for apartments, retail counters and project supply.",
    icon: Boxes
  },
  {
    title: "Modern Designs",
    description: "Fresh architectural finishes selected for luxury Indian interiors.",
    icon: Sparkles
  },
  {
    title: "Fast Delivery",
    description: "Coordinated dispatch with practical timelines and transparent updates.",
    icon: Truck
  },
  {
    title: "Dealer Network",
    description: "B2B support for retailers, designers, architects and contractors.",
    icon: Network
  },
  {
    title: "Premium Brands",
    description: "Tiles, bathware and kitchen systems aligned with high-end project needs.",
    icon: Gem
  }
];

export const retailerBenefits: IconFeature[] = [
  {
    title: "Dealer Pricing",
    description: "Structured margins and fast quotations for recurring retail orders.",
    icon: Gem
  },
  {
    title: "Priority Dispatch",
    description: "Bulk orders are planned with stock visibility and delivery coordination.",
    icon: Clock3
  },
  {
    title: "Partnership Support",
    description: "Sampling, catalog assistance and premium product education for counters.",
    icon: Building2
  }
];

export function getProductBySlug(slug: string) {
  return products.find((product) => product.slug === slug);
}

export function getRelatedProducts(product: Product) {
  return products
    .filter((item) => item.category === product.category && item.id !== product.id)
    .concat(products.filter((item) => item.category !== product.category))
    .slice(0, 3);
}
