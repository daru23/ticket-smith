import { useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

interface Props {
  value: string;
  onChange: (v: string) => void;
}

type Tab = "edit" | "preview";

function CopyDescriptionButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  function copy() {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    });
  }

  return (
    <button
      type="button"
      onClick={copy}
      title="Copy as Jira markdown"
      className="flex items-center gap-1 text-xs text-gray-400 hover:text-indigo-600 border border-gray-200 rounded px-2 py-0.5 transition-colors"
    >
      {copied ? (
        <>
          <CheckIcon />
          Copied!
        </>
      ) : (
        <>
          <CopyIcon />
          Copy for Jira
        </>
      )}
    </button>
  );
}

export function DescriptionField({ value, onChange }: Props) {
  const [tab, setTab] = useState<Tab>("edit");

  return (
    <div>
      {/* Header row: label + tabs + copy button */}
      <div className="flex items-center justify-between mb-1">
        <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
          Description
        </label>
        <div className="flex items-center gap-2">
          <CopyDescriptionButton text={value} />
          <TabSwitch active={tab} onChange={setTab} />
        </div>
      </div>

      {tab === "edit" ? (
        <textarea
          className="w-full border border-gray-200 rounded px-3 py-2 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-indigo-400 resize-none"
          rows={8}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Markdown description…"
        />
      ) : (
        <div className="border border-gray-200 rounded px-4 py-3 min-h-[12rem] bg-white overflow-auto prose prose-sm prose-slate max-w-none">
          {value.trim() ? (
            <ReactMarkdown remarkPlugins={[remarkGfm]}>{value}</ReactMarkdown>
          ) : (
            <p className="text-gray-400 text-sm italic">Nothing to preview yet.</p>
          )}
        </div>
      )}

      {tab === "preview" && (
        <p className="mt-1 text-xs text-gray-400">
          Preview uses standard markdown — paste directly into a Jira next-gen / team-managed project description field.
        </p>
      )}
    </div>
  );
}

// ── small sub-components ───────────────────────────────────────────────────

function TabSwitch({ active, onChange }: { active: Tab; onChange: (t: Tab) => void }) {
  return (
    <div className="flex rounded overflow-hidden border border-gray-200 text-xs">
      {(["edit", "preview"] as Tab[]).map((t) => (
        <button
          key={t}
          type="button"
          onClick={() => onChange(t)}
          className={`px-2.5 py-0.5 capitalize transition-colors ${
            active === t
              ? "bg-indigo-600 text-white"
              : "bg-white text-gray-500 hover:bg-gray-50"
          }`}
        >
          {t}
        </button>
      ))}
    </div>
  );
}

function CopyIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="9" y="9" width="13" height="13" rx="2" />
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}
