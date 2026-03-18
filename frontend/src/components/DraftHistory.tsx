import { useEffect, useState } from "react";
import { deleteDraft, listDrafts } from "../api/client";
import type { Draft } from "../types/ticket";

interface Props {
  onOpen: (draft: Draft) => void;
}

export function DraftHistory({ onOpen }: Props) {
  const [drafts, setDrafts] = useState<Draft[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  async function load() {
    setLoading(true);
    setError(null);
    try {
      setDrafts(await listDrafts());
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load drafts");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function handleDelete(id: number, e: React.MouseEvent) {
    e.stopPropagation();
    if (!confirm("Delete this draft?")) return;
    try {
      await deleteDraft(id);
      setDrafts((prev) => prev.filter((d) => d.id !== id));
    } catch {
      alert("Failed to delete draft.");
    }
  }

  if (loading) return <p className="text-sm text-gray-500 p-4">Loading drafts…</p>;
  if (error) return <p className="text-sm text-red-500 p-4">{error}</p>;
  if (drafts.length === 0)
    return <p className="text-sm text-gray-400 p-4">No drafts saved yet.</p>;

  return (
    <div className="divide-y divide-gray-100">
      {drafts.map((draft) => (
        <div
          key={draft.id}
          className="flex items-start justify-between p-4 hover:bg-gray-50 cursor-pointer group"
          onClick={() => onOpen(draft)}
        >
          <div className="min-w-0">
            <p className="text-sm font-medium text-gray-800 truncate">{draft.title}</p>
            <p className="text-xs text-gray-400 mt-0.5">
              {draft.issue_type} ·{" "}
              {new Date(draft.created_at).toLocaleDateString(undefined, {
                month: "short",
                day: "numeric",
                year: "numeric",
              })}
            </p>
          </div>
          <button
            onClick={(e) => handleDelete(draft.id, e)}
            className="ml-4 text-gray-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity text-lg leading-none flex-shrink-0"
            title="Delete draft"
          >
            ×
          </button>
        </div>
      ))}
    </div>
  );
}
