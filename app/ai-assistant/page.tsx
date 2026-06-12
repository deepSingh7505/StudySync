// app/ai-assistant/page.tsx
"use client";

import { useEffect, useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/use-toast";
import { apiPost } from "@/lib/api";

type SummarySection = {
  title: string;
  points: string[];
};

type SummaryResponse = {
  keyConcepts: string[];
  importantPoints: string[];
  revisionNotes: string[];
};

export default function AiAssistantPage() {
  const { user, token, loading } = useAuth();
  const router = useRouter();
  const [text, setText] = useState("");
  const [summary, setSummary] = useState<SummaryResponse | null>(null);
  const [generating, setGenerating] = useState(false);

  useEffect(() => {
    if (!loading && !user) {
      router.replace("/auth/login");
    }
  }, [loading, user, router]);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!text.trim()) return;

    try {
      setGenerating(true);
      setSummary(null);

      // When backend is ready, call real endpoint:
      // const res = await apiPost<SummaryResponse>(
      //   "/api/ai/summarize",
      //   { text },
      //   token ?? undefined
      // );

      // Temporary mock for UI development:
      const res: SummaryResponse = {
        keyConcepts: [
          "CPU scheduling algorithms",
          "Context switching",
          "Throughput and turnaround time",
        ],
        importantPoints: [
          "Round Robin is better for interactive systems.",
          "Shorter time quantum reduces response time but increases overhead.",
        ],
        revisionNotes: [
          "Revisit formulas for waiting time and turnaround time.",
          "Solve 3–4 sample problems for each algorithm.",
        ],
      };

      setSummary(res);
      toast({
        title: "Summary ready",
        description: "Your notes have been converted into key points.",
      });
    } catch (err: any) {
      toast({
        title: "Failed to generate summary",
        description: err?.message || "Please try again.",
        variant: "destructive",
      });
    } finally {
      setGenerating(false);
    }
  }

  if (loading || !user) {
    return (
      <div className="text-sm text-slate-500">
        Loading AI assistant...
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-slate-900">
          AI study assistant
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          Paste your raw notes and get a structured summary for faster revision.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-1 text-sm">
          <label className="block text-slate-700">
            Paste your notes
          </label>
          <textarea
            className="w-full min-h-[180px] rounded-xl border border-emerald-100 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
            placeholder="Paste lecture notes, textbook paragraphs, or your own rough notes here..."
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
        </div>

        <Button type="submit" disabled={generating}>
          {generating ? "Generating summary..." : "Generate summary"}
        </Button>
      </form>

      {summary && (
        <div className="grid gap-4 md:grid-cols-3 mt-4">
          <SummaryCard
            title="Key concepts"
            items={summary.keyConcepts}
          />
          <SummaryCard
            title="Important points"
            items={summary.importantPoints}
          />
          <SummaryCard
            title="Revision notes"
            items={summary.revisionNotes}
          />
        </div>
      )}
    </div>
  );
}

function SummaryCard({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="rounded-xl border border-emerald-100 bg-white p-4 shadow-sm">
      <h2 className="text-sm font-semibold text-slate-900">
        {title}
      </h2>
      {items.length === 0 ? (
        <p className="text-xs text-slate-500 mt-2">
          Nothing here yet.
        </p>
      ) : (
        <ul className="mt-2 space-y-1 text-xs text-slate-700 list-disc list-inside">
          {items.map((item, idx) => (
            <li key={idx}>{item}</li>
          ))}
        </ul>
      )}
    </div>
  );
}