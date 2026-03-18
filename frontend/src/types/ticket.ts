export interface SuggestedFields {
  issue_type: string;
  priority: string;
  labels: string[];
  components: string[];
}

export interface GeneratedTicket {
  title: string;
  summary: string;
  description: string;
  acceptance_criteria: string[];
  subtasks: string[];
  suggested_fields: SuggestedFields;
  assumptions: string[];
}

export interface Draft {
  id: number;
  title: string;
  raw_input: string;
  issue_type: string;
  context: string | null;
  ticket: GeneratedTicket;
  created_at: string;
  updated_at: string;
}

export type IssueType = "Story" | "Bug" | "Task" | "Epic" | "Subtask";

export const ISSUE_TYPES: IssueType[] = ["Story", "Bug", "Task", "Epic", "Subtask"];
