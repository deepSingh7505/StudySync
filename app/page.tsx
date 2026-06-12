// app/page.tsx
"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  const { user, loading } = useAuth();
  const router = useRouter();

  // If already logged in, send to dashboard
  useEffect(() => {
    if (!loading && user) {
      router.push("/dashboard"); // <- lowercase to match folder name
    }
  }, [loading, user, router]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-[60vh] text-sm text-slate-500">
        Checking your session...
      </div>
    );
  }

  if (user) {
    // short placeholder until redirect finishes
    return null;
  }

  return (
    <div className="flex-1 flex flex-col items-center px-4 pb-16">
      <section className="w-full max-w-4xl mt-16 text-center space-y-6">
        <div className="inline-flex items-center gap-2 rounded-full border border-emerald-100 bg-white px-4 py-1 text-xs font-medium text-emerald-700 shadow-sm">
          <span className="h-2 w-2 rounded-full bg-emerald-500" />
          New: AI flashcards that grade themselves
        </div>

        <div className="space-y-4">
          <h1 className="text-3xl md:text-5xl font-semibold text-slate-900 leading-tight">
            Study together.
            <br />
            <span className="text-emerald-600">
              Level up faster.
            </span>
          </h1>
          <p className="text-sm md:text-base text-slate-500 max-w-2xl mx-auto">
            Find study partners, join focused groups, keep your streak alive,
            and earn XP for every session. StudySync turns studying into
            something you actually look forward to.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-3">
          <Link href="/auth/register">
            <Button className="rounded-full px-6 h-10 text-sm font-semibold">
              Start studying free
            </Button>
          </Link>
          <Link
            href="#how-it-works"
            className="rounded-full border border-slate-200 bg-white px-5 h-10 inline-flex items-center text-xs font-medium text-slate-700 hover:bg-slate-50"
          >
            See how it works
          </Link>
        </div>

        <div className="flex items-center justify-center gap-4 text-xs text-slate-500 mt-4">
          <div className="flex -space-x-2">
            <div className="h-7 w-7 rounded-full bg-emerald-200 border border-white" />
            <div className="h-7 w-7 rounded-full bg-emerald-300 border border-white" />
            <div className="h-7 w-7 rounded-full bg-emerald-400 border border-white" />
          </div>
          <div className="text-left">
            <div className="font-semibold text-slate-800">
              Loved by 120,000+ students
            </div>
            <div>4.9/5 average session rating</div>
          </div>
        </div>
      </section>

      {/* Simple feature highlight row */}
      <section
        id="how-it-works"
        className="w-full max-w-5xl mt-16 grid gap-6 md:grid-cols-3"
      >
        <FeatureCard
          title="Find your perfect study partner"
          description="Smart matching pairs you with students in your courses, on your schedule, and at your level. No more studying alone."
        />
        <FeatureCard
          title="Build unbreakable streaks"
          description="Daily goals and accountability contracts keep momentum going strong, even on low-motivation days."
        />
        <FeatureCard
          title="Earn XP for every win"
          description="Level up, unlock badges, and watch your progress compound over the semester."
        />
      </section>
    </div>
  );
}

function FeatureCard({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-3xl border border-emerald-100 bg-white p-5 shadow-sm">
      <h2 className="text-sm font-semibold text-slate-900 mb-2">
        {title}
      </h2>
      <p className="text-xs text-slate-500">
        {description}
      </p>
    </div>
  );
}