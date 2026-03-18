import { useState } from "react";
import { ISSUE_TYPES } from "../types/ticket";

interface Props {
  onGenerate: (rawInput: string, issueType: string, context: string) => void;
  loading: boolean;
  initialRawInput?: string;
  initialIssueType?: string;
  initialContext?: string;
}

export function TicketForm({
  onGenerate,
  loading,
  initialRawInput = "",
  initialIssueType = "Story",
  initialContext = "",
}: Props) {
  const [rawInput, setRawInput] = useState(initialRawInput);
  const [issueType, setIssueType] = useState(initialIssueType);
  const [context, setContext] = useState(initialContext);
  const [showContext, setShowContext] = useState(Boolean(initialContext));

  const canSubmit = !loading && rawInput.trim().length >= 5;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!canSubmit) return;
    onGenerate(rawInput.trim(), issueType, context.trim());
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      {/* Main row: textarea + controls */}
      <div className="flex gap-4 items-start">
        {/* Textarea — takes all remaining width */}
        <textarea
          className="flex-1 border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none disabled:bg-gray-50 disabled:text-gray-400"
          rows={4}
          placeholder="e.g. Add a way for users to reset their password via email…"
          value={rawInput}
          onChange={(e) => setRawInput(e.target.value)}
          required
          minLength={5}
          disabled={loading}
        />

        {/* Controls column */}
        <div className="flex flex-col gap-2 min-w-[9rem]">
          <select
            className="border border-gray-300 rounded-md px-2 py-2 text-sm w-full focus:outline-none focus:ring-2 focus:ring-indigo-500 disabled:bg-gray-50 disabled:text-gray-400"
            value={issueType}
            onChange={(e) => setIssueType(e.target.value)}
            disabled={loading}
          >
            {ISSUE_TYPES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>

          <button
            type="button"
            className="text-xs text-indigo-600 hover:text-indigo-800 text-left px-1 disabled:opacity-40"
            onClick={() => setShowContext((v) => !v)}
            disabled={loading}
          >
            {showContext ? "− Hide context" : "+ Add context"}
          </button>

          <button
            type="submit"
            disabled={!canSubmit}
            className="mt-auto flex items-center justify-center gap-1.5 bg-indigo-600 text-white py-2 px-3 rounded-md font-medium text-sm hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {loading ? (
              <>
                <SpinnerIcon />
                Generating…
              </>
            ) : (
              <>
                Generate
                <ArrowIcon />
              </>
            )}
          </button>
        </div>
      </div>

      {/* Context field — full width, below main row */}
      {showContext && (
        <textarea
          className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none disabled:bg-gray-50 disabled:text-gray-400"
          rows={2}
          placeholder="e.g. Auth service, JWT tokens, Node.js backend. Team uses BEM for CSS."
          value={context}
          onChange={(e) => setContext(e.target.value)}
          disabled={loading}
        />
      )}
    </form>
  );
}

function ArrowIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  );
}

function SpinnerIcon() {
  return (
    <svg
      className="animate-spin"
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
    >
      <path d="M21 12a9 9 0 1 1-6.219-8.56" />
    </svg>
  );
}
