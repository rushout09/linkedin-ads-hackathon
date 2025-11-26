"use client";

import { useState } from "react";
import { createCampaign, type CampaignResponse } from "@/lib/client";

const objectives = [
  "BRAND_AWARENESS",
  "LEAD_GENERATION",
  "WEBSITE_VISITS",
  "ENGAGEMENT"
];

export function AdForm() {
  const [projectName, setProjectName] = useState("");
  const [websiteUrl, setWebsiteUrl] = useState("");
  const [objective, setObjective] = useState(objectives[1]);
  const [dailyBudget, setDailyBudget] = useState(250);
  const [audiencePersona, setAudiencePersona] = useState("B2B SaaS founders");
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<CampaignResponse | null>(null);
  const [error, setError] = useState("");

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitting(true);
    setError("");
    setResult(null);

    try {
      const response = await createCampaign({
        projectName,
        websiteUrl,
        objective,
        dailyBudget,
        audiencePersona
      });
      setResult(response);
    } catch (err) {
      console.error(err);
      setError("Failed to create campaign. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[3fr,2fr]">
      <form
        onSubmit={handleSubmit}
        className="rounded-3xl border border-slate-200 bg-white p-8 shadow-lg shadow-slate-200/70"
      >
        <div className="mb-8 space-y-2">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-400">
            Campaign brief
          </p>
          <h2 className="text-3xl font-bold text-slate-900">
            Tell us about your launch
          </h2>
          <p className="text-base text-slate-500">
            We will generate creative, target persona, and bidding strategy
            tailored to LinkedIn&apos;s ad platform.
          </p>
        </div>

        <div className="space-y-6">
          <label className="block space-y-2">
            <span className="text-sm font-semibold text-slate-600">
              Project name
            </span>
            <input
              className="w-full rounded-2xl border border-slate-200 bg-slate-50/60 px-4 py-3 text-base outline-none transition focus:border-slate-400 focus:bg-white focus:ring-2 focus:ring-slate-100"
              placeholder="Nimbus AI Launch"
              value={projectName}
              onChange={(e) => setProjectName(e.target.value)}
              required
            />
          </label>

          <label className="block space-y-2">
            <span className="text-sm font-semibold text-slate-600">
              Website URL
            </span>
            <input
              className="w-full rounded-2xl border border-slate-200 bg-slate-50/60 px-4 py-3 text-base outline-none transition focus:border-slate-400 focus:bg-white focus:ring-2 focus:ring-slate-100"
              placeholder="https://nimbus.ai"
              type="url"
              value={websiteUrl}
              onChange={(e) => setWebsiteUrl(e.target.value)}
              required
            />
          </label>

          <label className="block space-y-2">
            <span className="text-sm font-semibold text-slate-600">
              Objective
            </span>
            <select
              className="w-full rounded-2xl border border-slate-200 bg-slate-50/60 px-4 py-3 text-base outline-none transition focus:border-slate-400 focus:bg-white focus:ring-2 focus:ring-slate-100"
              value={objective}
              onChange={(e) => setObjective(e.target.value)}
            >
              {objectives.map((item) => (
                <option key={item} value={item}>
                  {item.replace("_", " ")}
                </option>
              ))}
            </select>
          </label>

          <label className="block space-y-2">
            <div className="flex items-center justify-between text-sm font-semibold text-slate-600">
              <span>Daily budget</span>
              <span className="text-slate-400">${dailyBudget}</span>
            </div>
            <input
              type="range"
              min={50}
              max={2000}
              step={25}
              value={dailyBudget}
              onChange={(e) => setDailyBudget(parseInt(e.target.value, 10))}
              className="w-full accent-blue-600"
            />
          </label>

          <label className="block space-y-2">
            <span className="text-sm font-semibold text-slate-600">
              Audience persona
            </span>
            <textarea
              className="w-full rounded-2xl border border-slate-200 bg-slate-50/60 px-4 py-3 text-base outline-none transition focus:border-slate-400 focus:bg-white focus:ring-2 focus:ring-slate-100"
              rows={4}
              value={audiencePersona}
              onChange={(e) => setAudiencePersona(e.target.value)}
              placeholder="Mid-market revenue leaders at AI-native SaaS companies"
            />
          </label>
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="mt-8 w-full rounded-2xl bg-slate-900 px-6 py-4 text-lg font-semibold text-white shadow-lg shadow-slate-900/20 transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-400"
        >
          {submitting ? "Syncing with LinkedIn..." : "Generate LinkedIn campaign"}
        </button>

        {error && (
          <p className="mt-4 text-center text-sm font-medium text-rose-500">
            {error}
          </p>
        )}
      </form>

      <aside className="space-y-4 rounded-3xl border border-slate-200 bg-gradient-to-b from-white via-white to-slate-50 p-6 shadow-inner shadow-white">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-400">
          Campaign preview
        </p>

        {result ? (
          <div className="space-y-4 rounded-2xl border border-slate-100 bg-white/70 p-5">
            <div className="space-y-1">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                Campaign ID
              </p>
              <p className="font-mono text-sm text-slate-600">
                {result.campaignId}
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                Headline
              </p>
              <p className="text-lg font-semibold text-slate-900">
                {result.previewHeadline}
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                Copy
              </p>
              <p className="text-sm leading-relaxed text-slate-600">
                {result.previewBody}
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                Status
              </p>
              <p className="inline-flex rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-600">
                {result.status}
              </p>
            </div>
          </div>
        ) : (
          <div className="space-y-4 text-sm text-slate-500">
            <p>
              Plug in your launch details and we&apos;ll mirror LinkedIn&apos;s
              Marketing API to spin up creative, audiences, and budgets ready
              for review.
            </p>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>• Smart objective mapping</li>
              <li>• Audience persona synthesis</li>
              <li>• Creative preview bundle</li>
              <li>• Compliance-safe defaults</li>
            </ul>
          </div>
        )}
      </aside>
    </div>
  );
}

