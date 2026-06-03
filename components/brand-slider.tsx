import { brands } from "@/data/site";

export function BrandSlider() {
  const looped = [...brands, ...brands];

  return (
    <div className="overflow-hidden border-y bg-background/70 py-7">
      <div className="flex w-max animate-marquee gap-6">
        {looped.map((brand, index) => (
          <div
            key={`${brand}-${index}`}
            className="grid h-16 min-w-48 place-items-center rounded-md border bg-card px-7 font-display text-lg text-muted-foreground shadow-sm"
          >
            {brand}
          </div>
        ))}
      </div>
    </div>
  );
}
