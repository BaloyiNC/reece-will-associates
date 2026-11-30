export type MatterStatus =
  | "Active"
  | "Awaiting client"
  | "In review"
  | "On hold"
  | "Completed";

export type AppSection = "Overview" | "Matters" | "Tasks" | "Client updates" | "Reports";

export interface MatterTask {
  id: string;
  title: string;
  dueAt: string;
  done: boolean;
}

export interface ClientUpdate {
  id: string;
  message: string;
  publishedAt: string;
  author: string;
}

export interface Matter {
  id: string;
  reference: string;
  title: string;
  client: string;
  clientInitials: string;
  area: string;
  lawyer: string;
  lawyerInitials: string;
  status: MatterStatus;
  stage: string;
  nextMilestone: string;
  milestoneAt: string;
  progress: number;
  lastTouched: string;
  internalNote: string;
  tasks: MatterTask[];
  updates: ClientUpdate[];
}
