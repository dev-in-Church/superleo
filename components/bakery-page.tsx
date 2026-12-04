import Image from "next/image";
import Link from "next/link";
import type { ComponentType } from "react";
import { ArrowLeft, Cake, Clock, Cookie, Wheat } from "lucide-react";
import { SiteHeader } from "./site-header";

type BakeryItem = {
  name: string;
  text: string;
  icon: ComponentType<{ className?: string }>;
  /** Optional photo, e.g. "/bakery/bread.jpg" (files go in /public/bakery).
   *  Leave undefined to show the icon placeholder. */
  image?: string;
};

const bakeryItems: BakeryItem[] = [
  {
    name: "Fresh bread",
    text: "Loaves and rolls for everyday tables.",
    icon: Wheat,
    // image: "/bakery/bread.jpg",
  },
  {
    name: "Celebration cakes",
    text: "Cakes for birthdays and special days.",
    icon: Cake,
    // image: "/bakery/cakes.jpg",
  },
  {
    name: "Pastries & cookies",
    text: "Sweet and savoury bites, ready to grab.",
    icon: Cookie,
    // image: "/bakery/pastries.jpg",
  },
];

export function BakeryPage() {
  return (
    <>
      <SiteHeader />
      <main className="overflow-x-clip bg-[#f7f9f5] px-4 pb-20 pt-28 text-[#17372d] sm:px-6 sm:pb-24 sm:pt-36 lg:px-10">
        <div className="mx-auto max-w-5xl">
          <section className="max-w-2xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-[#fbe3b4] px-3 py-1 text-xs font-bold uppercase tracking-[.14em] text-[#8a5a12]">
              <Clock className="size-3.5" /> Coming soon
            </div>

            <h1 className="text-balance text-3xl font-bold leading-tight tracking-[-.03em] sm:text-4xl lg:text-5xl">
              The SuperLeo bakery is almost ready.
            </h1>

            <p className="mt-4 text-pretty text-base leading-7 text-[#71847a]">
              We&apos;re getting our bakery shop ready. Take a peek at what&apos;s
              coming, and check back soon to start shopping.
            </p>

            <Link
              href="/"
              className="mt-7 inline-flex items-center gap-2 rounded-xl border border-[#c8d8cb] bg-white px-5 py-3 text-sm font-bold transition hover:border-[#5a9960] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0a6b48]"
            >
              <ArrowLeft className="size-4" />
              Back to home
            </Link>
          </section>

          {/* Preview gallery: display only, nothing here is clickable or shoppable */}
          <section
            aria-label="Bakery preview"
            className="mt-10 grid gap-4 sm:mt-14 sm:grid-cols-3 sm:gap-5"
          >
            {bakeryItems.map(({ name, text, icon: Icon, image }) => (
              <figure
                key={name}
                className="overflow-hidden rounded-2xl border border-[#ecd3a8] bg-white"
              >
                <div className="relative aspect-[4/3] w-full bg-[#fdf4e3]">
                  {image ? (
                    <Image
                      src={image}
                      alt={name}
                      fill
                      sizes="(min-width: 640px) 33vw, 100vw"
                      className="object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center">
                      <Icon className="size-14 text-[#c98a2b]/60" />
                    </div>
                  )}
                  <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#8a5a12] shadow-sm">
                    Coming soon
                  </span>
                </div>
                <figcaption className="p-4">
                  <h2 className="text-sm font-bold">{name}</h2>
                  <p className="mt-1 text-sm leading-5 text-[#71847a]">
                    {text}
                  </p>
                </figcaption>
              </figure>
            ))}
          </section>
        </div>
      </main>
    </>
  );
}
