import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import {
  ArrowDownRight,
  ArrowRight,
  Bell,
  BriefcaseBusiness,
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronDown,
  CircleHelp,
  ClipboardList,
  Clock3,
  FileText,
  Filter,
  LayoutDashboard,
  LockKeyhole,
  LogOut,
  Menu,
  MessageSquareText,
  Plus,
  Search,
  Send,
  Settings2,
  ShieldCheck,
  Sparkles,
  UsersRound,
  X,
} from "lucide-react";
import { advisers, initialMatters } from "./data";
import LandingPage from "./LandingPage";
import type { AppSection, Matter, MatterStatus, MatterTask } from "./types";

const STORAGE_KEY = "reece-will-accounting-demo-v1";
const stages = ["Onboarding", "Processing", "Review", "Client action", "Complete"];
const statuses: MatterStatus[] = [
  "Active",
  "Awaiting records",
  "In review",
  "On hold",
  "Completed",
];
const navigation: { name: AppSection; icon: typeof LayoutDashboard }[] = [
  { name: "Overview", icon: LayoutDashboard },
  { name: "Engagements", icon: BriefcaseBusiness },
  { name: "Tasks", icon: ClipboardList },
  { name: "Client updates", icon: MessageSquareText },
  { name: "Reports", icon: FileText },
];

function readDemoData(): { matters: Matter[]; warning: string } {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return { matters: initialMatters, warning: "" };
    const parsed: unknown = JSON.parse(saved);
    if (
      !Array.isArray(parsed) ||
      parsed.some(
        (matter) =>
          typeof matter !== "object" ||
          matter === null ||
          typeof matter.id !== "string" ||
          !Array.isArray(matter.tasks) ||
          !Array.isArray(matter.updates),
      )
    ) {
      return {
        matters: initialMatters,
        warning: "Saved demo data was unreadable. The original sample data is shown.",
      };
    }
    return { matters: parsed as Matter[], warning: "" };
  } catch {
    return {
      matters: initialMatters,
      warning: "Browser storage is unavailable. Changes may not be saved.",
    };
  }
}

function useDialogFocus<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    const previousFocus = document.activeElement instanceof HTMLElement
      ? document.activeElement
      : null;
    const focusableItems = () =>
      Array.from(
        dialog.querySelectorAll<HTMLElement>(
          "a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex='-1'])",
        ),
      ).filter((item) => item.offsetParent !== null);
    const initialFocus =
      dialog.querySelector<HTMLElement>("[data-autofocus]") ??
      focusableItems()[0] ??
      dialog;
    initialFocus.focus();

    const keepFocusInside = (event: KeyboardEvent) => {
      if (event.key !== "Tab") return;
      const items = focusableItems();
      if (!items.length) {
        event.preventDefault();
        dialog.focus();
        return;
      }
      const currentIndex = items.indexOf(document.activeElement as HTMLElement);
      if (event.shiftKey && currentIndex <= 0) {
        event.preventDefault();
        items[items.length - 1].focus();
      } else if (!event.shiftKey && currentIndex === items.length - 1) {
        event.preventDefault();
        items[0].focus();
      }
    };

    document.addEventListener("keydown", keepFocusInside);
    return () => {
      document.removeEventListener("keydown", keepFocusInside);
      previousFocus?.focus();
    };
  }, []);
  return ref;
}

function formatDate(value: string, options?: Intl.DateTimeFormatOptions) {
  return new Intl.DateTimeFormat("en", options ?? { month: "short", day: "numeric" }).format(
    new Date(value),
  );
}

function relativeDue(value: string) {
  const days = Math.ceil((new Date(value).getTime() - Date.now()) / 86_400_000);
  if (days < 0) return `${Math.abs(days)}d overdue`;
  if (days === 0) return "Due today";
  if (days === 1) return "Due tomorrow";
  return `Due in ${days} days`;
}

function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

