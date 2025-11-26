import { PenSquare, ShieldCheck, Sparkles } from "lucide-react";
import { AdForm } from "@/components/AdForm";
import { StatusCard } from "@/components/StatusCard";

const timeline = [
  {
    label: "Compliance guardrails",
    value: "Audit-ready brief",
    status: "ready"
  },
  {
    label: "Creative intelligence",
    value: "3 ad concepts",
    status: "pending"
  },
  {
    label: "Audience calibration",
    value: "Enterprise RevOps",
    status: "pending"
  }
] as const;

export default function Page() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-slate-100 px-4 py-16 lg:px-8">
      <section className="mx-auto max-w-6xl">
        <header className="mb-12 grid gap-6 lg:grid-cols-[2fr,1fr]">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">
              <Sparkles className="h-4 w-4 text-blue-600" />
              autopilot for linkedin
            </p>
            <h1 className="mt-6 text-5xl font-black tracking-tight text-slate-900">
              Launch LinkedIn ads that feel senior-team legit – in minutes.
            </h1>
            <p className="mt-4 text-lg text-slate-600">
              Pipe your project telemetry into a workflow that drafts creatives,
              budgets, and targeting with LinkedIn Marketing API parity. Less
              spreadsheet juggling, more validated demand.
            </p>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-lg shadow-slate-200/70">
            <div className="flex items-center gap-3 text-sm font-semibold text-slate-500">
              <ShieldCheck className="h-5 w-5 text-emerald-500" />
              SOC 2 ready workspace
            </div>
            <p className="mt-3 text-2xl font-semibold text-slate-900">
              Preflighted for LinkedIn compliance, with automated creative
              previews.
            </p>
            <p className="mt-3 text-sm text-slate-500">
              Use your sandbox token to auto-provision a campaign shell you can
              push live once approved internally.
            </p>
          </div>
        </header>

        <section className="mb-10 grid gap-4 md:grid-cols-3">
          {timeline.map((item) => (
            <StatusCard
              key={item.label}
              label={item.label}
              value={item.value}
              status={item.status}
            />
          ))}
        </section>

        <section className="relative">
          <div className="pointer-events-none absolute -top-6 -right-6 hidden rounded-full bg-blue-500/10 p-6 blur-3xl lg:block" />
          <AdForm />
          <div className="mt-8 flex items-center gap-3 text-sm text-slate-500">
            <PenSquare className="h-4 w-4" />
            Campaign blueprints sync directly to the Node orchestrator.
          </div>
        </section>
      </section>
    </main>
  );
}

