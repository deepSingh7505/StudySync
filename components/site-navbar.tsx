"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";

export function SiteNavbar() {
  const pathname = usePathname();
  const { user } = useAuth();

  const showAppNav =
    user &&
    (pathname.startsWith("/Dashboard") ||
      pathname.startsWith("/Goals") ||
      pathname.startsWith("/Contracts") ||
      pathname.startsWith("/Study-rooms") ||
      pathname.startsWith("/Matches") ||
      pathname.startsWith("/Leaderboard") ||
      pathname.startsWith("/Profile"));

  return (
    <header className="flex items-center justify-center px-4 py-3 bg-transparent">
      <div className="flex w-full max-w-5xl flex-col gap-3">
        {/* Top pill nav */}
        <div className="flex items-center justify-between rounded-full border border-emerald-100 bg-white/90 px-4 py-2 shadow-sm">
          {/* Logo */}
          <Link
            href="/"
            className="inline-flex items-center gap-2"
          >
            <div className="h-7 w-7 rounded-full bg-emerald-500 flex items-center justify-center text-white text-xs font-bold">
              S
            </div>
            <span className="text-sm font-semibold text-slate-900">
              StudySync
            </span>
          </Link>

          {/* Center marketing nav */}
          <nav className="hidden md:flex items-center gap-6 text-xs text-slate-500">
            <Link
              href="/#features"
              className="hover:text-slate-900"
            >
              Features
            </Link>
            <Link
              href="/Leaderboard"
              className="hover:text-slate-900"
            >
              Leaderboard
            </Link>
            <span className="cursor-default text-slate-400">
              Stories
            </span>
            <span className="cursor-default text-slate-400">
              Pricing
            </span>
          </nav>

          {/* Right auth / app button */}
          <div className="flex items-center gap-3">
            {!user ? (
              <>
                <Link
                  href="/auth/login"
                  className="text-xs font-medium text-slate-600 hover:text-slate-900"
                >
                  Log in
                </Link>
                <Link href="/auth/register">
                  <Button
                    size="sm"
                    className="rounded-full px-4 text-xs font-semibold"
                  >
                    Start free
                  </Button>
                </Link>
              </>
            ) : (
              <Link href="/Dashboard">
                <Button
                  size="sm"
                  variant="outline"
                  className="rounded-full px-4 text-xs font-semibold"
                >
                  Go to app
                </Button>
              </Link>
            )}
          </div>
        </div>

        {/* App nav pills when logged in */}
        {showAppNav && <AppNav pathname={pathname} />}
      </div>
    </header>
  );
}

function AppNav({ pathname }: { pathname: string }) {
  const links = [
    { href: "/Dashboard", label: "Dashboard" },
    { href: "/Goals", label: "Goals" },
    { href: "/Contracts", label: "Contracts" },
    { href: "/Study-rooms", label: "Study Rooms" },
    { href: "/Matches", label: "Study Partners" },
    { href: "/Leaderboard", label: "Leaderboard" },
    { href: "/Profile", label: "Profile" },
  ];

  return (
    <nav className="flex items-center gap-2 text-xs text-slate-600">
      {links.map((link) => {
        const active = pathname === link.href;
        return (
          <Link
            key={link.href}
            href={link.href}
            className={
              "rounded-full px-3 py-1 transition-colors " +
              (active
                ? "bg-emerald-600 text-white"
                : "bg-white/80 text-slate-700 border border-slate-200 hover:bg-slate-50")
            }
          >
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}