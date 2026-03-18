import { useState } from "react";
import { generateTicket } from "../api/client";
import type { GeneratedTicket } from "../types/ticket";

interface State {
  ticket: GeneratedTicket | null;
  loading: boolean;
  error: string | null;
}

export function useTicketGenerator() {
  const [state, setState] = useState<State>({ ticket: null, loading: false, error: null });

  async function generate(rawInput: string, issueType: string, context: string) {
    setState({ ticket: null, loading: true, error: null });
    try {
      const { ticket } = await generateTicket({
        raw_input: rawInput,
        issue_type: issueType,
        context: context || undefined,
      });
      setState({ ticket, loading: false, error: null });
    } catch (err) {
      setState({
        ticket: null,
        loading: false,
        error: err instanceof Error ? err.message : "Unknown error",
      });
    }
  }

  function updateTicket(ticket: GeneratedTicket) {
    setState((prev) => ({ ...prev, ticket }));
  }

  return { ...state, generate, updateTicket };
}
