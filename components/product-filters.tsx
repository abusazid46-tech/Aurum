"use client";

import { Search, SlidersHorizontal, X } from "lucide-react";
import { useMemo, useState } from "react";
import { products } from "@/data/site";
import type { ProductCategory } from "@/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ProductCard } from "@/components/product-card";

const categories = ["All", ...Array.from(new Set(products.map((product) => product.category)))] as const;
const finishes = ["All", ...Array.from(new Set(products.map((product) => product.finish)))];
const colors = ["All", ...Array.from(new Set(products.map((product) => product.color)))];
const brands = ["All", ...Array.from(new Set(products.map((product) => product.brand)))];
const sizes = ["All", ...Array.from(new Set(products.map((product) => product.size)))];
const priceRanges = ["All", "Premium", "Luxury", "Signature"];

type ProductFiltersProps = {
  initialCategory?: string;
};

export function ProductFilters({ initialCategory }: ProductFiltersProps) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState(initialCategory || "All");
  const [finish, setFinish] = useState("All");
  const [color, setColor] = useState("All");
  const [brand, setBrand] = useState("All");
  const [size, setSize] = useState("All");
  const [priceRange, setPriceRange] = useState("All");
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesSearch = [product.name, product.sku, product.category, product.finish, product.brand]
        .join(" ")
        .toLowerCase()
        .includes(search.toLowerCase());

      return (
        matchesSearch &&
        (category === "All" || product.category === (category as ProductCategory)) &&
        (finish === "All" || product.finish === finish) &&
        (color === "All" || product.color === color) &&
        (brand === "All" || product.brand === brand) &&
        (size === "All" || product.size === size) &&
        (priceRange === "All" || product.priceRange === priceRange)
      );
    });
  }, [brand, category, color, finish, priceRange, search, size]);

  function resetFilters() {
    setSearch("");
    setCategory("All");
    setFinish("All");
    setColor("All");
    setBrand("All");
    setSize("All");
    setPriceRange("All");
  }

  const filterPanel = (
    <div className="grid gap-5">
      <div className="flex items-center justify-between">
        <h2 className="font-display text-2xl">Filters</h2>
        <Button variant="ghost" size="sm" onClick={resetFilters}>
          Reset
        </Button>
      </div>
      <FilterSelect label="Category" value={category} onChange={setCategory} options={[...categories]} />
      <FilterSelect label="Size" value={size} onChange={setSize} options={sizes} />
      <FilterSelect label="Finish" value={finish} onChange={setFinish} options={finishes} />
      <FilterSelect label="Color" value={color} onChange={setColor} options={colors} />
      <FilterSelect label="Price Range" value={priceRange} onChange={setPriceRange} options={priceRanges} />
      <FilterSelect label="Brand" value={brand} onChange={setBrand} options={brands} />
    </div>
  );

  return (
    <div className="container">
      <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative max-w-2xl flex-1">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
          <Input
            className="h-14 rounded-lg pl-12 text-base shadow-luxe"
            placeholder="Search by product, SKU, finish or brand"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>
        <Button className="lg:hidden" variant="outline" onClick={() => setShowMobileFilters(true)}>
          <SlidersHorizontal className="h-4 w-4" />
          Filters
        </Button>
        <div className="text-sm text-muted-foreground">{filteredProducts.length} products curated</div>
      </div>

      {showMobileFilters ? (
        <div className="fixed inset-0 z-50 bg-black/45 p-4 backdrop-blur-sm lg:hidden">
          <div className="ml-auto h-full max-w-sm overflow-y-auto rounded-lg bg-background p-5 shadow-luxe">
            <div className="mb-4 flex justify-end">
              <Button variant="ghost" size="icon" onClick={() => setShowMobileFilters(false)} aria-label="Close filters">
                <X className="h-5 w-5" />
              </Button>
            </div>
            {filterPanel}
          </div>
        </div>
      ) : null}

      <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
        <aside className="hidden h-fit rounded-lg border bg-card p-5 shadow-sm lg:block">{filterPanel}</aside>
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {filteredProducts.map((product) => (
            <ProductCard product={product} key={product.id} />
          ))}
          {filteredProducts.length === 0 ? (
            <div className="col-span-full rounded-lg border bg-card p-10 text-center">
              <h3 className="font-display text-2xl">No products found</h3>
              <p className="mt-2 text-muted-foreground">Try clearing filters or searching a broader finish, brand or category.</p>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}

function FilterSelect({
  label,
  value,
  onChange,
  options
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: readonly string[];
}) {
  return (
    <label className="grid gap-2 text-sm font-medium">
      {label}
      <select
        className="h-11 rounded-md border bg-background px-3 text-sm outline-none transition focus:ring-2 focus:ring-ring"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
  );
}
