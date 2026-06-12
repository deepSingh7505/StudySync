// app/goals/page.tsx
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { apiGet, apiPost, apiPatch, apiDelete } from "@/lib/api";
import { toast } from "react-toastify";

type GoalStatus = "pending" | "in-progress" | "completed";

type Goal = {
  _id: string;
  title: string;
  description?: string;
  category?: string;
  deadline?: string; // ISO string from backend
  status: GoalStatus;
};

export default function GoalsPage() {
  const { user, token, loading } = useAuth();
  const router = useRouter();

  const [goals, setGoals] = useState<Goal[]>([]);
  const [fetching, setFetching] = useState(false);

  const [showForm, setShowForm] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newDescription, setNewDescription] = useState("");
  const [newDeadline, setNewDeadline] = useState("");

  useEffect(() => {
    if (!loading && !user) {
      router.replace("/auth/login");
    }
  }, [loading, user, router]);

  useEffect(() => {
    if (!token) return;

    const loadGoals = async () => {
      try {
        setFetching(true);
        const data = await apiGet<Goal[]>("/api/goals", token);
        setGoals(data);
      } catch (err: any) {
        toast.error("Could not load goals. Please try again.");
      } finally {
        setFetching(false);
      }
    };

    loadGoals();
  }, [token]);

  if (loading || !user) {
    return (
      <div className="flex items-center justify-center h-[60vh] text-sm text-slate-500">
        Loading goals...
      </div>
    );
  }

  async function handleCreateGoal() {
    const title = newTitle.trim();
    const description = newDescription.trim();

    if (!title || !token) {
      toast.warn("Please enter a goal title.");
      return;
    }

    try {
      const created = await apiPost<Goal>(
        "/api/goals",
        {
          title,
          description: description || undefined,
          deadline: newDeadline || undefined,
          status: "pending",
        },
        token
      );

      setGoals((prev) => [created, ...prev]);
      setNewTitle("");
      setNewDescription("");
      setNewDeadline("");
      setShowForm(false);

      toast.success("Goal created and added to your list.");
    } catch (err: any) {
      toast.error(err?.message || "Failed to create goal. Please try again.");
    }
  }

  async function handleUpdateStatus(goalId: string, status: GoalStatus) {
    if (!token) return;
    try {
      const updated = await apiPatch<Goal>(
        `/api/goals/${goalId}`,
        { status },
        token
      );
      setGoals((prev) =>
        prev.map((g) => (g._id === goalId ? updated : g))
      );

      if (status === "completed") {
        toast.success("Nice work! Goal marked as completed.");
      } else if (status === "in-progress") {
        toast.info("Goal moved to in-progress.");
      }
    } catch (err: any) {
      toast.error(err?.message || "Failed to update goal.");
    }
  }

  async function handleDeleteGoal(goalId: string) {
    if (!token) return;
    try {
      await apiDelete(`/api/goals/${goalId}`, token);
      setGoals((prev) => prev.filter((g) => g._id !== goalId));
      toast.info("Goal deleted.");
    } catch (err: any) {
      toast.error(err?.message || "Failed to delete goal.");
    }
  }

  const activeCount = goals.filter((g) => g.status !== "completed").length;
  const completedCount = goals.filter((g) => g.status === "completed").length;

  return (
    <div className="flex-1 flex flex-col items-center px-4 pb-16">
      <section className="w-full max-w-5xl mt-10 space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-emerald-600">
              Goals
            </p>
            <h1 className="text-2xl md:text-3xl font-semibold text-slate-900">
              Your goals
            </h1>
            <p className="text-sm text-slate-500 mt-1">
              Set clear academic goals, track your progress, and mark them as
              completed to earn XP.
            </p>
          </div>
          <Button
            onClick={() => setShowForm(true)}
            className="rounded-full px-5 h-10 text-sm font-semibold"
          >
            New goal
          </Button>
        </div>

        {/* Summary pills */}
        <div className="flex flex-wrap gap-3 text-xs">
          <SummaryPill label="Active goals" value={activeCount} />
          <SummaryPill
            label="Completed"
            value={completedCount}
            tone="slate"
          />
        </div>

        {/* Create form */}
        {showForm && (
          <div className="rounded-3xl border border-emerald-100 bg-white p-5 shadow-sm space-y-4 max-w-xl">
            <div className="flex items-center justify-between">
              <div className="text-sm font-semibold text-slate-900">
                Create a new goal
              </div>
              <button
                type="button"
                onClick={() => {
                  setShowForm(false);
                  setNewTitle("");
                  setNewDescription("");
                  setNewDeadline("");
                }}
                className="text-xs text-slate-400 hover:text-slate-600"
              >
                Close
              </button>
            </div>

            <div className="space-y-1 text-sm">
              <label className="block text-slate-700">Title</label>
              <Input
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="e.g. Finish OS lab report"
                className="bg-white"
              />
            </div>

            <div className="space-y-1 text-sm">
              <label className="block text-slate-700">
                Description (optional)
              </label>
              <textarea
                className="w-full min-h-[80px] rounded-xl border border-emerald-100 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
                value={newDescription}
                onChange={(e) => setNewDescription(e.target.value)}
                placeholder="Add a bit more detail about what you need to do."
              />
            </div>

            <div className="space-y-1 text-sm max-w-xs">
              <label className="block text-slate-700">
                Deadline (optional)
              </label>
              <Input
                type="date"
                value={newDeadline}
                onChange={(e) => setNewDeadline(e.target.value)}
                className="bg-white"
              />
            </div>

            <div className="flex justify-end gap-2">
              <Button
                type="button"
                variant="ghost"
                onClick={() => {
                  setShowForm(false);
                  setNewTitle("");
                  setNewDescription("");
                  setNewDeadline("");
                }}
              >
                Cancel
              </Button>
              <Button type="button" onClick={handleCreateGoal}>
                Save goal
              </Button>
            </div>
          </div>
        )}

        {/* Goals list */}
        <div className="space-y-3">
          {fetching ? (
            <p className="text-sm text-slate-500">
              Loading your goals...
            </p>
          ) : goals.length === 0 ? (
            <div className="rounded-3xl border border-emerald-100 bg-white p-5 shadow-sm text-sm text-slate-500">
              <p>You have no goals yet.</p>
              <p className="mt-1">
                Create your first goal to start tracking your progress.
              </p>
            </div>
          ) : (
            goals.map((goal) => (
              <GoalItem
                key={goal._id}
                goal={goal}
                onUpdateStatus={handleUpdateStatus}
                onDelete={handleDeleteGoal}
              />
            ))
          )}
        </div>
      </section>
    </div>
  );
}

