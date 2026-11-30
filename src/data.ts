import type { Matter } from "./types";

const dateInDays = (days: number) => {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date.toISOString();
};

const task = (id: string, title: string, dueInDays: number, done = false) => ({
  id,
  title,
  dueAt: dateInDays(dueInDays),
  done,
});

export const initialMatters: Matter[] = [
  {
    id: "matter-1",
    reference: "RW-26-041",
    title: "Residential purchase review",
    client: "Morgan Ellis",
    clientInitials: "ME",
    area: "Property",
    lawyer: "Elena Carter",
    lawyerInitials: "EC",
    status: "Active",
    stage: "Preparation",
    nextMilestone: "Title review",
    milestoneAt: dateInDays(2),
    progress: 42,
    lastTouched: dateInDays(0),
    internalNote: "Confirm the title search scope with the conveyancing team.",
    tasks: [
      task("task-1", "Review title search", 1),
      task("task-2", "Prepare client questions", 3),
      task("task-3", "Open matter checklist", -1, true),
    ],
    updates: [
      {
        id: "update-1",
        message: "We have received the initial property documents and are reviewing them. We will share the next steps after our title review.",
        publishedAt: dateInDays(-1),
        author: "Elena Carter",
      },
    ],
  },
  {
    id: "matter-2",
    reference: "RW-26-038",
    title: "Supplier agreement review",
    client: "Northline Studio",
    clientInitials: "NS",
    area: "Commercial",
    lawyer: "Daniel Brooks",
    lawyerInitials: "DB",
    status: "In review",
    stage: "Review",
    nextMilestone: "Draft returned",
    milestoneAt: dateInDays(4),
    progress: 68,
    lastTouched: dateInDays(-1),
    internalNote: "Compare indemnity language against the firm's standard clause library.",
    tasks: [
      task("task-4", "Compare liability clauses", 2),
      task("task-5", "Send revised draft", 4),
    ],
    updates: [
      {
        id: "update-2",
        message: "The agreement is with our team for review. We are checking key obligations and will update you when the review is complete.",
        publishedAt: dateInDays(-2),
        author: "Daniel Brooks",
      },
    ],
  },
  {
    id: "matter-3",
    reference: "RW-26-035",
    title: "Estate planning consultation",
    client: "Jamie Rivera",
    clientInitials: "JR",
    area: "Private client",
    lawyer: "Elena Carter",
    lawyerInitials: "EC",
    status: "Awaiting client",
    stage: "Intake",
    nextMilestone: "Client documents",
    milestoneAt: dateInDays(5),
    progress: 25,
    lastTouched: dateInDays(-2),
    internalNote: "Client information checklist sent; follow up if not received by Friday.",
    tasks: [
      task("task-6", "Check for intake documents", 2),
      task("task-7", "Book follow-up meeting", 5),
    ],
    updates: [
      {
        id: "update-3",
        message: "Your information checklist is ready in the portal. Please contact our office if you need help completing it.",
        publishedAt: dateInDays(-2),
        author: "Elena Carter",
      },
    ],
  },
  {
    id: "matter-4",
    reference: "RW-26-029",
    title: "Commercial lease negotiation",
    client: "Alder & Finch",
    clientInitials: "AF",
    area: "Commercial",
    lawyer: "Priya Nair",
    lawyerInitials: "PN",
    status: "Active",
    stage: "Negotiation",
    nextMilestone: "Counterparty response",
    milestoneAt: dateInDays(3),
    progress: 76,
    lastTouched: dateInDays(-1),
    internalNote: "Track response to the revised repair and break clauses.",
    tasks: [
      task("task-8", "Review counterparty response", 3),
      task("task-9", "Update negotiation summary", 6),
    ],
    updates: [
      {
        id: "update-4",
        message: "The revised terms have been sent to the other party. We are waiting for their response and will let you know when it arrives.",
        publishedAt: dateInDays(-1),
        author: "Priya Nair",
      },
    ],
  },
  {
    id: "matter-5",
    reference: "RW-26-024",
    title: "Employment policy advice",
    client: "Fieldwork Collective",
    clientInitials: "FC",
    area: "Employment",
    lawyer: "Daniel Brooks",
    lawyerInitials: "DB",
    status: "On hold",
    stage: "Intake",
    nextMilestone: "Client instructions",
    milestoneAt: dateInDays(7),
    progress: 30,
    lastTouched: dateInDays(-4),
    internalNote: "Awaiting the client's confirmation of the staff handbook version.",
    tasks: [
      task("task-10", "Confirm handbook version", 4),
      task("task-11", "Resume policy review", 8),
    ],
    updates: [
      {
        id: "update-5",
        message: "We are waiting for one document before continuing the review. Please send it when convenient or let us know if you have questions.",
        publishedAt: dateInDays(-3),
        author: "Daniel Brooks",
      },
    ],
  },
  {
    id: "matter-6",
    reference: "RW-26-018",
    title: "Business formation guidance",
    client: "Lumen Workshop",
    clientInitials: "LW",
    area: "Commercial",
    lawyer: "Priya Nair",
    lawyerInitials: "PN",
    status: "Completed",
    stage: "Complete",
    nextMilestone: "Matter closed",
    milestoneAt: dateInDays(-2),
    progress: 100,
    lastTouched: dateInDays(-5),
    internalNote: "Closure checklist complete. Confirm final invoice outside this prototype.",
    tasks: [
      task("task-12", "Send final documents", -2, true),
      task("task-13", "Complete closure checklist", -2, true),
    ],
    updates: [
      {
        id: "update-6",
        message: "The agreed work is complete. Your final documents are available from the firm; please contact us with any follow-up questions.",
        publishedAt: dateInDays(-5),
        author: "Priya Nair",
      },
    ],
  },
];

export const lawyers = ["Elena Carter", "Daniel Brooks", "Priya Nair"];

export const clientNames = Array.from(
  new Set(initialMatters.map((matter) => matter.client)),
);
