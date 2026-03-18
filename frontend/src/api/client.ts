import type { Draft, GeneratedTicket } from "../types/ticket";

const BASE_URL = "/api";

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.detail ?? `Request failed: ${res.status}`);
  }
  if (res.status === 204) return undefined as T;
  return res.json();
}

// --- Ticket generation ---

export interface GenerateRequest {
  raw_input: string;
  issue_type: string;
  context?: string;
}

export function generateTicket(payload: GenerateRequest): Promise<{ ticket: GeneratedTicket }> {
  return request("/tickets/generate", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

// --- Drafts ---

export function listDrafts(): Promise<Draft[]> {
  return request("/drafts");
}

export function getDraft(id: number): Promise<Draft> {
  return request(`/drafts/${id}`);
}

export interface CreateDraftPayload {
  raw_input: string;
  issue_type: string;
  context?: string;
  ticket: GeneratedTicket;
}

export function createDraft(payload: CreateDraftPayload): Promise<Draft> {
  return request("/drafts", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function updateDraft(id: number, ticket: GeneratedTicket): Promise<Draft> {
  return request(`/drafts/${id}`, {
    method: "PUT",
    body: JSON.stringify({ ticket }),
  });
}

export function deleteDraft(id: number): Promise<void> {
  return request(`/drafts/${id}`, { method: "DELETE" });
}
