"use client";

import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import useSWR from "swr";
import { supplierApi } from "@/lib/api";
import { formatDate, formatDateTime, ksh } from "@/lib/format";
import { SiteHeader } from "./site-header";

const DEDUCTION_LABEL = { feed: "Feed", advance: "Advance", other: "Other" } as const;

export function SupplierPayments() {
  // undefined = not checked yet, null = no token found, string = token
  const [token, setToken] = useState<string | null | undefined>(undefined);
  useEffect(() => {
    setToken(
      sessionStorage.getItem("superleo_token") ||
        localStorage.getItem("superleo_token"),
    );
  }, []);

  const { data, error, isLoading } = useSWR(
    token ? ["/suppliers/payments", token] : null,
    () => supplierApi.payments(),
    { revalidateOnFocus: false },
  );

  const shell = (content: ReactNode) => (
    <>
      <SiteHeader />
      <main className="min-h-screen overflow-x-clip bg-[#f5f7f3] px-4 pb-20 pt-28 text-[#17372d] sm:px-6 sm:pt-32 md:px-10">
        {content}
      </main>
    </>
  );

  if (token === undefined || isLoading)
    return shell(
      <div className="flex min-h-[50vh] items-center justify-center">
        <div className="rounded-3xl border border-[#dce6dd] bg-white p-8 text-center shadow-sm">
          <div className="mx-auto size-8 animate-spin rounded-full border-4 border-[#dceccd] border-t-[#0a6b48]" />
          <p className="mt-4 font-semibold">Loading your payments…</p>
        </div>
      </div>,
    );

  if (!token)
    return shell(
      <div className="flex min-h-[50vh] items-center justify-center">
        <div className="rounded-3xl bg-white p-8 text-center shadow-sm">
          <h1 className="text-2xl font-bold">Your session has ended</h1>
          <p className="mt-2 text-sm text-[#71847a]">Log in again to see your payments.</p>
          <Link
            href="/dairy/login"
            className="mt-5 inline-flex rounded-xl bg-[#0a6b48] px-5 py-3 font-bold text-white"
          >
            Log in again
          </Link>
        </div>
      </div>,
    );

  if (error || !data)
    return shell(
      <div className="flex min-h-[50vh] items-center justify-center">
        <div className="max-w-md rounded-3xl border border-red-100 bg-white p-8 text-center shadow-sm">
          <h1 className="text-2xl font-bold">We could not load your payments</h1>
          <p className="mt-2 text-sm text-[#71847a]">
            {error instanceof Error ? error.message : "Please try again in a moment."}
          </p>
          <button
            onClick={() => window.location.reload()}
            className="mt-5 rounded-xl bg-[#0a6b48] px-5 py-3 font-bold text-white"
          >
            Try again
          </button>
        </div>
      </div>,
    );

  const { balance, payments, deductions, startDate } = data;
  const owes = balance.balance < 0;
  const card = "rounded-2xl border border-[#dce6dd] bg-white p-5 sm:p-6";
  const eyebrow = "text-xs font-bold uppercase tracking-[.14em] text-[#5a9960]";

  return shell(
    <div className="mx-auto max-w-5xl">
      <Link
        href="/dairy/supplier"
        className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0a6b48] hover:underline"
      >
        <span aria-hidden>←</span> Back to dashboard
      </Link>

      <p className={`${eyebrow} mt-4`}>Supplier portal</p>
      <h1 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">Your payments</h1>
      <p className="mt-2 max-w-2xl text-sm leading-6 text-[#71847a] sm:text-base">
        What SuperLeo owes you for your milk, what has been paid to your M-Pesa, and anything taken off
        before payment.
      </p>

      <dl className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        <div className="min-w-0 rounded-2xl border border-[#dce6dd] bg-white p-4 sm:p-5">
          <dt className="text-xs text-[#809087]">Milk earned</dt>
          <dd className="mt-1 truncate text-lg font-bold sm:text-xl">{ksh(balance.earned)}</dd>
        </div>
        <div className="min-w-0 rounded-2xl border border-[#dce6dd] bg-white p-4 sm:p-5">
          <dt className="text-xs text-[#809087]">Deductions</dt>
          <dd className="mt-1 truncate text-lg font-bold text-[#9a7440] sm:text-xl">
            {balance.deducted > 0 ? `−${ksh(balance.deducted)}` : ksh(0)}
          </dd>
        </div>
        <div className="min-w-0 rounded-2xl border border-[#dce6dd] bg-white p-4 sm:p-5">
          <dt className="text-xs text-[#809087]">Paid to you</dt>
          <dd className="mt-1 truncate text-lg font-bold sm:text-xl">{ksh(balance.paid)}</dd>
        </div>
        <div className={`min-w-0 rounded-2xl p-4 text-white sm:p-5 ${owes ? "bg-red-700" : "bg-[#17372d]"}`}>
          <dt className="text-xs text-[#b7cabd]">{owes ? "You owe SuperLeo" : "Balance due"}</dt>
          <dd className="mt-1 truncate text-lg font-bold sm:text-xl">{ksh(Math.abs(balance.balance))}</dd>
        </div>
      </dl>
      <p className="mt-2 text-xs text-[#809087]">
        Counts milk delivered from{" "}
        {startDate ? formatDate(startDate) : "the start of the current payment period"} onward.
        {owes
          ? " Your deductions are more than you have earned so far; the difference is taken off your next deliveries."
          : ""}
      </p>

      {balance.processing > 0 && (
        <p className="mt-4 rounded-2xl border border-[#ecd3a8] bg-[#fdf4e3] px-4 py-3 text-sm font-semibold text-[#8a5a12]">
          {ksh(balance.processing)} is being sent to your M-Pesa right now. It is already taken off your
          balance.
        </p>
      )}

      <div className="mt-5 grid gap-4 sm:gap-5 lg:grid-cols-[1.3fr_1fr]">
        {/* Payments */}
        <section className={`${card} min-w-0`}>
          <p className={eyebrow}>M-Pesa</p>
          <h2 className="mt-1 text-lg font-bold sm:text-xl">Payment history</h2>
          {payments.length ? (
            <ul className="mt-4 divide-y divide-[#edf2ed]">
              {payments.map((payment) => (
                <li key={payment.id} className="flex items-start justify-between gap-3 py-3.5">
                  <div className="min-w-0">
                    <p className="text-sm font-bold">M-Pesa payment</p>
                    <p className="text-xs text-[#71847a]">
                      {formatDateTime(payment.paid_at)} · to {payment.phone}
                    </p>
                    {payment.mpesa_receipt && (
                      <p className="mt-0.5 font-mono text-xs text-[#5a9960]">{payment.mpesa_receipt}</p>
                    )}
                  </div>
                  <div className="shrink-0 text-right">
                    <strong className="block text-sm">{ksh(payment.amount)}</strong>
                    <span
                      className={`mt-1 inline-block rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                        payment.status === "completed"
                          ? "bg-[#eef6eb] text-[#3e7c48]"
                          : "bg-[#fbe3b4] text-[#8a5a12]"
                      }`}
                    >
                      {payment.status === "completed" ? "Paid" : "Processing"}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-4 rounded-xl bg-[#f4f7f2] px-4 py-8 text-center text-sm text-[#809087]">
              No payments yet. They will appear here once SuperLeo pays you.
            </p>
          )}
        </section>

        {/* Deductions */}
        <section className={`${card} min-w-0`}>
          <p className={eyebrow}>Deductions</p>
          <h2 className="mt-1 text-lg font-bold sm:text-xl">Taken off before payment</h2>
          {deductions.length ? (
            <ul className="mt-4 divide-y divide-[#edf2ed]">
              {deductions.map((deduction) => (
                <li key={deduction.id} className="flex items-start justify-between gap-3 py-3.5">
                  <div className="min-w-0">
                    <p className="text-sm font-bold">{DEDUCTION_LABEL[deduction.kind] ?? "Deduction"}</p>
                    {deduction.description && (
                      <p className="text-xs text-[#4f6a5b]">{deduction.description}</p>
                    )}
                    <p className="text-xs text-[#809087]">{formatDate(deduction.deduction_date)}</p>
                  </div>
                  <strong className="shrink-0 text-sm text-[#9a7440]">−{ksh(deduction.amount)}</strong>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-4 rounded-xl bg-[#f4f7f2] px-4 py-8 text-center text-sm text-[#809087]">
              Nothing has been deducted.
            </p>
          )}
        </section>
      </div>
    </div>,
  );
}
