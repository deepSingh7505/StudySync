// app/auth/login/page.tsx
"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { useAuth } from "@/hooks/useAuth";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/use-toast";

export default function LoginPage() {
  const { login, loading } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    try {
      await login({ email, password });
      toast({
        title: "Welcome back",
        description: "You’re being redirected to your Dashboard.",
      });
    } catch (err: any) {
      toast({
        title: "Login failed",
        description: err?.message || "Invalid credentials.",
        variant: "destructive",
      });
    }
  }

  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center bg-gradient-to-b from-emerald-50 via-white to-emerald-50 px-4 py-8">
      <div className="max-w-4xl w-full grid gap-12 lg:grid-cols-[1.1fr,0.9fr] items-center">
        {/* Left side: marketing content */}
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-100 bg-white px-3 py-1 text-xs font-medium text-emerald-700 shadow-sm">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            New: AI flashcards that grade themselves
          </div>

          <div className="space-y-3">
            <h1 className="text-3xl md:text-4xl font-semibold text-slate-900 leading-tight">
              Study together.
              <br />
              <span className="text-emerald-600">Level up faster.</span>
            </h1>
            <p className="text-sm md:text-base text-slate-500 max-w-md">
              Log in to find study partners, join focused groups, and keep your
              streak alive. Earn XP every session and turn studying into
              something you actually look forward to.
            </p>
          </div>

          <div className="flex items-center gap-4 text-xs text-slate-500">
            <div className="flex -space-x-2">
              <div className="h-7 w-7 rounded-full bg-emerald-200 border border-white" />
              <div className="h-7 w-7 rounded-full bg-emerald-300 border border-white" />
              <div className="h-7 w-7 rounded-full bg-emerald-400 border border-white" />
            </div>
            <div>
              <div className="font-semibold text-slate-800">
                Loved by 120,000+ students
              </div>
              <div className="text-[11px]">
                4.9/5 average session rating
              </div>
            </div>
          </div>
        </div>

        {/* Right side: login card */}
        <div className="w-full">
          <div className="rounded-3xl border border-emerald-100 bg-white p-6 shadow-xl shadow-emerald-50">
            <div className="mb-6 space-y-1">
              <h2 className="text-xl font-semibold text-slate-900">
                Log in to StudySync
              </h2>
              <p className="text-xs text-slate-500">
                Welcome back. Pick up right where you left off.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1 text-sm">
                <label className="block text-slate-700">Email</label>
                <Input
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-white"
                />
              </div>

              <div className="space-y-1 text-sm">
                <label className="block text-slate-700">Password</label>
                <Input
                  type="password"
                  required
                  autoComplete="current-password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="bg-white"
                />
              </div>

              <Button
                type="submit"
                className="w-full rounded-full h-10 text-sm font-semibold"
                disabled={loading}
              >
                {loading ? "Logging in..." : "Log in"}
              </Button>
            </form>

            <p className="mt-4 text-xs text-slate-500 text-center">
              New to StudySync?{" "}
              <Link
                href="/auth/register"
                className="text-emerald-600 hover:text-emerald-700 font-medium"
              >
                Start free
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}