"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { ChevronDown, Menu, MessageCircle, Search, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { categories, navItems } from "@/data/site";
import { cn } from "@/lib/utils";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { Button } from "@/components/ui/button";

export function Navbar() {
  const pathname = usePathname();

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-background/72 backdrop-blur-xl">
      <div className="container flex h-20 items-center justify-between">
        <Link href="/" className="group flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-md bg-noir-panel font-display text-lg text-stonegold shadow-glow">
            A
          </span>
          <span>
            <span className="block font-display text-xl leading-none">Aurum</span>
            <span className="text-[11px] font-semibold uppercase tracking-[0.28em] text-muted-foreground">Surface Studio</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "rounded-md px-4 py-2 text-sm font-medium text-muted-foreground transition hover:bg-accent hover:text-foreground",
                pathname === item.href && "bg-accent text-foreground"
              )}
            >
              {item.label}
            </Link>
          ))}
          <div className="group relative">
            <button className="flex items-center gap-1 rounded-md px-4 py-2 text-sm font-medium text-muted-foreground transition hover:bg-accent hover:text-foreground">
              Collections <ChevronDown className="h-4 w-4" />
            </button>
            <div className="invisible absolute left-0 top-full w-[560px] translate-y-3 rounded-lg border bg-background/95 p-3 opacity-0 shadow-luxe backdrop-blur-xl transition group-hover:visible group-hover:translate-y-2 group-hover:opacity-100">
              <div className="grid grid-cols-2 gap-2">
                {categories.map((category) => (
                  <Link key={category.title} href={category.href} className="rounded-md p-3 transition hover:bg-accent">
                    <span className="font-semibold">{category.title}</span>
                    <span className="mt-1 block text-xs leading-5 text-muted-foreground">{category.description}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Button variant="ghost" size="icon" asChild>
            <Link href="/products" aria-label="Search products">
              <Search className="h-4 w-4" />
            </Link>
          </Button>
          <Button variant="whatsapp" asChild>
            <a href={buildWhatsAppUrl("Hello, I want retailer pricing and catalog details.")} target="_blank" rel="noreferrer">
              <MessageCircle className="h-4 w-4" />
              WhatsApp
            </a>
          </Button>
        </div>

        <Dialog.Root>
          <Dialog.Trigger asChild>
            <Button className="lg:hidden" variant="outline" size="icon" aria-label="Open menu">
              <Menu className="h-5 w-5" />
            </Button>
          </Dialog.Trigger>
          <Dialog.Portal>
            <Dialog.Overlay className="fixed inset-0 z-50 bg-black/45 backdrop-blur-sm" />
            <Dialog.Content className="fixed right-0 top-0 z-50 h-dvh w-[86vw] max-w-sm border-l bg-background p-6 shadow-luxe">
              <div className="flex items-center justify-between">
                <Dialog.Title className="font-display text-2xl">Aurum</Dialog.Title>
                <Dialog.Close asChild>
                  <Button variant="ghost" size="icon" aria-label="Close menu">
                    <X className="h-5 w-5" />
                  </Button>
                </Dialog.Close>
              </div>
              <div className="mt-8 grid gap-2">
                {navItems.map((item) => (
                  <Dialog.Close asChild key={item.href}>
                    <Link className="rounded-md px-3 py-3 text-base font-medium hover:bg-accent" href={item.href}>
                      {item.label}
                    </Link>
                  </Dialog.Close>
                ))}
              </div>
              <div className="mt-8 border-t pt-6">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">Collections</p>
                <div className="mt-3 grid gap-2">
                  {categories.map((category) => (
                    <Dialog.Close asChild key={category.title}>
                      <Link className="rounded-md px-3 py-2 text-sm hover:bg-accent" href={category.href}>
                        {category.title}
                      </Link>
                    </Dialog.Close>
                  ))}
                </div>
              </div>
              <Button className="mt-8 w-full" variant="whatsapp" asChild>
                <a href={buildWhatsAppUrl("Hello, I want to connect with your retailer ordering team.")} target="_blank" rel="noreferrer">
                  <MessageCircle className="h-4 w-4" />
                  Order via WhatsApp
                </a>
              </Button>
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog.Root>
      </div>
    </header>
  );
}