function WorkspaceApp({ initialClientView }: { initialClientView: boolean }) {
  const [stored] = useState(readDemoData);
  const [matters, setMatters] = useState(stored.matters);
  const [storageWarning, setStorageWarning] = useState(stored.warning);
  const [section, setSection] = useState<AppSection>("Overview");
  const [isClientView, setIsClientView] = useState(initialClientView);
  const [selectedClient, setSelectedClient] = useState(stored.matters[0]?.client ?? "");
  const [selectedMatterId, setSelectedMatterId] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All statuses");
  const [showNewMatter, setShowNewMatter] = useState(false);
  const [showUpdate, setShowUpdate] = useState(false);
  const [updateMatterId, setUpdateMatterId] = useState("");
  const [updateText, setUpdateText] = useState("");
  const [showNotifications, setShowNotifications] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [toast, setToast] = useState("");

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(matters));
      setStorageWarning("");
    } catch {
      setStorageWarning("Browser storage is unavailable. Changes will be lost when you leave.");
    }
  }, [matters]);

  useEffect(() => {
    if (!selectedMatterId && !showNewMatter && !showUpdate) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedMatterId(null);
        setShowNewMatter(false);
        setShowUpdate(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedMatterId, showNewMatter, showUpdate]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(""), 3200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    const showDemoMessage = (event: Event) => {
      setToast((event as CustomEvent<string>).detail);
    };
    window.addEventListener("demo-toast", showDemoMessage);
    return () => window.removeEventListener("demo-toast", showDemoMessage);
  }, []);

  const clientNames = useMemo(
    () => Array.from(new Set(matters.map((matter) => matter.client))),
    [matters],
  );
  const clientMatters = useMemo(
    () => matters.filter((matter) => matter.client === selectedClient),
    [matters, selectedClient],
  );
  const visibleMatters = isClientView ? clientMatters : matters;
  const selectedMatter = matters.find((matter) => matter.id === selectedMatterId) ?? null;
  const allTasks = matters.flatMap((matter) =>
    matter.tasks.map((task) => ({ ...task, matter, adviser: matter.adviser })),
  );
  const openTasks = allTasks.filter((task) => !task.done);
  const dueSoon = openTasks
    .filter((task) => new Date(task.dueAt).getTime() < Date.now() + 3 * 86_400_000)
    .sort((a, b) => a.dueAt.localeCompare(b.dueAt));
  const clientUpdateCount = matters.reduce((count, matter) => count + matter.updates.length, 0);

  const filteredMatters = visibleMatters.filter((matter) => {
    const matchesSearch = [
      matter.reference,
      matter.title,
      matter.client,
      matter.adviser,
      matter.service,
    ]
      .join(" ")
      .toLowerCase()
      .includes(search.toLowerCase());
    const matchesStatus = statusFilter === "All statuses" || matter.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  function updateMatter(id: string, updater: (matter: Matter) => Matter) {
    setMatters((current) =>
      current.map((matter) => (matter.id === id ? updater(matter) : matter)),
    );
  }

  function toggleTask(matterId: string, taskId: string) {
    updateMatter(matterId, (matter) => ({
      ...matter,
      tasks: matter.tasks.map((task) =>
        task.id === taskId ? { ...task, done: !task.done } : task,
      ),
      lastTouched: new Date().toISOString(),
    }));
    setToast("Task updated in this browser demo.");
  }

  function publishUpdate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const message = updateText.trim();
    const matter = matters.find((item) => item.id === updateMatterId);
    if (!matter || !message) return;
    updateMatter(updateMatterId, (current) => ({
      ...current,
      lastTouched: new Date().toISOString(),
      updates: [
        {
          id: `update-${Date.now()}`,
          message,
          publishedAt: new Date().toISOString(),
          author: "Thandi Mokoena",
        },
        ...current.updates,
      ],
    }));
    setShowUpdate(false);
    setUpdateText("");
    setSelectedMatterId(null);
    setToast(`Update published to ${matter.client}'s demo portal.`);
  }

  function createMatter(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const title = String(formData.get("title") ?? "").trim();
    const client = String(formData.get("client") ?? "").trim();
    const service = String(formData.get("service") ?? "Accounting");
    const adviser = String(formData.get("adviser") ?? advisers[0]);
    const due = String(formData.get("due") ?? "");
    if (!title || !client || !due) return;
    const adviserInitials = initials(adviser);
    const matter: Matter = {
      id: `engagement-${Date.now()}`,
      reference: `RW-26-${String(40 + matters.length + 1).padStart(3, "0")}`,
      title,
      client,
      clientInitials: initials(client),
      service,
      adviser,
      adviserInitials,
      status: "Active",
      stage: "Onboarding",
      nextMilestone: "Initial records review",
      milestoneAt: new Date(`${due}T12:00:00`).toISOString(),
      progress: 10,
      lastTouched: new Date().toISOString(),
      internalNote: "New demo engagement. Add staff-only notes after confirming scope.",
      tasks: [
        {
          id: `task-${Date.now()}`,
          title: "Review initial records",
          dueAt: new Date(`${due}T12:00:00`).toISOString(),
          done: false,
        },
      ],
      updates: [],
    };
    setMatters((current) => [matter, ...current]);
    setShowNewMatter(false);
    setSelectedMatterId(matter.id);
    setToast("Demo engagement added. It is stored only in this browser.");
  }

  function exportReport() {
    const header = ["Reference", "Engagement", "Client", "Service", "Assigned adviser", "Status", "Next milestone"];
    const rows = visibleMatters.map((matter) => [
      matter.reference,
      matter.title,
      matter.client,
      matter.service,
      matter.adviser,
      matter.status,
      matter.nextMilestone,
    ]);
    const csv = [header, ...rows]
      .map((row) => row.map((field) => `"${field.replaceAll('"', '""')}"`).join(","))
      .join("\r\n");
    const link = document.createElement("a");
    link.href = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
    link.download = "reece-will-demo-engagements.csv";
    link.click();
    URL.revokeObjectURL(link.href);
    setToast("Synthetic engagement report downloaded.");
  }

  function openUpdateFor(matter: Matter) {
    setUpdateMatterId(matter.id);
    setSelectedMatterId(null);
    setShowUpdate(true);
  }

  function resetDemo() {
    if (!window.confirm("Reset this browser's demo data to the original synthetic sample?")) return;
    setMatters(initialMatters);
    setSelectedClient(initialMatters[0].client);
    setSelectedMatterId(null);
    setToast("Demo data reset.");
  }

  const pageTitle = isClientView ? "Your services" : section;
  const pageSubtitle = isClientView
    ? "A clear view of your services and updates from your accounting team."
    : section === "Overview"
      ? "Client services, upcoming work and updates in one place."
      : section === "Engagements"
        ? "Every active client engagement, its owner and next milestone."
        : section === "Tasks"
          ? "A practical queue of work across client engagements."
          : section === "Client updates"
            ? "Only updates intentionally shared with clients appear here."
            : "A simple operational snapshot of this accounting workspace demo.";

  return (
    <div className={`app-shell ${isClientView ? "client-mode" : ""}`}>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <aside className={`sidebar ${mobileNavOpen ? "sidebar-open" : ""}`}>
        <div className="brand-lockup">
          <div className="brand-mark" aria-hidden="true">
            <span>R</span><span>W</span>
          </div>
          <div className="brand-copy">
            <strong>Reece Will</strong>
            <span>ASSOCIATES</span>
          </div>
          <button
            className="icon-button mobile-close"
            type="button"
            aria-label="Close navigation"
            onClick={() => setMobileNavOpen(false)}
          >
            <X size={18} />
          </button>
        </div>

        {isClientView ? (
          <div className="portal-banner">
            <span className="live-dot" />
            CLIENT PREVIEW · DEMO ONLY
          </div>
        ) : (
          <>
            <div className="workspace-label">WORKSPACE</div>
            <nav className="primary-nav" aria-label="Main navigation">
              {navigation.map(({ name, icon: Icon }) => (
                <button
                  type="button"
                  className={`nav-item ${section === name ? "nav-item-active" : ""}`}
                  key={name}
                  onClick={() => {
                    setSection(name);
                    setMobileNavOpen(false);
                  }}
                  aria-current={section === name ? "page" : undefined}
                >
                  <Icon size={18} strokeWidth={1.8} />
                  <span>{name}</span>
                  {name === "Tasks" && openTasks.length > 0 && (
                    <span className="nav-count">{openTasks.length}</span>
                  )}
                  {name === "Client updates" && (
                    <span className="nav-count nav-count-muted">{clientUpdateCount}</span>
                  )}
                </button>
              ))}
            </nav>
          </>
        )}

        <div className="sidebar-bottom">
          {isClientView ? (
            <div className="client-support">
              <CircleHelp size={17} />
              <span>Need help?<br /><strong>Contact your accounting team</strong></span>
            </div>
          ) : (
            <div className="team-card">
              <div className="team-heading">
                <UsersRound size={15} />
                <span>YOUR TEAM</span>
                <button type="button" className="subtle-icon" aria-label="Team settings"><Settings2 size={15} /></button>
              </div>
              <div className="team-person">
                <span className="avatar avatar-lime">TM</span>
                <span><strong>Thandi Mokoena</strong><small>Accounting adviser</small></span>
                <span className="presence-dot" title="Available" />
              </div>
              <div className="team-person">
                <span className="avatar avatar-blue">AP</span>
                <span><strong>Arjun Patel</strong><small>Tax adviser</small></span>
                <span className="presence-dot" title="Available" />
              </div>
            </div>
          )}
          <div className="sidebar-footer">
            <ShieldCheck size={14} />
            <span>{isClientView ? "Sample client view" : "Staff workspace"}</span>
            <span className="footer-separator">·</span>
            <span>Demo only</span>
          </div>
        </div>
      </aside>

      <div className="workspace">
        <header className="topbar">
          <button
            type="button"
            className="icon-button mobile-menu"
            aria-label="Open navigation"
            onClick={() => setMobileNavOpen(true)}
          >
            <Menu size={20} />
          </button>
          <div className="breadcrumb">
            <span>Workspace</span><span className="crumb-slash">/</span>
            <strong>{isClientView ? "Client preview" : section}</strong>
          </div>
          <div className="topbar-actions">
            <label className="search-field">
              <Search size={16} aria-hidden="true" />
              <span className="sr-only">Search engagements and clients</span>
              <input
                type="search"
                placeholder="Search engagements..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
              <kbd>/</kbd>
            </label>
            {!isClientView && (
              <div className="notification-wrap">
                <button
                  type="button"
                  className={`icon-button notification-button ${showNotifications ? "is-selected" : ""}`}
                  aria-label={`Notifications, ${dueSoon.length} items need attention`}
                  aria-expanded={showNotifications}
                  onClick={() => setShowNotifications((show) => !show)}
                >
                  <Bell size={18} />
                  {dueSoon.length > 0 && <span className="notification-dot" />}
                </button>
                {showNotifications && (
                  <div className="notification-popover">
                    <div className="popover-head">
                      <strong>Needs attention</strong>
                      <span>{dueSoon.length} open</span>
                    </div>
                    {dueSoon.slice(0, 4).map((item) => (
                      <button
                        type="button"
                        className="notification-row"
                        key={item.id}
                        onClick={() => {
                          setSelectedMatterId(item.matter.id);
                          setShowNotifications(false);
                        }}
                      >
                        <span className="notification-mark"><Clock3 size={14} /></span>
                        <span><strong>{item.title}</strong><small>{item.matter.client} · {relativeDue(item.dueAt)}</small></span>
                      </button>
                    ))}
                    {dueSoon.length === 0 && <p className="empty-note">No deadlines in the next few days.</p>}
                  </div>
                )}
              </div>
            )}
            <span className="topbar-divider" />
            <button
              type="button"
              className={`view-switch ${isClientView ? "view-switch-client" : ""}`}
              onClick={() => {
                setIsClientView((current) => !current);
                setSelectedMatterId(null);
                setSearch("");
                setSection("Overview");
                setMobileNavOpen(false);
              }}
              aria-label={isClientView ? "Switch to staff view" : "Switch to client portal preview"}
            >
              <span className={`avatar ${isClientView ? "avatar-client" : "avatar-lime"}`}>
                {isClientView ? initials(selectedClient || "NF") : "TM"}
              </span>
              <span className="view-identity">
                <strong>{isClientView ? selectedClient : "Thandi Mokoena"}</strong>
                <small>{isClientView ? "Client preview" : "Staff view"}</small>
              </span>
              <ChevronDown size={15} />
            </button>
          </div>
        </header>

        <main id="main-content" className="main-content">
          <div className="page-heading">
            <div>
              <div className="date-line">
                <span className="date-mark" />
                {new Intl.DateTimeFormat("en", { weekday: "long", month: "long", day: "numeric" }).format(new Date())}
                <span className="date-separator">·</span>
                <span>{isClientView ? "Preview access" : "Firm operations"}</span>
              </div>
              <h1>{isClientView ? `Welcome, ${selectedClient.split(" ")[0]}` : section === "Overview" ? "Good morning, Thandi" : pageTitle}</h1>
              <p>{pageSubtitle}</p>
            </div>
            <div className="heading-actions">
              {isClientView ? (
                <label className="client-select">
                  <span className="sr-only">Preview client account</span>
                  <select value={selectedClient} onChange={(event) => setSelectedClient(event.target.value)}>
                    {clientNames.map((name) => <option key={name}>{name}</option>)}
                  </select>
                  <ChevronDown size={14} />
                </label>
              ) : (
                <>
                  <button type="button" className="button-secondary" onClick={exportReport}>
                    <ArrowDownRight size={16} /> Export
                  </button>
                  <button type="button" className="button-primary" onClick={() => setShowNewMatter(true)}>
                    <Plus size={17} /> New engagement
                  </button>
                </>
              )}
            </div>
          </div>

          {isClientView && (
            <div className="storage-warning" role="note">
              <CircleHelp size={16} />
              Demo only: this public preview has no sign-in or access controls. All records are fictional; do not enter real information.
            </div>
          )}

          {storageWarning && (
            <div className="storage-warning" role="status">
              <CircleHelp size={16} /> {storageWarning}
            </div>
          )}

          {isClientView ? (
            <ClientPortal
              matters={clientMatters}
              onSelectMatter={setSelectedMatterId}
            />
          ) : (
            <>
              {section === "Overview" && (
                <Overview
                  matters={matters}
                  dueSoon={dueSoon}
                  openTasksCount={openTasks.length}
                  onSelectMatter={setSelectedMatterId}
                  onSectionChange={setSection}
                />
              )}
              {section === "Engagements" && (
                <MatterRegister
                  matters={filteredMatters}
                  statusFilter={statusFilter}
                  onStatusFilter={setStatusFilter}
                  onSelectMatter={setSelectedMatterId}
                />
              )}
              {section === "Tasks" && (
                <TaskList
                  tasks={allTasks}
                  onToggle={toggleTask}
                  onSelectMatter={setSelectedMatterId}
                />
              )}
              {section === "Client updates" && (
                <UpdatesList
                  matters={matters}
                  onSelectMatter={setSelectedMatterId}
                  onPublish={openUpdateFor}
                />
              )}
              {section === "Reports" && (
                <Reports
                  matters={matters}
                  tasks={allTasks}
                  onExport={exportReport}
                />
              )}
            </>
          )}

          <footer className="page-footer workspace-footer">
            <span>
              <LockKeyhole size={13} />
              {isClientView ? "Fictional client preview · no authentication" : "Demonstration workspace · sample data only"}
            </span>
            <nav aria-label="Footer links">
              <a href="#/">Firm website</a>
              <a href="#/workspace">Employee workspace</a>
              <a href="#/client-login">Client login demo</a>
            </nav>
            <span className="beyyond-credit">
              Copyright © {new Date().getFullYear()}{" "}
              <a href="https://beyyondtech.co.za/" target="_blank" rel="noreferrer">Beyyond Tech</a>. All rights reserved.
            </span>
            {!isClientView && <button type="button" onClick={resetDemo}><LogOut size={13} /> Reset demo data</button>}
          </footer>
        </main>
      </div>

      {selectedMatter && (
        <MatterDetail
          matter={selectedMatter}
          clientMode={isClientView}
          onClose={() => setSelectedMatterId(null)}
          onStatusChange={(status) => updateMatter(selectedMatter.id, (matter) => ({ ...matter, status, lastTouched: new Date().toISOString() }))}
          onToggleTask={toggleTask}
          onPublishUpdate={() => openUpdateFor(selectedMatter)}
        />
      )}

      {showNewMatter && <NewMatterDialog onClose={() => setShowNewMatter(false)} onSubmit={createMatter} />}

      {showUpdate && (
        <UpdateDialog
          matter={matters.find((matter) => matter.id === updateMatterId) ?? null}
          text={updateText}
          onTextChange={setUpdateText}
          onClose={() => setShowUpdate(false)}
          onSubmit={publishUpdate}
        />
      )}

      {toast && <div className="toast-message" role="status"><CheckCircle2 size={17} />{toast}</div>}
    </div>
  );
}

