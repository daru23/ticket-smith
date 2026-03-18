import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { DraftHistory } from "../components/DraftHistory";
import type { Draft } from "../types/ticket";

export function HistoryPage() {
  const navigate = useNavigate();

  function handleOpen(draft: Draft) {
    // Navigate to generator with draft state
    navigate("/", {
      state: {
        draftId: draft.id,
        ticket: draft.ticket,
        rawInput: draft.raw_input,
        issueType: draft.issue_type,
        context: draft.context,
      },
    });
  }

  return (
    <div className="max-w-2xl">
      <h1 className="text-lg font-semibold text-gray-800 mb-4">Draft history</h1>
      <div className="border border-gray-200 rounded-lg overflow-hidden">
        <DraftHistory onOpen={handleOpen} />
      </div>
    </div>
  );
}
