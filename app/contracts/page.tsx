// app/contracts/page.tsx
"use client";

import { useEffect, useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "@/components/ui/use-toast";
import { apiGet, apiPost } from "@/lib/api";

type ContractStatus = "active" | "completed" | "failed";

type Contract = {
  _id: string;
  commitment: string;
  deadline: string;
  witness: string;
  status: ContractStatus;
  xpAtStake?: number;
};

export default function ContractsPage() {
  const { user, token, loading } = useAuth();
  const router = useRouter();
  const [contracts, setContracts] = useState<Contract[]>([]);
  const [fetching, setFetching] = useState(false);

  const [showForm, setShowForm] = useState(false);
  const [commitment, setCommitment] = useState("");
  const [deadline, setDeadline] = useState("");
  const [witness, setWitness] = useState("");

  useEffect(() => {
    if (!loading && !user) {
      router.replace("/auth/login");
    }
  }, [loading, user, router]);

  useEffect(() => {
    if (!token) return;
    const loadContracts = async () => {
      try {
        setFetching(true);
        // Replace with real backend when available
        // const data = await apiGet<Contract[]>("/api/contracts", token);
        // setContracts(data);
        setContracts([
          {
            _id: "1",
            commitment: "Submit OS lab before Sunday night",
            deadline: "2026-06-14",
            witness: "Roommate",
            status: "active",
            xpAtStake: 50,
          },
        ]);
      } catch (err: any) {
        toast({
          title: "Could not load contracts",
          description: err?.message || "Please try again.",
          variant: "destructive",
        });
      } finally {
        setFetching(false);
      }
    };
    loadContracts();
  }, [token]);

  if (loading || !user) {
    return (
      <div className="text-sm text-slate-500">
        Loading contracts...
      </div>
    );
  }

  async function handleCreateContract(e: FormEvent) {
    e.preventDefault();
    if (!commitment.trim() || !deadline || !witness.trim()) return;

    try {
      // const created = await apiPost<Contract>(
      //   "/api/contracts",
      //   { commitment, deadline, witness },
      //   token ?? undefined
      // );
      const created: Contract = {
        _id: Date.now().toString(),
        commitment: commitment.trim(),
        deadline,
        witness: witness.trim(),
        status: "active",
        xpAtStake: 50,
      };

      setContracts((prev) => [created, ...prev]);
      setCommitment("");
      setDeadline("");
      setWitness("");
      setShowForm(false);

      toast({
        title: "Contract created",
        description: "You are now accountable for this commitment.",
      });
    } catch (err: any) {
      toast({
        title: "Failed to create contract",
        description: err?.message || "Please try again.",
        variant: "destructive",
      });
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">
            Accountability contracts
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Make clear commitments with deadlines and a witness so you stick to your plans.
          </p>
        </div>
        <Button onClick={() => setShowForm(true)}>
          New contract
        </Button>
      </div>

      {showForm && (
        <form
          onSubmit={handleCreateContract}
          className="rounded-xl border border-emerald-100 bg-white p-4 shadow-sm space-y-4 max-w-xl"
        >
          <div className="text-sm font-medium text-slate-900">
            Create a new accountability contract
          </div>

          <div className="space-y-1 text-sm">
            <label className="block text-slate-700">Commitment</label>
            <Input
              value={commitment}
              onChange={(e) => setCommitment(e.target.value)}
              placeholder="e.g. Finish DSA assignment before Friday 8 PM"
              required
            />
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-1 text-sm">
              <label className="block text-slate-700">
                Deadline
              </label>
              <Input
                type="date"
                value={deadline}
                onChange={(e) => setDeadline(e.target.value)}
                required
              />
            </div>
            <div className="space-y-1 text-sm">
              <label className="block text-slate-700">
                Witness name / email
              </label>
              <Input
                value={witness}
                onChange={(e) => setWitness(e.target.value)}
                placeholder="e.g. Friend, mentor, parent"
                required
              />
            </div>
          </div>

          <div className="flex justify-end gap-2">
            <Button
              type="button"
              variant="ghost"
              onClick={() => {
                setShowForm(false);
                setCommitment("");
                setDeadline("");
                setWitness("");
              }}
            >
              Cancel
            </Button>
            <Button type="submit">Create contract</Button>
          </div>
        </form>
      )}

      <div className="space-y-3">
        {fetching ? (
          <p className="text-sm text-slate-500">
            Loading your contracts...
          </p>
        ) : contracts.length === 0 ? (
          <p className="text-sm text-slate-500">
            You have no contracts yet. Create your first commitment to make studying non‑negotiable.
          </p>
        ) : (
          contracts.map((c) => <ContractCard key={c._id} contract={c} />)
        )}
      </div>
    </div>
  );
}

function ContractCard({ contract }: { contract: Contract }) {
  const statusLabel =
    contract.status === "completed"
      ? "Completed"
      : contract.status === "failed"
      ? "Failed"
      : "Active";

  const statusColor =
    contract.status === "completed"
      ? "bg-emerald-50 text-emerald-700 border-emerald-200"
      : contract.status === "failed"
      ? "bg-red-50 text-red-700 border-red-200"
      : "bg-amber-50 text-amber-700 border-amber-200";

  return (
    <div className="rounded-xl border border-emerald-100 bg-white p-4 shadow-sm flex flex-col gap-2">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-slate-900">
            {contract.commitment}
          </p>
          <p className="text-xs text-slate-500 mt-1">
            Witness: <span className="font-medium">{contract.witness}</span>
          </p>
        </div>
        <span
          className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-medium ${statusColor}`}
        >
          {statusLabel}
        </span>
      </div>

      <div className="flex items-center justify-between text-xs text-slate-500 mt-1">
        <span>
          Deadline:{" "}
          <span className="font-medium">
            {contract.deadline}
          </span>
        </span>
        <span>
          XP at stake:{" "}
          <span className="font-semibold text-emerald-700">
            {contract.xpAtStake ?? 50}
          </span>
        </span>
      </div>
    </div>
  );
}