function Overview({
  matters,
  dueSoon,
  openTasksCount,
  onSelectMatter,
  onSectionChange,
}: {
  matters: Matter[];
  dueSoon: (MatterTask & { matter: Matter; adviser: string })[];
  openTasksCount: number;
  onSelectMatter: (id: string) => void;
  onSectionChange: (section: AppSection) => void;
}) {
  const stageCounts = stages.map((stage) => ({
    stage,
    count: matters.filter((matter) => matter.stage === stage).length,
  }));
  const recentMatters = [...matters]
    .sort((a, b) => b.lastTouched.localeCompare(a.lastTouched))
    .slice(0, 4);

  return (
    <div className="overview-content">
      <div className="overview-top">
        <section className="attention-section" aria-labelledby="attention-title">
          <div className="section-title-row">
            <div>
              <h2 id="attention-title">On your desk</h2>
              <p>Work that needs a decision or a next step.</p>
            </div>
            <button type="button" className="text-link" onClick={() => onSectionChange("Tasks")}>
              All tasks <ArrowRight size={14} />
            </button>
          </div>
          {dueSoon.length ? (
            <div className="attention-list">
              {dueSoon.slice(0, 4).map((item) => (
                <button
                  type="button"
                  className="attention-row"
                  key={item.id}
                  onClick={() => onSelectMatter(item.matter.id)}
                >
                  <span className={`attention-indicator ${new Date(item.dueAt).getTime() < Date.now() ? "indicator-late" : ""}`} />
                  <span className="attention-main">
                    <strong>{item.title}</strong>
                    <small>{item.matter.client} <span>·</span> {item.matter.reference}</small>
                  </span>
                  <span className={`due-label ${new Date(item.dueAt).getTime() < Date.now() ? "due-overdue" : ""}`}>{relativeDue(item.dueAt)}</span>
                  <ArrowRight size={15} className="row-arrow" />
                </button>
              ))}
            </div>
          ) : (
            <div className="empty-inline"><CheckCircle2 size={18} /> Your near-term task list is clear.</div>
          )}
          <div className="attention-footer">
            <span><ClipboardList size={14} /> {openTasksCount} open tasks across the firm</span>
            <span className="attention-footer-dot" />
            <span>{matters.filter((matter) => matter.status === "Awaiting records").length} awaiting records</span>
          </div>
        </section>

        <section className="journey-section" aria-labelledby="journey-title">
          <div className="section-title-row">
            <div>
              <h2 id="journey-title">Service workflow</h2>
              <p>Each engagement's current point in its service workflow.</p>
            </div>
            <span className="journey-total">{matters.length} engagements</span>
          </div>
          <div className="stage-route">
            {stageCounts.map(({ stage, count }, index) => (
              <div className={`stage-node ${count > 0 ? "stage-node-has-cases" : ""}`} key={stage}>
                <div className="stage-point-wrap">
                  <span className="stage-point">{count > 0 && <span />}</span>
                  {index < stageCounts.length - 1 && <span className={`stage-line ${count > 0 ? "stage-line-active" : ""}`} />}
                </div>
                <strong>{count}</strong>
                <span>{stage}</span>
              </div>
            ))}
          </div>
          <div className="journey-note">
            <span className="journey-note-mark"><Sparkles size={14} /></span>
            <span><strong>Progress, not paperwork.</strong> Each engagement has an owner, next step and clear client updates.</span>
          </div>
        </section>
      </div>

      <section className="register-section">
        <div className="section-title-row register-heading">
          <div>
            <h2>Recent engagements</h2>
            <p>Latest activity across your client services.</p>
          </div>
          <button type="button" className="text-link" onClick={() => onSectionChange("Engagements")}>
            View engagement register <ArrowRight size={14} />
          </button>
        </div>
        <MatterTable matters={recentMatters} onSelectMatter={onSelectMatter} compact />
      </section>
    </div>
  );
}

