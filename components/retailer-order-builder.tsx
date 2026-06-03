"use client";

import { Minus, Plus, Send } from "lucide-react";
import { FormEvent, useMemo, useState } from "react";
import { products } from "@/data/site";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

type Cart = Record<string, number>;

export function RetailerOrderBuilder() {
  const [cart, setCart] = useState<Cart>({});
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [location, setLocation] = useState("");
  const [notes, setNotes] = useState("");

  const selectedItems = useMemo(
    () =>
      Object.entries(cart)
        .map(([id, quantity]) => ({ product: products.find((item) => item.id === id), quantity }))
        .filter((item): item is { product: (typeof products)[number]; quantity: number } => Boolean(item.product) && item.quantity > 0),
    [cart]
  );

  function updateQuantity(productId: string, quantity: number) {
    setCart((current) => ({
      ...current,
      [productId]: Math.max(0, quantity)
    }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const productLines =
      selectedItems.length > 0
        ? selectedItems.map((item) => `- ${item.product.name} (${item.product.sku}) x ${item.quantity}`).join("\n")
        : "- Please help me shortlist products for bulk order";

    const message = [
      "Hello, I want to place a bulk order.",
      "",
      "Products:",
      productLines,
      "",
      `Retailer Name: ${name}`,
      `Phone: ${phone}`,
      `Location: ${location}`,
      notes ? `Notes: ${notes}` : "",
      "",
      "Please share dealer pricing, availability and delivery timeline."
    ]
      .filter(Boolean)
      .join("\n");

    window.open(buildWhatsAppUrl(message), "_blank", "noopener,noreferrer");
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-8 lg:grid-cols-[1.25fr_.85fr]">
      <div className="overflow-hidden rounded-lg border bg-card shadow-luxe">
        <div className="border-b p-5">
          <h2 className="font-display text-2xl">Bulk Product Selection</h2>
          <p className="mt-2 text-sm text-muted-foreground">Frontend demo order cart with WhatsApp message generation.</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="bg-muted/60 text-xs uppercase tracking-[0.14em] text-muted-foreground">
              <tr>
                <th className="px-5 py-4">Product</th>
                <th className="px-5 py-4">Category</th>
                <th className="px-5 py-4">Finish</th>
                <th className="px-5 py-4">Qty</th>
              </tr>
            </thead>
            <tbody>
              {products.slice(0, 7).map((product) => {
                const quantity = cart[product.id] || 0;
                return (
                  <tr key={product.id} className="border-t">
                    <td className="px-5 py-4">
                      <div className="font-semibold">{product.name}</div>
                      <div className="mt-1 text-xs text-muted-foreground">{product.sku}</div>
                    </td>
                    <td className="px-5 py-4">{product.category}</td>
                    <td className="px-5 py-4">{product.finish}</td>
                    <td className="px-5 py-4">
                      <div className="flex w-36 items-center rounded-md border">
                        <Button type="button" variant="ghost" size="icon" onClick={() => updateQuantity(product.id, quantity - 1)}>
                          <Minus className="h-4 w-4" />
                        </Button>
                        <input
                          className="h-10 w-12 bg-transparent text-center outline-none"
                          value={quantity}
                          onChange={(event) => updateQuantity(product.id, Number(event.target.value) || 0)}
                          inputMode="numeric"
                        />
                        <Button type="button" variant="ghost" size="icon" onClick={() => updateQuantity(product.id, quantity + 10)}>
                          <Plus className="h-4 w-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <div className="h-fit rounded-lg border bg-card p-5 shadow-luxe">
        <h2 className="font-display text-2xl">Retailer Details</h2>
        <div className="mt-5 grid gap-4">
          <Input required placeholder="Retailer Name" value={name} onChange={(event) => setName(event.target.value)} />
          <Input required placeholder="Phone" value={phone} onChange={(event) => setPhone(event.target.value)} />
          <Input required placeholder="Location" value={location} onChange={(event) => setLocation(event.target.value)} />
          <Textarea placeholder="Notes, delivery timeline or preferred brands" value={notes} onChange={(event) => setNotes(event.target.value)} />
          <div className="rounded-md bg-muted/60 p-4 text-sm text-muted-foreground">
            {selectedItems.length} product lines selected. The submitted enquiry opens directly in WhatsApp.
          </div>
          <Button type="submit" variant="whatsapp" size="lg">
            <Send className="h-4 w-4" />
            Generate WhatsApp Order
          </Button>
        </div>
      </div>
    </form>
  );
}
