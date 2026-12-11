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
    id: "engagement-1",
    reference: "RW-26-041",
    title: "Monthly bookkeeping and management accounts",
    client: "Northline Fabrication",
    clientInitials: "NF",
    service: "Accounting",
    adviser: "Thandi Mokoena",
    adviserInitials: "TM",
    status: "Active",
    stage: "Processing",
    nextMilestone: "Management accounts review",
    milestoneAt: dateInDays(2),
    progress: 68,
    lastTouched: dateInDays(0),
    internalNote: "Confirm the bank reconciliation exceptions before drafting the monthly pack.",
    tasks: [
      task("task-1", "Reconcile operating account", 1),
      task("task-2", "Review supplier invoices", 3),
      task("task-3", "Import prior-month transactions", -1, true),
    ],
    updates: [
      {
        id: "update-1",
        message: "We have received the latest records and are preparing your management accounts. We will share the review pack once our checks are complete.",
        publishedAt: dateInDays(-1),
        author: "Thandi Mokoena",
      },
    ],
  },
  {
    id: "engagement-2",
    reference: "RW-26-038",
    title: "Quarterly VAT return",
    client: "Lumen Solar",
    clientInitials: "LS",
    service: "Tax",
    adviser: "Arjun Patel",
    adviserInitials: "AP",
    status: "In review",
    stage: "Review",
    nextMilestone: "Return review",
    milestoneAt: dateInDays(4),
    progress: 76,
    lastTouched: dateInDays(-1),
    internalNote: "Review the supporting schedules and confirm the input VAT exceptions.",
    tasks: [
      task("task-4", "Match supporting invoices", 2),
      task("task-5", "Prepare VAT return summary", 4),
    ],
    updates: [
      {
        id: "update-2",
        message: "Your VAT records are being reviewed. We will confirm the return summary and any follow-up items before submission.",
        publishedAt: dateInDays(-2),
        author: "Arjun Patel",
      },
    ],
  },
  {
    id: "engagement-3",
    reference: "RW-26-035",
    title: "Annual financial statements",
    client: "Cedar & Stone Design",
    clientInitials: "CS",
    service: "Financial reporting",
    adviser: "Thandi Mokoena",
    adviserInitials: "TM",
    status: "Awaiting records",
    stage: "Client action",
    nextMilestone: "Outstanding records received",
    milestoneAt: dateInDays(5),
    progress: 42,
    lastTouched: dateInDays(-2),
    internalNote: "Year-end checklist sent; confirm the fixed asset schedule when received.",
    tasks: [
      task("task-6", "Check year-end documents", 2),
      task("task-7", "Draft statements after records arrive", 5),
    ],
    updates: [
      {
        id: "update-3",
        message: "We have sent your year-end records checklist. Please contact our office if you would like help with any of the requested items.",
        publishedAt: dateInDays(-2),
        author: "Thandi Mokoena",
      },
    ],
  },
  {
    id: "engagement-4",
    reference: "RW-26-029",
    title: "Monthly payroll processing",
    client: "Fieldwork Collective",
    clientInitials: "FC",
    service: "Payroll",
    adviser: "Lauren Jacobs",
    adviserInitials: "LJ",
    status: "Active",
    stage: "Processing",
    nextMilestone: "Payroll review",
    milestoneAt: dateInDays(3),
    progress: 82,
    lastTouched: dateInDays(-1),
    internalNote: "Check approved overtime changes against the submitted payroll schedule.",
    tasks: [
      task("task-8", "Review payroll changes", 3),
      task("task-9", "Prepare payroll summary", 6),
    ],
    updates: [
      {
        id: "update-4",
        message: "We are processing this month's payroll and will share the summary for review before the scheduled pay date.",
        publishedAt: dateInDays(-1),
        author: "Lauren Jacobs",
      },
    ],
  },
  {
    id: "engagement-5",
    reference: "RW-26-024",
    title: "Cloud accounting setup",
    client: "Morrow & Finch Trading",
    clientInitials: "MF",
    service: "Systems advisory",
    adviser: "Arjun Patel",
    adviserInitials: "AP",
    status: "On hold",
    stage: "Onboarding",
    nextMilestone: "Opening balances confirmed",
    milestoneAt: dateInDays(7),
    progress: 30,
    lastTouched: dateInDays(-4),
    internalNote: "Awaiting approval of the opening balances before completing the platform setup.",
    tasks: [
      task("task-10", "Confirm opening balances", 4),
      task("task-11", "Complete chart of accounts setup", 8),
    ],
    updates: [
      {
        id: "update-5",
        message: "We are ready to continue with your accounting system setup once the opening balances have been confirmed.",
        publishedAt: dateInDays(-3),
        author: "Arjun Patel",
      },
    ],
  },
  {
    id: "engagement-6",
    reference: "RW-26-018",
    title: "Provisional tax planning",
    client: "Brightpath Learning",
    clientInitials: "BL",
    service: "Tax advisory",
    adviser: "Lauren Jacobs",
    adviserInitials: "LJ",
    status: "Completed",
    stage: "Complete",
    nextMilestone: "Planning summary shared",
    milestoneAt: dateInDays(-2),
    progress: 100,
    lastTouched: dateInDays(-5),
    internalNote: "Planning summary reviewed; confirm any changes with the client at the next check-in.",
    tasks: [
      task("task-12", "Prepare tax estimate", -2, true),
      task("task-13", "Share planning summary", -2, true),
    ],
    updates: [
      {
        id: "update-6",
        message: "Your provisional tax planning summary is ready. Please contact your adviser if you have any questions about the next steps.",
        publishedAt: dateInDays(-5),
        author: "Lauren Jacobs",
      },
    ],
  },
];

export const advisers = ["Thandi Mokoena", "Arjun Patel", "Lauren Jacobs"];
