import Link from "next/link";
import { ArrowRight, Droplets, History, Sunrise, User } from "lucide-react";
import { SiteHeader } from "./site-header";

export function DairyPage() {
  const cards = [
    {
      icon: User,
      title: "Your profile",
      text: "View your supplier and account details.",
    },
    {
      icon: Sunrise,
      title: "Every session",
      text: "Track each morning and evening delivery.",
    },
    {
      icon: History,
      title: "Clear history",
      text: "Look back at all your past deliveries.",
    },
  ];

  return (
    <>
      <SiteHeader />
      <main className="overflow-x-clip bg-[#f7f9f5] px-4 pb-20 pt-28 text-[#17372d] sm:px-6 sm:pb-24 sm:pt-36 lg:px-10">
        <div className="mx-auto max-w-5xl">
          <section className="max-w-2xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-[#dceccd] px-3 py-1 text-xs font-bold uppercase tracking-[.14em] text-[#36754b]">
              <Droplets className="size-3.5" /> Dairy Management
            </div>

            <h1 className="text-balance text-3xl font-bold leading-tight tracking-[-.03em] sm:text-4xl lg:text-5xl">
              Every delivery, accounted for.
            </h1>

            <p className="mt-4 text-pretty text-base leading-7 text-[#71847a]">
              A simple supplier space for seeing your profile, recording milk
              deliveries, and keeping a clear history of your contribution.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/dairy/register"
                className="group inline-flex items-center justify-center gap-2 rounded-xl bg-[#0a6b48] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#085a3d] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0a6b48]"
              >
                Create supplier account
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="/dairy/login"
                className="inline-flex items-center justify-center rounded-xl border border-[#c8d8cb] bg-white px-5 py-3 text-sm font-bold transition hover:border-[#5a9960] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0a6b48]"
              >
                Log in
              </Link>
            </div>
          </section>

          <section className="mt-10 grid gap-3 sm:mt-14 sm:grid-cols-3 sm:gap-4">
            {cards.map(({ icon: Icon, title, text }) => (
              <div
                key={title}
                className="flex items-start gap-4 rounded-2xl border border-[#dce6dd] bg-white p-4 transition hover:border-[#b7d3b6] hover:shadow-sm sm:flex-col sm:gap-3 sm:p-5"
              >
                <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#eef5e8] text-[#0a6b48]">
                  <Icon className="size-5" />
                </div>
                <div className="min-w-0">
                  <h2 className="text-sm font-bold">{title}</h2>
                  <p className="mt-1 text-sm leading-5 text-[#71847a]">{text}</p>
                </div>
              </div>
            ))}
          </section>
        </div>
      </main>
    </>
  );
}