function MatterRegister({
  matters,
  statusFilter,
  onStatusFilter,
  onSelectMatter,
}: {
  matters: Matter[];
  statusFilter: string;
  onStatusFilter: (status: string) => void;
  onSelectMatter: (id: string) => void;
}) {
  return (
    <section className="content-section">
      <div className="table-controls">
        <div className="record-count">{matters.length} <span>engagements</span></div>
        <label className="filter-select">
          <Filter size={15} />
          <span className="sr-only">Filter by status</span>
          <select value={statusFilter} onChange={(event) => onStatusFilter(event.target.value)}>
            <option>All statuses</option>
            {statuses.map((status) => <option key={status}>{status}</option>)}
          </select>
          <ChevronDown size={14} />
        </label>
      </div>
      <MatterTable matters={matters} onSelectMatter={onSelectMatter} />
      {matters.length === 0 && <div className="empty-state"><Search size={22} /><strong>No matching engagements</strong><span>Try another search or status filter.</span></div>}
    </section>
  );
}

function MatterTable({
  matters,
  onSelectMatter,
  compact = false,
}: {
  matters: Matter[];
  onSelectMatter: (id: string) => void;
  compact?: boolean;
}) {
  return (
    <div className="matter-table-wrap">
      <table className={`matter-table ${compact ? "matter-table-compact" : ""}`}>
        <thead>
          <tr>
            <th scope="col">Engagement</th>
            <th scope="col">Client</th>
            <th scope="col">Adviser</th>
            <th scope="col">Next milestone</th>
            <th scope="col">Status</th>
            <th scope="col"><span className="sr-only">Open engagement</span></th>
          </tr>
        </thead>
        <tbody>
          {matters.map((matter) => (
            <tr key={matter.id} onClick={() => onSelectMatter(matter.id)} tabIndex={0} onKeyDown={(event) => event.key === "Enter" && onSelectMatter(matter.id)}>
              <td data-label="Engagement">
                <span className="matter-name">{matter.title}</span>
                <span className="matter-ref">{matter.reference} <span>·</span> {matter.service}</span>
              </td>
              <td data-label="Client"><span className="client-cell"><span className={`avatar avatar-${matter.clientInitials.charCodeAt(0) % 4}`}>{matter.clientInitials}</span>{matter.client}</span></td>
              <td data-label="Adviser"><span className="adviser-cell"><span className="avatar avatar-small avatar-staff">{matter.adviserInitials}</span>{matter.adviser}</span></td>
              <td data-label="Next milestone">
                <span className="milestone-name">{matter.nextMilestone}</span>
                <span className="milestone-date">{formatDate(matter.milestoneAt)}</span>
              </td>
              <td data-label="Status"><StatusPill status={matter.status} /></td>
              <td className="table-action"><button type="button" className="row-open" aria-label={`Open ${matter.title}`} onClick={(event) => { event.stopPropagation(); onSelectMatter(matter.id); }}><ArrowRight size={16} /></button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function TaskList({
  tasks,
  onToggle,
  onSelectMatter,
}: {
  tasks: (MatterTask & { matter: Matter; adviser: string })[];
  onToggle: (matterId: string, taskId: string) => void;
  onSelectMatter: (id: string) => void;
}) {
  const open = tasks.filter((task) => !task.done).sort((a, b) => a.dueAt.localeCompare(b.dueAt));
  const completed = tasks.filter((task) => task.done);
  return (
    <div className="task-page content-section">
      <div className="task-summary">
        <div><span className="summary-number">{open.length}</span><span>open tasks</span></div>
        <div><span className="summary-number summary-number-late">{open.filter((task) => new Date(task.dueAt) < new Date()).length}</span><span>past due</span></div>
        <div><span className="summary-number">{completed.length}</span><span>completed</span></div>
      </div>
      <section className="task-group">
        <div className="section-title-row"><div><h2>Open work</h2><p>Sorted by due date.</p></div></div>
        {open.length ? open.map((task) => (
          <TaskRow key={task.id} task={task} onToggle={() => onToggle(task.matter.id, task.id)} onOpenMatter={() => onSelectMatter(task.matter.id)} />
        )) : <div className="empty-inline"><CheckCircle2 size={18} /> Nothing left to do.</div>}
      </section>
      <section className="task-group completed-group">
        <div className="section-title-row"><div><h2>Completed</h2><p>Recently checked off.</p></div></div>
        {completed.slice(0, 5).map((task) => (
          <TaskRow key={task.id} task={task} onToggle={() => onToggle(task.matter.id, task.id)} onOpenMatter={() => onSelectMatter(task.matter.id)} />
        ))}
      </section>
    </div>
  );
}

function TaskRow({
  task,
  onToggle,
  onOpenMatter,
}: {
  task: MatterTask & { matter: Matter; adviser: string };
  onToggle: () => void;
  onOpenMatter: () => void;
}) {
  return (
    <div className={`task-row ${task.done ? "task-row-done" : ""}`}>
      <button type="button" className={`task-check ${task.done ? "task-check-done" : ""}`} aria-label={`${task.done ? "Reopen" : "Complete"} ${task.title}`} onClick={onToggle}>
        {task.done && <Check size={13} />}
      </button>
      <button type="button" className="task-content" onClick={onOpenMatter}>
        <strong>{task.title}</strong>
        <span>{task.matter.reference} <span>·</span> {task.matter.client}</span>
      </button>
      <span className={`task-due ${!task.done && new Date(task.dueAt) < new Date() ? "task-due-late" : ""}`}>
        <CalendarDays size={14} /> {task.done ? "Complete" : relativeDue(task.dueAt)}
      </span>
      <span className="task-owner"><span className="avatar avatar-small avatar-staff">{task.matter.adviserInitials}</span>{task.adviser}</span>
    </div>
  );
}

function UpdatesList({
  matters,
  onSelectMatter,
  onPublish,
}: {
  matters: Matter[];
  onSelectMatter: (id: string) => void;
  onPublish: (matter: Matter) => void;
}) {
  const updates = matters
    .flatMap((matter) => matter.updates.map((update) => ({ ...update, matter })))
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
  return (
    <div className="updates-page content-section">
      <div className="updates-intro">
        <span className="approval-seal"><ShieldCheck size={19} /></span>
        <span><strong>Client-visible by design</strong><small>Only published updates appear in a client's view. Internal notes and tasks stay with the team.</small></span>
      </div>
      <div className="update-feed">
        {updates.map((update) => (
          <article className="update-entry" key={update.id}>
            <div className="update-date"><strong>{formatDate(update.publishedAt, { day: "2-digit" })}</strong><span>{formatDate(update.publishedAt, { month: "short" })}</span></div>
            <div className="update-rail"><span /></div>
            <div className="update-card">
              <div className="update-card-top">
                <span className="update-client"><span className="avatar avatar-small avatar-staff">{update.matter.clientInitials}</span>{update.matter.client}</span>
                <span className="published-label"><CheckCircle2 size={13} /> Published</span>
              </div>
              <p>{update.message}</p>
              <div className="update-card-bottom">
                <span>{update.matter.reference} <span>·</span> {update.matter.title}</span>
                <div className="update-actions">
                  <button type="button" onClick={() => onPublish(update.matter)}><Plus size={13} /> Add update</button>
                  <button type="button" aria-label={`Open ${update.matter.title}`} onClick={() => onSelectMatter(update.matter.id)}><ArrowRight size={15} /></button>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

function Reports({
  matters,
  tasks,
  onExport,
}: {
  matters: Matter[];
  tasks: (MatterTask & { matter: Matter; adviser: string })[];
  onExport: () => void;
}) {
  const openMatters = matters.filter((matter) => matter.status !== "Completed");
  const awaiting = matters.filter((matter) => matter.status === "Awaiting records").length;
  const completed = matters.filter((matter) => matter.status === "Completed").length;
  const overdue = tasks.filter((task) => !task.done && new Date(task.dueAt) < new Date()).length;
  const byAdviser = Array.from(new Set(matters.map((matter) => matter.adviser))).map((adviser) => ({
    adviser,
    engagements: matters.filter((matter) => matter.adviser === adviser).length,
    tasks: tasks.filter((task) => task.adviser === adviser && !task.done).length,
  }));
  return (
    <div className="reports-page content-section">
      <div className="report-summary">
        <div><span>Open engagements</span><strong>{openMatters.length}</strong><small>Across {new Set(openMatters.map((matter) => matter.service)).size} service lines</small></div>
        <div><span>Open tasks</span><strong>{tasks.filter((task) => !task.done).length}</strong><small>{overdue} past due</small></div>
        <div><span>Awaiting records</span><strong>{awaiting}</strong><small>Information or documents needed</small></div>
        <div><span>Completed</span><strong>{completed}</strong><small>In this synthetic sample</small></div>
      </div>
      <section className="report-table-section">
        <div className="section-title-row"><div><h2>Workload by adviser</h2><p>Current sample assignment counts.</p></div><button type="button" className="button-secondary" onClick={onExport}><ArrowDownRight size={15} /> Export CSV</button></div>
        <div className="workload-table">
          {byAdviser.map((row) => (
            <div className="workload-row" key={row.adviser}>
              <span className="adviser-cell"><span className="avatar avatar-small avatar-staff">{initials(row.adviser)}</span>{row.adviser}</span>
              <span>{row.engagements} engagements</span>
              <span>{row.tasks} open tasks</span>
              <span className="workload-bar"><i style={{ width: `${Math.min(100, row.engagements / Math.max(1, matters.length) * 100)}%` }} /></span>
            </div>
          ))}
        </div>
      </section>
      <p className="report-disclaimer"><CircleHelp size={14} /> This is a lightweight operational summary, not a financial statement or tax report.</p>
    </div>
  );
}

function ClientPortal({
  matters,
  onSelectMatter,
}: {
  matters: Matter[];
  onSelectMatter: (id: string) => void;
}) {
  const [activeMatterId, setActiveMatterId] = useState("");
  if (!matters.length) {
    return <div className="empty-state portal-empty"><BriefcaseBusiness size={24} /><strong>No engagements in this preview</strong><span>Contact the firm if you expected to see a service here.</span></div>;
  }
  const matter = matters.find((item) => item.id === activeMatterId) ?? matters[0];
  const updates = matter.updates;
  return (
    <div className="portal-layout">
      <section className="portal-case">
        {matters.length > 1 && (
          <div className="portal-matter-switcher" role="group" aria-label="Choose a service">
            {matters.map((item) => (
              <button
                type="button"
                key={item.id}
                className={matter.id === item.id ? "portal-matter-selected" : ""}
                aria-pressed={matter.id === item.id}
                onClick={() => setActiveMatterId(item.id)}
              >
                <strong>{item.reference}</strong><span>{item.title}</span>
              </button>
            ))}
          </div>
        )}
        <div className="portal-case-heading">
          <div>
            <span className="portal-reference">{matter.reference} <span>·</span> {matter.service}</span>
            <h2>{matter.title}</h2>
            <p>Your service is being coordinated by {matter.adviser}.</p>
          </div>
          <StatusPill status={matter.status} />
        </div>
        <div className="portal-progress">
          <div className="portal-progress-label"><span>Service progress</span><strong>{matter.progress}%</strong></div>
          <div className="progress-track"><span style={{ width: `${matter.progress}%` }} /></div>
          <div className="portal-milestone"><span>Next milestone</span><strong>{matter.nextMilestone}</strong><small>Expected {formatDate(matter.milestoneAt, { weekday: "short", month: "short", day: "numeric" })}</small></div>
        </div>
        <div className="portal-journey">
          {stages.map((stage, index) => {
            const currentIndex = stages.indexOf(matter.stage);
            return (
              <div className={`portal-stage ${index < currentIndex ? "portal-stage-done" : ""} ${index === currentIndex ? "portal-stage-current" : ""}`} key={stage}>
                <span>{index < currentIndex ? <Check size={12} /> : index + 1}</span><small>{stage}</small>
              </div>
            );
          })}
        </div>
        <div className="portal-safe-note"><LockKeyhole size={15} /> Sample updates shown for demonstration only.</div>
        <button type="button" className="portal-detail-link" onClick={() => onSelectMatter(matter.id)}>View service details <ArrowRight size={15} /></button>
      </section>
      <section className="portal-updates">
        <div className="section-title-row"><div><h2>Updates from your team</h2><p>Latest information about your services.</p></div><span className="updates-count">{updates.length}</span></div>
        {updates.length ? (
          <div className="portal-update-list">
            {updates.map((update) => (
              <article className="portal-update" key={update.id}>
                <div className="portal-update-marker"><span /></div>
                <div><span className="portal-update-date">{formatDate(update.publishedAt, { weekday: "short", month: "long", day: "numeric" })}</span><p>{update.message}</p><small>{update.author} · Reece Will Associates</small></div>
              </article>
            ))}
          </div>
        ) : (
          <div className="empty-inline"><MessageSquareText size={17} /> Your team has not posted an update yet.</div>
        )}
        <div className="portal-contact"><span className="avatar avatar-lime">{matter.adviserInitials}</span><span><strong>{matter.adviser}</strong><small>Your accounting team</small></span><button type="button" onClick={() => setSupportToast()}>Contact team</button></div>
      </section>
    </div>
  );
}

function setSupportToast() {
  window.dispatchEvent(new CustomEvent("demo-toast", { detail: "Contact details are not connected in this demo." }));
}

function MatterDetail({
  matter,
  clientMode,
  onClose,
  onStatusChange,
  onToggleTask,
  onPublishUpdate,
}: {
  matter: Matter;
  clientMode: boolean;
  onClose: () => void;
  onStatusChange: (status: MatterStatus) => void;
  onToggleTask: (matterId: string, taskId: string) => void;
  onPublishUpdate: () => void;
}) {
  const dialogRef = useDialogFocus<HTMLElement>();
  return (
    <div className="overlay" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <aside ref={dialogRef} className="detail-panel" role="dialog" aria-modal="true" aria-labelledby="detail-title" tabIndex={-1}>
        <div className="detail-topbar">
          <span className="detail-ref">{matter.reference}</span>
          <button type="button" className="icon-button" aria-label="Close engagement details" onClick={onClose}><X size={18} /></button>
        </div>
        <div className="detail-heading">
          <div className="detail-title-row"><StatusPill status={matter.status} /> <span>{matter.service}</span></div>
          <h2 id="detail-title">{matter.title}</h2>
          <p>Client: <strong>{matter.client}</strong></p>
        </div>
        <div className="detail-scroll">
          <div className="detail-facts">
            <div><span>Adviser</span><strong><span className="avatar avatar-small avatar-staff">{matter.adviserInitials}</span>{matter.adviser}</strong></div>
            <div><span>Next milestone</span><strong>{matter.nextMilestone}</strong><small>{formatDate(matter.milestoneAt, { weekday: "short", month: "short", day: "numeric" })}</small></div>
            {!clientMode && (
              <label className="status-control"><span>Engagement status</span><span className="status-select"><select value={matter.status} onChange={(event) => onStatusChange(event.target.value as MatterStatus)}>{statuses.map((status) => <option key={status}>{status}</option>)}</select><ChevronDown size={14} /></span></label>
            )}
          </div>
          <section className="detail-section">
            <div className="detail-section-heading"><h3>Service progress</h3><span>{matter.progress}%</span></div>
            <div className="detail-progress"><span style={{ width: `${matter.progress}%` }} /></div>
            <div className="detail-stages">{stages.map((stage, index) => <span className={index <= stages.indexOf(matter.stage) ? "detail-stage-active" : ""} key={stage}>{stage}</span>)}</div>
          </section>
          {!clientMode && (
            <>
              <section className="detail-section">
                <div className="detail-section-heading"><h3>Next actions</h3><span>{matter.tasks.filter((task) => !task.done).length} open</span></div>
                <div className="detail-tasks">
                  {matter.tasks.map((task) => (
                    <div className={`detail-task ${task.done ? "detail-task-done" : ""}`} key={task.id}>
                      <button type="button" className={`task-check ${task.done ? "task-check-done" : ""}`} aria-label={`${task.done ? "Reopen" : "Complete"} ${task.title}`} onClick={() => onToggleTask(matter.id, task.id)}>{task.done && <Check size={13} />}</button>
                      <span><strong>{task.title}</strong><small>{task.done ? "Complete" : relativeDue(task.dueAt)}</small></span>
                    </div>
                  ))}
                </div>
              </section>
              <section className="internal-note">
                <div><LockKeyhole size={14} /><strong>Staff note</strong><span>Not shared with client</span></div>
                <p>{matter.internalNote}</p>
              </section>
            </>
          )}
          <section className="detail-section detail-updates">
            <div className="detail-section-heading"><h3>{clientMode ? "Updates from your team" : "Client updates"}</h3>{!clientMode && <span>{matter.updates.length} published</span>}</div>
            {matter.updates.length ? matter.updates.map((update) => (
              <article className="detail-update" key={update.id}>
                <span className="detail-update-dot" />
                <div><small>{formatDate(update.publishedAt)} · {update.author}</small><p>{update.message}</p><span className="published-label"><CheckCircle2 size={12} /> Client-visible</span></div>
              </article>
            )) : <div className="empty-inline detail-empty"><MessageSquareText size={15} /> No client updates have been published.</div>}
            {!clientMode && <button type="button" className="button-secondary detail-publish" onClick={onPublishUpdate}><Plus size={15} /> Publish client update</button>}
          </section>
        </div>
        <div className="detail-footer">
          <span><Clock3 size={13} /> Last updated {formatDate(matter.lastTouched)}</span>
          {clientMode && <span><LockKeyhole size={13} /> Demo preview</span>}
        </div>
      </aside>
    </div>
  );
}

function NewMatterDialog({
  onClose,
  onSubmit,
}: {
  onClose: () => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
}) {
  const dialogRef = useDialogFocus<HTMLElement>();
  const minDate = new Date().toISOString().slice(0, 10);
  return (
    <div className="overlay overlay-center" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <section ref={dialogRef} className="form-dialog" role="dialog" aria-modal="true" aria-labelledby="new-engagement-title" tabIndex={-1}>
        <div className="dialog-heading">
          <div><span className="dialog-icon"><BriefcaseBusiness size={18} /></span><span><h2 id="new-engagement-title">Create an engagement</h2><small>Demo data only · saved in this browser</small></span></div>
          <button type="button" className="icon-button" aria-label="Close" onClick={onClose}><X size={18} /></button>
        </div>
        <form onSubmit={onSubmit}>
          <label className="form-field"><span>Service</span><input name="title" placeholder="e.g. Monthly bookkeeping" required autoFocus data-autofocus /></label>
          <label className="form-field"><span>Client or organization</span><input name="client" placeholder="Enter a demo client name" required /></label>
          <div className="form-row">
            <label className="form-field"><span>Service line</span><select name="service"><option>Accounting</option><option>Bookkeeping</option><option>Tax</option><option>Payroll</option><option>Financial reporting</option><option>Business advisory</option></select></label>
            <label className="form-field"><span>Adviser</span><select name="adviser">{advisers.map((adviser) => <option key={adviser}>{adviser}</option>)}</select></label>
          </div>
          <label className="form-field"><span>Next due date</span><input type="date" name="due" min={minDate} required /></label>
          <div className="dialog-warning"><ShieldCheck size={15} /> Do not enter real client, financial, or confidential information.</div>
          <div className="dialog-actions"><button type="button" className="button-secondary" onClick={onClose}>Cancel</button><button type="submit" className="button-primary"><Plus size={16} /> Create engagement</button></div>
        </form>
      </section>
    </div>
  );
}

function UpdateDialog({
  matter,
  text,
  onTextChange,
  onClose,
  onSubmit,
}: {
  matter: Matter | null;
  text: string;
  onTextChange: (value: string) => void;
  onClose: () => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
}) {
  const dialogRef = useDialogFocus<HTMLElement>();
  if (!matter) return null;
  return (
    <div className="overlay overlay-center" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <section ref={dialogRef} className="form-dialog update-dialog" role="dialog" aria-modal="true" aria-labelledby="publish-title" tabIndex={-1}>
        <div className="dialog-heading">
          <div><span className="dialog-icon dialog-icon-green"><Send size={17} /></span><span><h2 id="publish-title">Publish a client update</h2><small>For {matter.client} · {matter.reference}</small></span></div>
          <button type="button" className="icon-button" aria-label="Close" onClick={onClose}><X size={18} /></button>
        </div>
        <form onSubmit={onSubmit}>
          <div className="client-visible-callout"><LockKeyhole size={15} /><span><strong>This message will be visible to the client.</strong><small>Do not include internal analysis, privileged advice, or confidential notes.</small></span></div>
          <label className="form-field"><span>Update message</span><textarea value={text} onChange={(event) => onTextChange(event.target.value)} placeholder="Share a clear, factual progress update..." required minLength={8} maxLength={800} rows={5} autoFocus data-autofocus /></label>
          <div className="character-count">{text.length}/800</div>
          <div className="dialog-actions"><button type="button" className="button-secondary" onClick={onClose}>Cancel</button><button type="submit" className="button-primary"><Send size={15} /> Publish update</button></div>
        </form>
      </section>
    </div>
  );
}

function StatusPill({ status }: { status: MatterStatus }) {
  const className = status.toLowerCase().replaceAll(" ", "-");
  return <span className={`status-pill status-${className}`}><span />{status}</span>;
}

function App() {
  const [route, setRoute] = useState(() => window.location.hash);

  useEffect(() => {
    const updateRoute = () => setRoute(window.location.hash);
    window.addEventListener("hashchange", updateRoute);
    return () => window.removeEventListener("hashchange", updateRoute);
  }, []);

  if (route === "#/workspace" || route === "#/client-login") {
    return <WorkspaceApp key={route} initialClientView={route === "#/client-login"} />;
  }

  return <LandingPage />;
}

export default App;
