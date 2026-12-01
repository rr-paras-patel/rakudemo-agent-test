import type { Metadata } from "next";
import ActiveOffers from "@/components/ActiveOffers";
import StatCard from "@/components/StatCard";
import { user } from "@/data/user";
import { getAccountStats } from "@/lib/account";
import { formatCurrency, formatDate } from "@/lib/format";
import { getTrips } from "@/lib/trips";

export const metadata: Metadata = { title: "Account" };

export default function AccountPage() {
  const stats = getAccountStats(getTrips());
  const initials = user.name
    .split(" ")
    .map((p) => p[0])
    .join("");

  return (
    <div className="space-y-10">
      <section
        data-testid="account-hero"
        className="overflow-hidden rounded-3xl bg-gradient-to-br from-raku-600 to-raku-700 text-white shadow-card"
      >
        <div className="grid gap-8 p-6 sm:p-8 md:grid-cols-[1fr_auto] md:items-center">
          <div className="flex min-w-0 items-center gap-4">
            <div
              aria-hidden="true"
              className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-white/15 text-xl font-bold ring-2 ring-white/40"
            >
              {initials}
            </div>
            <div className="min-w-0">
              <h1 data-testid="profile-name" className="text-2xl font-extrabold sm:text-3xl">
                {user.name}
              </h1>
              <p className="truncate text-sm text-raku-100">{user.email}</p>
              <p className="text-sm text-raku-100">Member since {formatDate(user.memberSince)}</p>
            </div>
          </div>
          <div className="rounded-2xl bg-white/10 p-5 ring-1 ring-white/20 md:min-w-64 md:text-right">
            <p className="text-sm font-medium text-raku-100">Available cashback</p>
            <p data-testid="cashback-balance" className="mt-1 text-4xl font-extrabold sm:text-5xl">
              {formatCurrency(stats.availableBalance)}
            </p>
            <p className="mt-2 text-xs text-raku-100">Next payout {formatDate(user.nextPayoutDate)}</p>
          </div>
        </div>
      </section>

      <section aria-labelledby="stats-heading" className="space-y-4">
        <h2 id="stats-heading" className="text-xl font-bold text-slate-900">
          Shopping statistics
        </h2>
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          <StatCard label="Total trips" value={String(stats.totalTrips)} testId="stat-total-trips" />
          <StatCard label="Total spent" value={formatCurrency(stats.totalSpent)} testId="stat-total-spent" />
          <StatCard label="Lifetime earned" value={formatCurrency(stats.lifetimeEarned)} testId="stat-lifetime-earned" />
          <StatCard label="Pending cashback" value={formatCurrency(stats.pendingCashback)} testId="stat-pending" />
          <StatCard label="Paid out" value={formatCurrency(stats.paidOut)} testId="stat-paid-out" />
          <StatCard label="Avg. order" value={formatCurrency(stats.averageOrderValue)} testId="stat-avg-order" />
          <StatCard label="Top store" value={stats.topStoreName ?? "—"} testId="stat-top-store" />
          <StatCard label="Payout method" value={user.payoutMethod} />
        </div>
      </section>

      <ActiveOffers />
    </div>
  );
}
