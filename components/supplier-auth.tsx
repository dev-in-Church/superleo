"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { PasswordField } from "./password-field";
import { SiteHeader } from "./site-header";

export function SupplierAuth({ mode }: { mode: "login" | "register" }) {
  const isLogin = mode === "login";
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setPending(true);
    const form = new FormData(event.currentTarget);
    const payload = Object.fromEntries(form.entries());
    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000/api"}/auth/${isLogin ? "login" : "register"}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        },
      );
      const body = await response.json();
      if (!response.ok)
        throw new Error(body.error || "Unable to complete request");
      sessionStorage.setItem("superleo_token", body.data.token);
      window.location.href = "/dairy/supplier";
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "Unable to complete request",
      );
    } finally {
      setPending(false);
    }
  }

  return (
    <>
      <SiteHeader />
      <main className="flex min-h-screen items-center justify-center bg-[#f7f9f5] px-6 pb-16 pt-32 text-[#17372d]">
        <div className="w-full max-w-md rounded-3xl border border-[#dce6dd] bg-white p-7 shadow-sm md:p-9">
          <p className="text-sm font-bold uppercase tracking-[.14em] text-[#5a9960]">
            Dairy supplier portal
          </p>
          <h1 className="mt-4 text-3xl font-bold">
            {isLogin ? "Welcome back" : "Create your supplier account"}
          </h1>
          <p className="mt-2 text-sm leading-6 text-[#71847a]">
            {isLogin
              ? "Log in to view your supplier records."
              : "Join your collection centre on SuperLeo."}
          </p>
          <form onSubmit={submit} className="mt-8 flex flex-col gap-4">
            {!isLogin && (
              <>
                <label className="text-sm font-semibold">
                  Full name
                  <input
                    name="fullName"
                    required
                    autoComplete="name"
                    className="mt-2 w-full rounded-xl border border-[#dce6dd] px-4 py-3 outline-none focus:border-[#5a9960]"
                    placeholder="Amara Mutesi"
                  />
                </label>
                <label className="text-sm font-semibold">
                  Phone number
                  <input
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    required
                    pattern="\+?[0-9\s\-()]{9,20}"
                    title="Enter a valid phone number, for example 0712 345 678"
                    className="mt-2 w-full rounded-xl border border-[#dce6dd] px-4 py-3 outline-none focus:border-[#5a9960]"
                    placeholder="0712 345 678"
                  />
                </label>
              </>
            )}
            <label className="text-sm font-semibold">
              Email
              <input
                name="email"
                type="email"
                required
                className="mt-2 w-full rounded-xl border border-[#dce6dd] px-4 py-3 outline-none focus:border-[#5a9960]"
                placeholder="you@example.com"
              />
            </label>
            <PasswordField
              autoComplete={isLogin ? "current-password" : "new-password"}
            />
            {error && (
              <p
                role="alert"
                className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700"
              >
                {error}
              </p>
            )}
            <button
              disabled={pending}
              className="mt-3 rounded-xl bg-[#0a6b48] px-4 py-3 font-bold text-white disabled:opacity-60"
            >
              {pending
                ? "Please wait..."
                : isLogin
                  ? "Log in to supplier portal"
                  : "Create account"}
            </button>
          </form>
          <p className="mt-6 text-center text-sm text-[#71847a]">
            {isLogin ? "New supplier?" : "Already have an account?"}{" "}
            <Link
              href={isLogin ? "/dairy/register" : "/dairy/login"}
              className="font-bold text-[#0a6b48]"
            >
              {isLogin ? "Create an account" : "Log in"}
            </Link>
          </p>
        </div>
      </main>
    </>
  );
}
