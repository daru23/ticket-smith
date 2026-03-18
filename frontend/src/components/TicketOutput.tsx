import { useState } from "react";
import { DescriptionField } from "./DescriptionField";
import type { GeneratedTicket } from "../types/ticket";

interface Props {
  ticket: GeneratedTicket;
  onChange: (ticket: GeneratedTicket) => void;
  onSave: () => void;
  saving: boolean;
}

function EditableText({
  label,
  value,
  onChange,
  multiline = false,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  multiline?: boolean;
}) {
  return (
    <div>
      <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
        {label}
      </label>
      {multiline ? (
        <textarea
          className="w-full border border-gray-200 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 resize-none"
          rows={4}
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
      ) : (
        <input
          type="text"
          className="w-full border border-gray-200 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
      )}
    </div>
  );
}

function EditableList({
  label,
  items,
  onChange,
}: {
  label: string;
  items: string[];
  onChange: (items: string[]) => void;
}) {
  function updateItem(index: number, value: string) {
    const next = [...items];
    next[index] = value;
    onChange(next);
  }

  function addItem() {
    onChange([...items, ""]);
  }

  function removeItem(index: number) {
    onChange(items.filter((_, i) => i !== index));
  }

  return (
    <div>
      <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
        {label}
      </label>
      <div className="space-y-2">
        {items.map((item, i) => (
          <div key={i} className="flex gap-2">
            <input
              type="text"
              className="flex-1 border border-gray-200 rounded px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
              value={item}
              onChange={(e) => updateItem(i, e.target.value)}
            />
            <button
              type="button"
              onClick={() => removeItem(i)}
              className="text-gray-400 hover:text-red-500 text-lg leading-none px-1"
              title="Remove"
            >
              ×
            </button>
          </div>
        ))}
        <button
          type="button"
          onClick={addItem}
          className="text-sm text-indigo-600 hover:underline"
        >
          + Add item
        </button>
      </div>
    </div>
  );
}

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  function copy() {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    });
  }
  return (
    <button
      onClick={copy}
      className="text-xs text-gray-400 hover:text-indigo-600 border border-gray-200 rounded px-2 py-0.5 transition-colors"
    >
      {copied ? "Copied!" : "Copy"}
    </button>
  );
}

function ticketToClipboard(ticket: GeneratedTicket): string {
  const lines: string[] = [
    `# ${ticket.title}`,
    "",
    `**Summary:** ${ticket.summary}`,
    "",
    "## Description",
    ticket.description,
    "",
    "## Acceptance Criteria",
    ...ticket.acceptance_criteria.map((c) => `- ${c}`),
  ];
  if (ticket.subtasks.length > 0) {
    lines.push("", "## Subtasks", ...ticket.subtasks.map((s) => `- ${s}`));
  }
  lines.push(
    "",
    "## Suggested Fields",
    `- Issue type: ${ticket.suggested_fields.issue_type}`,
    `- Priority: ${ticket.suggested_fields.priority}`,
    `- Labels: ${ticket.suggested_fields.labels.join(", ")}`,
    `- Components: ${ticket.suggested_fields.components.join(", ")}`
  );
  if (ticket.assumptions.length > 0) {
    lines.push("", "## Assumptions", ...ticket.assumptions.map((a) => `- ${a}`));
  }
  return lines.join("\n");
}

export function TicketOutput({ ticket, onChange, onSave, saving }: Props) {
  function update<K extends keyof GeneratedTicket>(key: K, value: GeneratedTicket[K]) {
    onChange({ ...ticket, [key]: value });
  }

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-end gap-2">
        <CopyButton text={ticketToClipboard(ticket)} />
        <button
          onClick={onSave}
          disabled={saving}
          className="text-xs bg-indigo-600 text-white rounded px-3 py-1 hover:bg-indigo-700 disabled:opacity-50 transition-colors"
        >
          {saving ? "Saving…" : "Save draft"}
        </button>
      </div>

      <EditableText
        label="Title"
        value={ticket.title}
        onChange={(v) => update("title", v)}
      />

      <EditableText
        label="Summary"
        value={ticket.summary}
        onChange={(v) => update("summary", v)}
        multiline
      />

      <DescriptionField
        value={ticket.description}
        onChange={(v) => update("description", v)}
      />

      <EditableList
        label="Acceptance criteria"
        items={ticket.acceptance_criteria}
        onChange={(v) => update("acceptance_criteria", v)}
      />

      {(ticket.subtasks.length > 0 || true) && (
        <EditableList
          label="Subtasks (optional)"
          items={ticket.subtasks}
          onChange={(v) => update("subtasks", v)}
        />
      )}

      <div className="border-t pt-4">
        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">
          Suggested Jira fields
        </p>
        <div className="grid grid-cols-2 gap-3">
          <EditableText
            label="Issue type"
            value={ticket.suggested_fields.issue_type}
            onChange={(v) =>
              update("suggested_fields", { ...ticket.suggested_fields, issue_type: v })
            }
          />
          <EditableText
            label="Priority"
            value={ticket.suggested_fields.priority}
            onChange={(v) =>
              update("suggested_fields", { ...ticket.suggested_fields, priority: v })
            }
          />
          <EditableList
            label="Labels"
            items={ticket.suggested_fields.labels}
            onChange={(v) =>
              update("suggested_fields", { ...ticket.suggested_fields, labels: v })
            }
          />
          <EditableList
            label="Components"
            items={ticket.suggested_fields.components}
            onChange={(v) =>
              update("suggested_fields", { ...ticket.suggested_fields, components: v })
            }
          />
        </div>
      </div>

      {ticket.assumptions.length > 0 && (
        <div className="bg-amber-50 border border-amber-200 rounded-md p-3">
          <p className="text-xs font-semibold text-amber-700 mb-1">Assumptions</p>
          <ul className="text-sm text-amber-800 space-y-1 list-disc list-inside">
            {ticket.assumptions.map((a, i) => (
              <li key={i}>{a}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
