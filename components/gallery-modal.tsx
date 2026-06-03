"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { X, ZoomIn } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { Button } from "@/components/ui/button";

export function GalleryModal({ images, title }: { images: string[]; title: string }) {
  const [active, setActive] = useState(images[0]);

  return (
    <div className="grid gap-4">
      <Dialog.Root>
        <Dialog.Trigger asChild>
          <button className="group relative aspect-[5/4] overflow-hidden rounded-lg bg-muted shadow-luxe">
            <Image src={active} alt={title} fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover transition duration-700 group-hover:scale-105" />
            <span className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-background/80 backdrop-blur">
              <ZoomIn className="h-5 w-5" />
            </span>
          </button>
        </Dialog.Trigger>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm" />
          <Dialog.Content className="fixed inset-4 z-50 grid place-items-center">
            <Dialog.Title className="sr-only">{title} gallery</Dialog.Title>
            <Dialog.Close asChild>
              <Button className="absolute right-0 top-0 z-10" variant="outline" size="icon" aria-label="Close gallery">
                <X className="h-5 w-5" />
              </Button>
            </Dialog.Close>
            <div className="relative h-[80vh] w-full max-w-6xl overflow-hidden rounded-lg">
              <Image src={active} alt={title} fill sizes="100vw" className="object-contain" />
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
      <div className="grid grid-cols-3 gap-3">
        {images.map((image) => (
          <button
            key={image}
            className="relative aspect-[4/3] overflow-hidden rounded-md border bg-muted"
            onClick={() => setActive(image)}
            aria-label={`View ${title} image`}
          >
            <Image src={image} alt={title} fill sizes="160px" className="object-cover" />
          </button>
        ))}
      </div>
    </div>
  );
}
