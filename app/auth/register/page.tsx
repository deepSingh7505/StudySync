// app/auth/register/page.tsx
"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { useAuth } from "@/hooks/useAuth";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/use-toast";

export default function RegisterPage() {
  const { register, loading } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    try {
      await register({ name, email, password });
      toast({
        title: "Account created",
        description: "Welcome to StudySync! Redirecting to your Dashboard.",
      });
    } catch (err: any) {
      toast({
        title: "Registration failed",
        description: err?.message || "Please check your details and try again.",
        variant: "destructive",
      });
    }
  }

  return (
    <div className="min-h-[calc(100vh-56px)] flex items-center justify-center bg-gradient-to-b from-emerald-50 via-white to-emerald-50 px-4">
      <div className="max-w-5xl w-full grid gap-10 lg:grid-cols-[1.1fr,0.9fr] items-center">
        {/* Left side: marketing pitch */}
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-100 bg-white px-3 py-1 text-xs font-medium text-emerald-700 shadow-sm">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            Join the StudySync network
          </div>

          <div className="space-y-3">
            <h1 className="text-3xl md:text-4xl font-semibold text-slate-900 leading-tight">
              Turn study sessions
              <br />
              <span className="text-emerald-600">into a streak you keep.</span>
            </h1>
            <p className="text-sm md:text-base text-slate-500 max-w-md">
              Create your free account to set goals, sign accountability contracts,
              and join focused study rooms. Earn XP every time you show up.
            </p>
          </div>

          <div className="flex gap-8 text-xs text-slate-500">
            <div>
              <div className="text-lg font-semibold text-slate-900">
                1.2M
              </div>
              <div>Sessions logged weekly</div>
            </div>
            <div>
              <div className="text-lg font-semibold text-slate-900">
                4.8x
              </div>
              <div>More consistent studying</div>
            </div>
            <div>
              <div className="text-lg font-semibold text-slate-900">
                92%
              </div>
              <div>Hit their weekly goal</div>
            </div>
          </div>
        </div>

        {/* Right side: signup card */}
        <div className="w-full">
          <div className="rounded-3xl border border-emerald-100 bg-white p-6 shadow-xl shadow-emerald-50">
            <div className="mb-6 space-y-1">
              <h2 className="text-xl font-semibold text-slate-900">
                Create your StudySync account
              </h2>
              <p className="text-xs text-slate-500">
                Set up your profile and start tracking your progress.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1 text-sm">
                <label className="block text-slate-700">Name</label>
                <Input
                  type="text"
                  required
                  placeholder="Deep Singh"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="bg-white"
                />
              </div>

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
                  autoComplete="new-password"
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
                {loading ? "Creating account..." : "Start free"}
              </Button>
            </form>

            <p className="mt-4 text-xs text-slate-500 text-center">
              Already have an account?{" "}
              <Link
                href="/auth/login"
                className="text-emerald-600 hover:text-emerald-700 font-medium"
              >
                Log in
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}