"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import useSWR from "swr";
import {
  ChevronDown,
  LayoutDashboard,
  LogOut,
  Menu,
  Wallet,
  X,
} from "lucide-react";
import { authApi } from "@/lib/api";
import { logoUrl } from "@/lib/brand";

const navLinks = [
  { href: "/", label: "Home", match: (p: string) => p === "/" },
  {
    href: "/dairy",
    label: "Dairy Management",
    match: (p: string) => p.startsWith("/dairy"),
  },
  {
    href: "/bakery",
    label: "Bakery",
    match: (p: string) => p.startsWith("/bakery"),
  },
];

export function SiteHeader() {
  const pathname = usePathname() ?? "/";
  const [open, setOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const accountRef = useRef<HTMLDivElement>(null);

  // The account / sign-in option only exists on dairy pages
  // (/dairy, /dairy/login, /dairy/register, /dairy/supplier, ...).
  const isDairy = pathname === "/dairy" || pathname.startsWith("/dairy/");

  // A null key means SWR doesn't fetch, so other pages never hit /auth/me.
  const { data: user } = useSWR(
    isDairy ? "/auth/me" : null,
    () => authApi.me(),
    { revalidateOnFocus: false, shouldRetryOnError: false },
  );
  const name = isDairy ? user?.full_name || undefined : undefined;

  function logout() {
    sessionStorage.removeItem("superleo_token");
    window.location.href = "/dairy/login";
  }

  // Close menus whenever the route changes
  useEffect(() => {
    setOpen(false);
    setAccountOpen(false);
  }, [pathname]);

  // Close the account dropdown on outside click or Escape
  useEffect(() => {
    if (!accountOpen) return;
    const onClick = (e: MouseEvent) => {
      if (!accountRef.current?.contains(e.target as Node)) setAccountOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setAccountOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [accountOpen]);

  const focusRing =
    "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0a6b48]";

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[#dce6dd]/80 bg-[#f7f9f5]/90 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-10">
        <Link href="/" aria-label="SuperLeo home" className={`shrink-0 rounded-lg ${focusRing}`}>
          <img src={logoUrl} alt="SuperLeo" className="h-auto w-32 sm:w-40" />
        </Link>

        {/* Desktop nav */}
        <nav
          aria-label="Main"
          className="hidden items-center gap-1 text-sm font-semibold text-[#64766b] md:flex"
        >
          {navLinks.map(({ href, label, match }) => {
            const active = match(pathname);
            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? "page" : undefined}
                className={`rounded-full px-4 py-2 transition ${focusRing} ${
                  active
                    ? "bg-[#dceccd] text-[#0a6b48]"
                    : "hover:bg-[#eef5e8] hover:text-[#0a6b48]"
                }`}
              >
                {label}
              </Link>
            );
          })}

          {isDairy &&
            (name ? (
              <div ref={accountRef} className="relative ml-3">
                <button
                  onClick={() => setAccountOpen((v) => !v)}
                  aria-haspopup="menu"
                  aria-expanded={accountOpen}
                  className={`inline-flex items-center gap-2 rounded-full border border-[#c8d8cb] bg-white py-1.5 pl-1.5 pr-3 text-[#17372d] transition hover:border-[#5a9960] ${focusRing}`}
                >
                  <span className="flex size-7 items-center justify-center rounded-full bg-[#dceccd] text-xs font-bold uppercase text-[#0a6b48]">
                    {name.charAt(0)}
                  </span>
                  <span className="max-w-[9rem] truncate">{name}</span>
                  <ChevronDown
                    className={`size-4 transition-transform ${accountOpen ? "rotate-180" : ""}`}
                  />
                </button>
                {accountOpen && (
                  <div
                    role="menu"
                    className="absolute right-0 top-12 w-52 rounded-2xl border border-[#dce6dd] bg-white p-2 text-[#17372d] shadow-xl"
                  >
                    <Link
                      href="/dairy/supplier"
                      role="menuitem"
                      className="flex items-center gap-2 rounded-xl px-3 py-2 hover:bg-[#f2f7f0]"
                    >
                      <LayoutDashboard className="size-4 text-[#0a6b48]" />
                      My dashboard
                    </Link>
                    <Link
                      href="/dairy/supplier/payments"
                      role="menuitem"
                      className="flex items-center gap-2 rounded-xl px-3 py-2 hover:bg-[#f2f7f0]"
                    >
                      <Wallet className="size-4 text-[#0a6b48]" />
                      My payments
                    </Link>
                    <button
                      onClick={logout}
                      role="menuitem"
                      className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left text-red-700 hover:bg-red-50"
                    >
                      <LogOut className="size-4" />
                      Log out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link
                href="/dairy/login"
                className={`ml-3 rounded-full bg-[#0a6b48] px-5 py-2.5 text-white shadow-lg shadow-[#0a6b48]/15 transition hover:bg-[#085a3d] ${focusRing}`}
              >
                Supplier sign in
              </Link>
            ))}
        </nav>

        <button
          className={`-mr-2 flex size-10 items-center justify-center rounded-xl md:hidden ${focusRing}`}
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle navigation"
          aria-expanded={open}
          aria-controls="mobile-nav"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile nav */}
      {open && (
        <div
          id="mobile-nav"
          className="max-h-[calc(100svh-5rem)] overflow-y-auto border-t border-[#dce6dd] bg-white px-4 py-4 sm:px-6 md:hidden"
        >
          <nav aria-label="Mobile" className="flex flex-col gap-1 text-sm font-semibold">
            {navLinks.map(({ href, label, match }) => {
              const active = match(pathname);
              return (
                <Link
                  key={href}
                  href={href}
                  aria-current={active ? "page" : undefined}
                  className={`rounded-xl px-3 py-3 ${
                    active ? "bg-[#dceccd] text-[#0a6b48]" : "hover:bg-[#f2f7f0]"
                  }`}
                >
                  {label}
                </Link>
              );
            })}

            {isDairy && (
              <div className="mt-2 border-t border-[#e4eae3] pt-3">
                {name ? (
                  <>
                    <div className="mb-1 flex items-center gap-3 px-3 py-2">
                      <span className="flex size-8 items-center justify-center rounded-full bg-[#dceccd] text-sm font-bold uppercase text-[#0a6b48]">
                        {name.charAt(0)}
                      </span>
                      <span className="min-w-0 truncate">{name}</span>
                    </div>
                    <Link
                      href="/dairy/supplier"
                      className="flex items-center gap-2 rounded-xl px-3 py-3 hover:bg-[#f2f7f0]"
                    >
                      <LayoutDashboard className="size-4 text-[#0a6b48]" />
                      My dashboard
                    </Link>
                    <Link
                      href="/dairy/supplier/payments"
                      className="flex items-center gap-2 rounded-xl px-3 py-3 hover:bg-[#f2f7f0]"
                    >
                      <Wallet className="size-4 text-[#0a6b48]" />
                      My payments
                    </Link>
                    <button
                      onClick={logout}
                      className="flex w-full items-center gap-2 rounded-xl px-3 py-3 text-left text-red-700 hover:bg-red-50"
                    >
                      <LogOut className="size-4" />
                      Log out
                    </button>
                  </>
                ) : (
                  <Link
                    href="/dairy/login"
                    className="block rounded-xl bg-[#0a6b48] px-4 py-3 text-center text-white"
                  >
                    Supplier sign in
                  </Link>
                )}
              </div>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
