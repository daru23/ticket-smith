import { useState } from "react";
import { createDraft, updateDraft } from "../api/client";
import { TicketForm } from "../components/TicketForm";
import { TicketOutput } from "../components/TicketOutput";
import { useTicketGenerator } from "../hooks/useTicketGenerator";
import type { GeneratedTicket } from "../types/ticket";

interface Props {
  initialDraftId?: number;
  initialTicket?: GeneratedTicket;
  initialRawInput?: string;
  initialIssueType?: string;
  initialContext?: string;
}

export function GeneratorPage({
  initialDraftId,
  initialTicket,
  initialRawInput = "",
  initialIssueType = "Story",
  initialContext = "",
}: Props) {
  const { ticket, loading, error, generate, updateTicket } = useTicketGenerator();
  const [saving, setSaving] = useState(false);
  const [savedDraftId, setSavedDraftId] = useState<number | undefined>(initialDraftId);
  const [lastInput, setLastInput] = useState({
    rawInput: initialRawInput,
    issueType: initialIssueType,
    context: initialContext,
  });

  const displayTicket = ticket ?? initialTicket ?? null;
  const showOutputPanel = loading || displayTicket !== null;

  async function handleGenerate(rawInput: string, issueType: string, context: string) {
    setLastInput({ rawInput, issueType, context });
    setSavedDraftId(undefined);
    await generate(rawInput, issueType, context);
  }

  async function handleSave() {
    if (!displayTicket) return;
    setSaving(true);
    try {
      if (savedDraftId) {
        await updateDraft(savedDraftId, displayTicket);
      } else {
        const draft = await createDraft({
          raw_input: lastInput.rawInput,
          issue_type: lastInput.issueType,
          context: lastInput.context || undefined,
          ticket: displayTicket,
        });
        setSavedDraftId(draft.id);
      }
    } catch (err) {
      alert(err instanceof Error ? err.message : "Failed to save draft");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="max-w-3xl mx-auto space-y-0">

      {/* ── Step 1: Input ── */}
      <Step number={1} title="Describe your task">
        <TicketForm
          onGenerate={handleGenerate}
          loading={loading}
          initialRawInput={initialRawInput}
          initialIssueType={initialIssueType}
          initialContext={initialContext}
        />
        {error && (
          <div className="mt-3 bg-red-50 border border-red-200 text-red-700 text-sm rounded-md px-3 py-2">
            {error}
          </div>
        )}
      </Step>

      {/* ── Connector ── */}
      {showOutputPanel && <FlowConnector loading={loading} />}

      {/* ── Step 2: Output ── */}
      {showOutputPanel && (
        <Step number={2} title="Review & edit your ticket">
          {loading ? (
            <div className="flex items-center gap-3 py-8 justify-center text-gray-400">
              <SpinnerIcon />
              <span className="text-sm animate-pulse">Generating your ticket…</span>
            </div>
          ) : displayTicket ? (
            <TicketOutput
              ticket={displayTicket}
              onChange={updateTicket}
              onSave={handleSave}
              saving={saving}
            />
          ) : null}
        </Step>
      )}

    </div>
  );
}

// ── Step card ──────────────────────────────────────────────────────────────

function Step({
  number,
  title,
  children,
}: {
  number: number;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="bg-white border border-gray-200 rounded-xl shadow-sm">
      {/* Card header */}
      <div className="flex items-center gap-3 px-5 py-3 border-b border-gray-100">
        <span className="flex items-center justify-center w-6 h-6 rounded-full bg-indigo-600 text-white text-xs font-bold shrink-0">
          {number}
        </span>
        <h2 className="text-sm font-semibold text-gray-700">{title}</h2>
      </div>
      {/* Card body */}
      <div className="px-5 py-4">{children}</div>
    </div>
  );
}

// ── Flow connector ─────────────────────────────────────────────────────────

function FlowConnector({ loading }: { loading: boolean }) {
  return (
    <div className="flex flex-col items-center py-1 select-none" aria-hidden>
      <div
        className={`w-px h-5 transition-colors duration-300 ${
          loading ? "bg-indigo-400" : "bg-gray-300"
        }`}
      />
      <svg
        width="12"
        height="8"
        viewBox="0 0 12 8"
        className={`transition-colors duration-300 ${
          loading ? "text-indigo-400" : "text-gray-300"
        }`}
        fill="currentColor"
      >
        <path d="M6 8 L0 0 L12 0 Z" />
      </svg>
    </div>
  );
}

function SpinnerIcon() {
  return (
    <svg
      className="animate-spin text-indigo-500"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
    >
      <path d="M21 12a9 9 0 1 1-6.219-8.56" />
    </svg>
  );
}
