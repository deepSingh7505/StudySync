// app/leaderboard/page.tsx
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import { apiGet } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/use-toast";

type LeaderboardEntry = {
  _id: string;
  name: string;
  xp: number;
  reputation: number;
  streak: number;
};

export default function LeaderboardPage() {
  const { user, token, loading } = useAuth();
  const router = useRouter();
  const [entries, setEntries] = useState<LeaderboardEntry[]>([]);
  const [fetching, setFetching] = useState(false);

  useEffect(() => {
    if (!loading && !user) {
      router.replace("/auth/login");
    }
  }, [loading, user, router]);

  useEffect(() => {
    if (!token) return;

    const loadLeaderboard = async () => {
      try {
        setFetching(true);
        // When backend is ready:
        // const data = await apiGet<LeaderboardEntry[]>("/api/leaderboard", token);
        // setEntries(data);

        // Temporary mock data:
        setEntries([
          {
            _id: "1",
            name: "Sofia Alvarez",
            xp: 18420,
            reputation: 96,
            streak: 21,
          },
          {
            _id: "2",
            name: user?.name || "You",
            xp: 17310,
            reputation: 47,
            streak: 12,
          },
          {
            _id: "3",
            name: "Daniel Kim",
            xp: 16880,
            reputation: 61,
            streak: 8,
          },
          {
            _id: "4",
            name: "Aisha Patel",
            xp: 15240,
            reputation: 38,
            streak: 5,
          },
          {
            _id: "5",
            name: "Marcus Lee",
            xp: 14110,
            reputation: 52,
            streak: 6,
          },
        ]);
      } finally {
        setFetching(false);
      }
    };

    loadLeaderboard();
  }, [token, user]);

  if (loading || !user) {
    return (
      <div className="flex items-center justify-center h-[60vh] text-sm text-slate-500">
        Loading leaderboard...
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col items-center px-4 pb-16">
      <section className="w-full max-w-5xl mt-10 space-y-6">
        <div className="space-y-2">
          <p className="text-xs font-semibold text-emerald-600">
            Leaderboards
          </p>
          <h1 className="text-2xl md:text-3xl font-semibold text-slate-900">
            Turn studying into a little friendly competition.
          </h1>
          <p className="text-sm text-slate-500">
            Weekly leaderboards across your friends, classes, and campus give
            you a reason to show up every day. Earn your spot at the top and
            keep it.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-[1.1fr,0.9fr]">
          {/* Stats summary */}
          <div className="rounded-3xl border border-emerald-100 bg-white p-5 shadow-sm flex flex-col justify-between">
            <div className="space-y-3">
              <div className="inline-flex items-center rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-semibold text-emerald-700">
                THIS WEEK · GLOBAL
              </div>
              <p className="text-sm text-slate-500">
                Climb the XP ladder by logging focused sessions, completing
                goals, and showing up consistently. Your streak helps you break
                ties.
              </p>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-3 text-xs text-slate-500">
              <Stat label="Sessions logged weekly" value="1.2M" />
              <Stat label="More consistent studying" value="4.8x" />
              <Stat label="Hit their weekly goal" value="92%" />
            </div>
          </div>

          {/* Leaderboard card */}
          <div className="rounded-3xl border border-emerald-100 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-sm font-semibold text-slate-900">
                This week · All students
              </h2>
              {fetching && (
                <span className="text-[11px] text-slate-400">
                  Refreshing…
                </span>
              )}
            </div>
            <Button  onClick={() =>toast({title: "Test toast",description: "This should disappear after a few seconds.",})}>Test toast</Button>
            <div className="space-y-2">
              {entries.map((entry, index) => {
                const isYou =
                  entry.name === user.name || entry._id === "2";
                return (
                  <Row
                    key={entry._id}
                    rank={index + 1}
                    entry={entry}
                    highlight={isYou}
                  />
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="text-lg font-semibold text-slate-900">
        {value}
      </div>
      <div>{label}</div>
    </div>
  );
}

function Row({
  rank,
  entry,
  highlight,
}: {
  rank: number;
  entry: LeaderboardEntry;
  highlight: boolean;
}) {
  return (
    <div
      className={
        "flex items-center justify-between rounded-2xl border px-3 py-2 text-xs " +
        (highlight
          ? "border-emerald-200 bg-emerald-50"
          : "border-slate-100 bg-slate-50")
      }
    >
      <div className="flex items-center gap-3">
        <div
          className={
            "h-7 w-7 rounded-full flex items-center justify-center text-[11px] font-semibold " +
            (highlight
              ? "bg-emerald-500 text-white"
              : "bg-slate-200 text-slate-700")
          }
        >
          {rank}
        </div>
        <div>
          <div className="font-semibold text-slate-900">
            {highlight ? "You" : entry.name}
          </div>
          <div className="text-[11px] text-slate-500">
            Streak: {entry.streak} days
          </div>
        </div>
      </div>

      <div className="text-right">
        <div className="text-xs font-semibold text-slate-900">
          {entry.xp.toLocaleString()} XP
        </div>
        <div className="text-[11px] text-emerald-600">
          Rep {entry.reputation}
        </div>
      </div>
    </div>
  );
}