function SummaryPill({
  label,
  value,
  tone = "emerald",
}: {
  label: string;
  value: number;
  tone?: "emerald" | "slate";
}) {
  const base =
    tone === "emerald"
      ? "bg-emerald-50 text-emerald-700 border-emerald-100"
      : "bg-slate-50 text-slate-700 border-slate-100";

  return (
    <div
      className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 ${base}`}
    >
      <span className="text-[11px]">{label}</span>
      <span className="text-xs font-semibold">{value}</span>
    </div>
  );
}

function GoalItem({
  goal,
  onUpdateStatus,
  onDelete,
}: {
  goal: Goal;
  onUpdateStatus: (id: string, status: GoalStatus) => void;
  onDelete: (id: string) => void;
}) {
  const badgeColor =
    goal.status === "completed"
      ? "bg-emerald-50 text-emerald-700 border-emerald-200"
      : goal.status === "in-progress"
      ? "bg-sky-50 text-sky-700 border-sky-200"
      : "bg-slate-50 text-slate-700 border-slate-200";

  return (
    <div className="rounded-3xl border border-emerald-100 bg-white p-4 shadow-sm flex flex-col md:flex-row md:items-center md:justify-between gap-3">
      <div className="flex-1">
        <div className="flex items-center gap-2 flex-wrap">
          <h2 className="text-sm font-semibold text-slate-900">
            {goal.title}
          </h2>
          <span
            className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-medium ${badgeColor}`}
          >
            {goal.status === "in-progress"
              ? "In progress"
              : goal.status === "completed"
              ? "Completed"
              : "Pending"}
          </span>
        </div>
        {goal.description && (
          <p className="text-xs text-slate-500 mt-1">
            {goal.description}
          </p>
        )}
        {goal.deadline && (
          <p className="text-[11px] text-slate-400 mt-1">
            Deadline:{" "}
            <span className="font-medium text-slate-600">
              {goal.deadline.slice(0, 10)}
            </span>
          </p>
        )}
      </div>

      <div className="flex items-center gap-2 text-[11px]">
        {goal.status !== "completed" && (
          <Button
            variant="outline"
            size="sm"
            className="rounded-full px-3 h-8 text-[11px]"
            onClick={() =>
              onUpdateStatus(
                goal._id,
                goal.status === "pending" ? "in-progress" : "completed"
              )
            }
          >
            {goal.status === "pending" ? "Start" : "Mark completed"}
          </Button>
        )}
        <Button
          variant="ghost"
          size="sm"
          className="rounded-full px-3 h-8 text-[11px] text-slate-500 hover:text-red-600"
          onClick={() => onDelete(goal._id)}
        >
          Delete
        </Button>
      </div>
    </div>
  );
}