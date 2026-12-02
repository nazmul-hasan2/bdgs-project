import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  clearSitePatch,
  readSitePatch,
  saveSitePatch,
  type SitePatch,
} from "../data/content";

/* ------------------------------------------------------------------ */
/* auth                                                               */
/* ------------------------------------------------------------------ */
const AUTH_KEY = "bdgs-admin-auth";
const ADMIN_USER = "admin@bdgs.com";
const ADMIN_PASS = "bdgs@2024";

function isLoggedIn() {
  try {
    return sessionStorage.getItem(AUTH_KEY) === "1";
  } catch {
    return false;
  }
}

/* ------------------------------------------------------------------ */
/* path helpers                                                       */
/* ------------------------------------------------------------------ */
function getAt(obj: any, path: string): any {
  return path.split(".").reduce((a, k) => (a == null ? a : a[k]), obj);
}

function setAt(obj: any, path: string, value: any) {
  const keys = path.split(".");
  let cur = obj;
  for (let i = 0; i < keys.length - 1; i++) cur = cur[keys[i]];
  cur[keys[keys.length - 1]] = value;
}

/* ------------------------------------------------------------------ */
/* section definitions                                                */
/* ------------------------------------------------------------------ */
type FieldDef = {
  key: string;
  label: string;
  type?: "text" | "textarea" | "number" | "image";
};

type SectionDef = {
  id: string;
  label: string;
  group: string;
  kind: "object" | "list" | "strings" | "settings";
  path?: string;
  fields?: FieldDef[];
  emptyItem?: Record<string, any>;
  note?: string;
};

const SECTIONS: SectionDef[] = [
  {
    id: "settings",
    label: "Site Settings",
    group: "General",
    kind: "settings",
    fields: [
      { key: "PHONE", label: "Phone Number" },
      { key: "EMAIL", label: "Email" },
      { key: "ADDRESS", label: "Address", type: "textarea" },
      { key: "WHATSAPP_URL", label: "WhatsApp link" },
      { key: "LINKEDIN_URL", label: "LinkedIn link" },
      { key: "VIDEO_URL", label: "Hero video URL" },
    ],
    note: "Contact details used across the whole website.",
  },
  {
    id: "hero",
    label: "Hero / Home",
    group: "General",
    kind: "object",
    path: "HERO",
    fields: [
      { key: "tagline", label: "Badge tagline" },
      { key: "company", label: "Company name" },
      { key: "sectionLabel", label: "Section label" },
      { key: "body", label: "Intro paragraph", type: "textarea" },
    ],
    note: "Top banner content on the home page.",
  },
  {
    id: "services",
    label: "Services",
    group: "Content",
    kind: "list",
    path: "SERVICES",
    fields: [
      { key: "icon", label: "Icon (emoji)" },
      { key: "title", label: "Title" },
      { key: "desc", label: "Description (BN)" },
      { key: "en", label: "Description (EN)" },
    ],
    emptyItem: { icon: "✨", title: "New Service", desc: "", en: "" },
    note: "Add, edit or remove services shown on the home page.",
  },
  {
    id: "premium",
    label: "Premium Services",
    group: "Content",
    kind: "list",
    path: "PREMIUM_SERVICES",
    fields: [
      { key: "icon", label: "Icon (emoji)" },
      { key: "title", label: "Title" },
      { key: "desc", label: "Description" },
    ],
    emptyItem: { icon: "✨", title: "New Premium Service", desc: "" },
  },
  {
    id: "markets",
    label: "International Market",
    group: "Content",
    kind: "list",
    path: "MARKETS",
    fields: [
      { key: "name", label: "Marketplace name" },
      { key: "logo", label: "Logo URL", type: "image" },
      { key: "gradient", label: "Gradient classes" },
      { key: "desc", label: "Description" },
    ],
    emptyItem: {
      name: "New Market",
      logo: "",
      gradient: "from-orange-400 to-orange-600",
      desc: "",
    },
    note: "Alibaba, AliExpress, Amazon and any new marketplace.",
  },
  {
    id: "card",
    label: "Virtual Card",
    group: "Content",
    kind: "object",
    path: "VIRTUAL_CARD",
    fields: [
      { key: "minAmount", label: "Minimum amount" },
      { key: "maxAmount", label: "Maximum amount" },
    ],
    note: "Amount range shown on the Virtual Card section.",
  },
  {
    id: "cardFeatures",
    label: "Card Features",
    group: "Content",
    kind: "list",
    path: "VIRTUAL_CARD.features",
    fields: [
      { key: "icon", label: "Icon (emoji)" },
      { key: "title", label: "Title" },
      { key: "desc", label: "Description" },
    ],
    emptyItem: { icon: "⚡", title: "New Feature", desc: "" },
  },
  {
    id: "benefits",
    label: "Benefits",
    group: "Content",
    kind: "list",
    path: "BENEFITS",
    fields: [
      { key: "icon", label: "Icon (emoji)" },
      { key: "title", label: "Title" },
      { key: "desc", label: "Description" },
    ],
    emptyItem: { icon: "⭐", title: "New Benefit", desc: "" },
    note: "The “Discover the Benefits with Us” cards.",
  },
  {
    id: "team",
    label: "Team / Leadership",
    group: "People",
    kind: "list",
    path: "TEAM",
    fields: [
      { key: "initials", label: "Initials" },
      { key: "name", label: "Name" },
      { key: "role", label: "Role" },
      { key: "image", label: "Photo URL", type: "image" },
      { key: "bio", label: "Biography", type: "textarea" },
    ],
    emptyItem: {
      initials: "NN",
      name: "New Member",
      role: "Role",
      image: "",
      bio: "",
    },
    note: "Leadership cards on the home page and team page.",
  },
  {
    id: "projects",
    label: "Projects",
    group: "Projects",
    kind: "list",
    path: "PROJECTS",
    fields: [
      { key: "name", label: "Project name" },
      { key: "status", label: "Status" },
      { key: "desc", label: "Description", type: "textarea" },
      { key: "start", label: "Start date" },
      { key: "end", label: "End date" },
      { key: "deadline", label: "Deadline" },
      { key: "progress", label: "Progress %", type: "number" },
    ],
    emptyItem: {
      name: "New Project",
      status: "In Progress",
      desc: "",
      start: "",
      end: "",
      deadline: "",
      progress: 0,
    },
    note: "Add new projects — they appear on /project-management.",
  },
  {
    id: "stats",
    label: "Statistics",
    group: "Projects",
    kind: "list",
    path: "STATISTICS",
    fields: [
      { key: "value", label: "Value" },
      { key: "label", label: "Label" },
      { key: "desc", label: "Description" },
    ],
    emptyItem: { value: "0", label: "New Stat", desc: "" },
  },
  {
    id: "process",
    label: "How It Works",
    group: "Projects",
    kind: "list",
    path: "PROCESS.steps",
    fields: [
      { key: "title", label: "Step title" },
      { key: "short", label: "Short summary", type: "textarea" },
      { key: "body", label: "Full text", type: "textarea" },
    ],
    emptyItem: { title: "New Step", short: "", body: "" },
  },
  {
    id: "data",
    label: "Data Analysis",
    group: "Projects",
    kind: "list",
    path: "DATA_ANALYSIS",
    fields: [
      { key: "label", label: "Label" },
      { key: "desc", label: "Description", type: "textarea" },
    ],
    emptyItem: { label: "New Item", desc: "" },
  },
  {
    id: "mission",
    label: "Mission Items",
    group: "Content",
    kind: "list",
    path: "MISSION.items",
    fields: [
      { key: "title", label: "Title" },
      { key: "desc", label: "Description", type: "textarea" },
    ],
    emptyItem: { title: "New Mission Item", desc: "" },
  },
  {
    id: "story",
    label: "Our Story",
    group: "Content",
    kind: "strings",
    path: "OUR_STORY.paragraphs",
    note: "One paragraph per line.",
  },
  {
    id: "faq",
    label: "FAQ",
    group: "Content",
    kind: "list",
    path: "FAQS",
    fields: [
      { key: "q", label: "Question" },
      { key: "a", label: "Answer", type: "textarea" },
    ],
    emptyItem: { q: "New question?", a: "Answer…" },
  },
  {
    id: "pricingWeb",
    label: "Pricing · Website",
    group: "Projects",
    kind: "list",
    path: "PRICING.website.plans",
    fields: [
      { key: "name", label: "Plan name" },
      { key: "desc", label: "Description" },
      { key: "price", label: "Price" },
      { key: "badge", label: "Badge" },
    ],
    emptyItem: { name: "New Plan", desc: "", price: "", badge: "" },
  },
  {
    id: "pricingSeo",
    label: "Pricing · SEO",
    group: "Projects",
    kind: "list",
    path: "PRICING.seo.plans",
    fields: [
      { key: "name", label: "Plan name" },
      { key: "desc", label: "Description" },
      { key: "price", label: "Price" },
      { key: "badge", label: "Badge" },
    ],
    emptyItem: { name: "New Plan", desc: "", price: "", badge: "" },
  },
  {
    id: "resources",
    label: "Resources",
    group: "Content",
    kind: "list",
    path: "RESOURCES",
    fields: [
      { key: "icon", label: "Icon (emoji)" },
      { key: "name", label: "Name" },
      { key: "desc", label: "Description" },
      { key: "cta", label: "Button label" },
      { key: "url", label: "URL" },
    ],
    emptyItem: { icon: "📘", name: "New Resource", desc: "", cta: "Visit", url: "" },
  },
  {
    id: "itSupport",
    label: "IT Support",
    group: "Content",
    kind: "list",
    path: "IT_SUPPORT.services",
    fields: [
      { key: "icon", label: "Icon (emoji)" },
      { key: "title", label: "Title" },
      { key: "desc", label: "Description", type: "textarea" },
    ],
    emptyItem: { icon: "🛠️", title: "New Service", desc: "" },
  },
  {
    id: "footer",
    label: "Footer Columns",
    group: "General",
    kind: "list",
    path: "FOOTER_COLUMNS",
    fields: [{ key: "title", label: "Column title" }],
    emptyItem: { title: "New Column", links: [] },
    note: "Column headings in the website footer.",
  },
];

/* ------------------------------------------------------------------ */
/* small building blocks                                              */
/* ------------------------------------------------------------------ */
function Field({
  def,
  value,
  onChange,
}: {
  def: FieldDef;
  value: any;
  onChange: (v: any) => void;
}) {
  const shared =
    "mt-1.5 w-full rounded-lg border border-white/10 bg-white/[0.05] px-3.5 py-2.5 text-[16px] leading-normal text-white outline-none transition placeholder:text-white/25 focus:border-lime focus:bg-white/[0.08] sm:text-[13px]";
  return (
    <label className="block">
      <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-white/45">
        {def.label}
      </span>
      {def.type === "textarea" ? (
        <textarea
          rows={4}
          value={value ?? ""}
          onChange={(e) => onChange(e.target.value)}
          className={`${shared} resize-y leading-6`}
        />
      ) : (
        <input
          type={def.type === "number" ? "number" : "text"}
          value={value ?? ""}
          onChange={(e) =>
            onChange(
              def.type === "number"
                ? Number(e.target.value)
                : e.target.value,
            )
          }
          className={shared}
        />
      )}
    </label>
  );
}

function ListEditor({
  items,
  fields,
  onChange,
  emptyItem,
}: {
  items: any[];
  fields: FieldDef[];
  onChange: (next: any[]) => void;
  emptyItem: Record<string, any>;
}) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {items.map((item, i) => (
        <div
          key={i}
          className="overflow-hidden rounded-xl border border-white/10 bg-white/[0.03]"
        >
          <div className="flex flex-wrap items-center gap-x-2 gap-y-2 px-3.5 py-3 sm:gap-x-3 sm:px-4 sm:py-3.5">
            <button
              type="button"
              onClick={() => setOpen(open === i ? null : i)}
              className="flex min-w-0 flex-1 items-center gap-2.5 text-left"
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/8 text-[10px] font-bold text-white/55">
                {i + 1}
              </span>
              <span className="truncate text-[12.5px] font-semibold text-white sm:text-[13px]">
                {item.title || item.name || item.q || item.label || item.value || "Untitled"}
              </span>
            </button>
            <button
              type="button"
              onClick={() => setOpen(open === i ? null : i)}
              className="shrink-0 rounded-md px-2.5 py-1.5 text-[10px] font-semibold text-lime transition hover:bg-lime hover:text-ink sm:px-3 sm:text-[11px]"
            >
              {open === i ? "Close" : "Edit"}
            </button>
            <button
              type="button"
              onClick={() => onChange(items.filter((_, j) => j !== i))}
              className="shrink-0 rounded-md px-2.5 py-1.5 text-[10px] font-semibold text-white/40 transition hover:bg-red-500/20 hover:text-red-300 sm:px-3 sm:text-[11px]"
            >
              <span className="sm:hidden">Del</span>
              <span className="hidden sm:inline">Delete</span>
            </button>
          </div>

          {open === i && (
            <div className="grid gap-4 border-t border-white/8 bg-white/[0.02] p-4 sm:grid-cols-2">
              {fields.map((f) => (
                <div key={f.key} className={f.type === "textarea" ? "sm:col-span-2" : ""}>
                  <Field
                    def={f}
                    value={item[f.key]}
                    onChange={(v) => {
                      const next = items.slice();
                      next[i] = { ...next[i], [f.key]: v };
                      onChange(next);
                    }}
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      ))}

      <button
        type="button"
        onClick={() => {
          onChange([...items, { ...emptyItem }]);
          setOpen(items.length);
        }}
        className="w-full rounded-xl border border-dashed border-white/15 px-4 py-3.5 text-[12px] font-semibold text-white/55 transition hover:border-lime hover:text-lime"
      >
        + Add new
      </button>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* login                                                              */
/* ------------------------------------------------------------------ */
function Login({ onDone }: { onDone: () => void }) {
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");
  const [error, setError] = useState("");

  return (
    <div className="flex min-h-screen items-center justify-center bg-ink px-4 py-10 sm:px-5 sm:py-16">
      <div className="w-full max-w-md rounded-[24px] border border-white/10 bg-white/[0.04] p-6 sm:rounded-[26px] sm:p-8">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white p-1.5">
            <img src="/images/logo.png" alt="" className="h-full w-full object-contain" />
          </span>
          <div>
            <p className="text-[12px] font-bold uppercase tracking-[0.16em] text-white">
              BDGS Admin
            </p>
            <p className="text-[10px] uppercase tracking-[0.16em] text-white/45">
              Website control panel
            </p>
          </div>
        </div>

        <form
          className="mt-8 space-y-5"
          onSubmit={(e) => {
            e.preventDefault();
            if (user.trim() === ADMIN_USER && pass === ADMIN_PASS) {
              try {
                sessionStorage.setItem(AUTH_KEY, "1");
              } catch {
                /* noop */
              }
              onDone();
            } else {
              setError("Invalid username or password.");
            }
          }}
        >
          <label className="block">
            <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-white/45">
              Username
            </span>
            <input
              value={user}
              onChange={(e) => setUser(e.target.value)}
              autoComplete="username"
              className="mt-1.5 w-full rounded-lg border border-white/12 bg-white/[0.05] px-3.5 py-3 text-[14px] text-white outline-none focus:border-lime"
            />
          </label>
          <label className="block">
            <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-white/45">
              Password
            </span>
            <input
              type="password"
              value={pass}
              onChange={(e) => setPass(e.target.value)}
              autoComplete="current-password"
              className="mt-1.5 w-full rounded-lg border border-white/12 bg-white/[0.05] px-3.5 py-3 text-[14px] text-white outline-none focus:border-lime"
            />
          </label>

          {error && (
            <p className="rounded-lg bg-red-500/15 px-3.5 py-2.5 text-[12px] text-red-300">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="w-full rounded-full bg-lime px-6 py-3.5 text-[13px] font-semibold text-ink transition hover:brightness-105 sm:text-[14px]"
          >
            Sign in to dashboard
          </button>
        </form>



        <Link
          to="/"
          className="mt-6 inline-flex items-center gap-2 text-[12px] font-semibold text-white/50 hover:text-white"
        >
          ← Back to website
        </Link>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* dashboard                                                          */
/* ------------------------------------------------------------------ */
export default function AdminPanel() {
  const [authed, setAuthed] = useState(isLoggedIn);
  const [data, setData] = useState<SitePatch>(() => readSitePatch());
  const [active, setActive] = useState("settings");
  const [dirty, setDirty] = useState(false);
  const [saved, setSaved] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!saved) return;
    const t = setTimeout(() => setSaved(false), 2200);
    return () => clearTimeout(t);
  }, [saved]);

  const section = useMemo(
    () => SECTIONS.find((s) => s.id === active) ?? SECTIONS[0],
    [active],
  );

  const groups = useMemo(() => {
    const map = new Map<string, SectionDef[]>();
    SECTIONS.forEach((s) => {
      if (!map.has(s.group)) map.set(s.group, []);
      map.get(s.group)!.push(s);
    });
    return [...map.entries()];
  }, []);

  if (!authed) return <Login onDone={() => setAuthed(true)} />;

  const resetAll = () => {
    if (
      !confirm(
        "Reset all content to the original defaults? Your edits will be lost.",
      )
    )
      return;
    clearSitePatch();
    setData(readSitePatch());
    setDirty(false);
  };

  const logout = () => {
    try {
      sessionStorage.removeItem(AUTH_KEY);
    } catch {
      /* noop */
    }
    setAuthed(false);
    setMenuOpen(false);
  };

  const update = (mutator: (draft: SitePatch) => void) => {
    setData((prev) => {
      const draft = JSON.parse(JSON.stringify(prev)) as SitePatch;
      mutator(draft);
      return draft;
    });
    setDirty(true);
    setSaved(false);
  };

  const items = section.path ? (getAt(data, section.path) ?? []) : [];
  const obj = section.path ? getAt(data, section.path) : data;

  return (
    <div className="min-h-screen bg-ink text-white">
      {/* top bar */}
      <header className="sticky top-0 z-30 border-b border-white/8 bg-ink/92 backdrop-blur-xl">
        <div className="mx-auto flex max-w-[1500px] items-center gap-2 px-3 py-2.5 sm:gap-3 sm:px-5 lg:px-8">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white p-1 sm:h-9 sm:w-9">
            <img
              src="/images/logo.png"
              alt=""
              className="h-full w-full object-contain"
            />
          </span>

          <div className="min-w-0">
            <p className="truncate text-[10.5px] font-bold uppercase tracking-[0.12em] text-white sm:text-[12px] sm:tracking-[0.16em]">
              BDGS Admin
            </p>
            <p className="truncate text-[8px] uppercase tracking-[0.14em] text-white/45 sm:text-[9px] sm:tracking-[0.18em]">
              Full website control
            </p>
          </div>

          {/* desktop actions */}
          <div className="ml-auto hidden items-center gap-2 sm:flex">
            {saved && (
              <span className="rounded-full bg-emerald-400/15 px-3.5 py-2 text-[11px] font-semibold text-emerald-300">
                ✓ Changes saved
              </span>
            )}
            {dirty && !saved && (
              <span className="rounded-full bg-white/8 px-3.5 py-2 text-[11px] font-semibold text-white/60">
                Unsaved changes
              </span>
            )}
            <Link
              to="/"
              className="rounded-full border border-white/12 px-4 py-2.5 text-[11px] font-semibold text-white/70 transition hover:border-white/35 hover:text-white"
            >
              View site
            </Link>
            <button
              type="button"
              onClick={() => {
                saveSitePatch(data);
                setDirty(false);
                setSaved(true);
              }}
              className="rounded-full bg-lime px-5 py-2.5 text-[11px] font-semibold text-ink transition hover:brightness-105"
            >
              Save changes
            </button>
            <button
              type="button"
              onClick={resetAll}
              className="rounded-full border border-white/12 px-4 py-2.5 text-[11px] font-semibold text-white/55 transition hover:border-red-400/50 hover:text-red-300"
            >
              Reset
            </button>
            <button
              type="button"
              onClick={logout}
              className="rounded-full border border-white/12 px-4 py-2.5 text-[11px] font-semibold text-white/55 transition hover:border-white/35 hover:text-white"
            >
              Log out
            </button>
          </div>

          {/* mobile actions */}
          <div className="ml-auto flex shrink-0 items-center gap-1.5 sm:hidden">
            {saved ? (
              <span className="rounded-full bg-emerald-400/15 px-2.5 py-1.5 text-[9px] font-semibold text-emerald-300">
                ✓ Saved
              </span>
            ) : dirty ? (
              <span className="rounded-full bg-white/8 px-2.5 py-1.5 text-[9px] font-semibold text-white/60">
                Unsaved
              </span>
            ) : null}
            <button
              type="button"
              onClick={() => {
                saveSitePatch(data);
                setDirty(false);
                setSaved(true);
              }}
              className="rounded-full bg-lime px-3.5 py-2 text-[10px] font-semibold text-ink"
            >
              Save
            </button>
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-expanded={menuOpen}
              aria-label="Toggle admin menu"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/12 text-white/75"
            >
              <span className="flex flex-col gap-[3px]">
                <span
                  className={`block h-[1.5px] w-3.5 rounded bg-current transition-transform ${
                    menuOpen ? "translate-y-[4.5px] rotate-45" : ""
                  }`}
                />
                <span
                  className={`block h-[1.5px] w-3.5 rounded bg-current transition-opacity ${
                    menuOpen ? "opacity-0" : ""
                  }`}
                />
                <span
                  className={`block h-[1.5px] w-3.5 rounded bg-current transition-transform ${
                    menuOpen ? "-translate-y-[4.5px] -rotate-45" : ""
                  }`}
                />
              </span>
            </button>
          </div>
        </div>

        {/* mobile menu sheet */}
        {menuOpen && (
          <div className="border-t border-white/8 bg-ink px-3 py-3 sm:hidden">
            <div className="grid grid-cols-2 gap-2">
              <Link
                to="/"
                onClick={() => setMenuOpen(false)}
                className="rounded-full border border-white/12 px-4 py-2.5 text-center text-[11px] font-semibold text-white/75"
              >
                View site
              </Link>
              <button
                type="button"
                onClick={() => {
                  resetAll();
                  setMenuOpen(false);
                }}
                className="rounded-full border border-white/12 px-4 py-2.5 text-[11px] font-semibold text-white/55"
              >
                Reset content
              </button>
              <button
                type="button"
                onClick={() => {
                  logout();
                  setMenuOpen(false);
                }}
                className="rounded-full border border-white/12 px-4 py-2.5 text-[11px] font-semibold text-white/55"
              >
                Log out
              </button>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                className="rounded-full border border-white/12 px-4 py-2.5 text-[11px] font-semibold text-white/55"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </header>

      <div className="mx-auto grid max-w-[1500px] gap-4 px-3 py-4 sm:gap-6 sm:px-5 sm:py-8 lg:grid-cols-[230px_1fr] lg:gap-8 lg:px-8">
        {/* mobile section switcher */}
        <div className="lg:hidden">
          <label className="block">
            <span className="text-[9px] font-bold uppercase tracking-[0.22em] text-white/40">
              Editing section
            </span>
            <select
              value={active}
              onChange={(e) => setActive(e.target.value)}
              className="mt-2 w-full rounded-xl border border-white/12 bg-white/[0.05] px-4 py-3.5 text-[15px] font-semibold text-white outline-none transition focus:border-lime focus:bg-white/[0.08]"
            >
              {groups.map(([group, secs]) => (
                <optgroup
                  key={group}
                  label={group}
                  className="bg-ink text-white/70"
                >
                  {secs.map((s) => (
                    <option
                      key={s.id}
                      value={s.id}
                      className="bg-ink py-2 text-white"
                    >
                      {s.label}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
          </label>

          {/* quick jump chips — wrap grid, never needs horizontal scrolling */}
          <div className="mt-3 flex flex-wrap gap-1.5">
            {SECTIONS.slice(0, 8).map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setActive(s.id)}
                className={`rounded-full px-3 py-1.5 text-[10.5px] font-semibold transition ${
                  active === s.id
                    ? "bg-lime text-ink"
                    : "bg-white/[0.06] text-white/55"
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>

        {/* desktop sidebar */}
        <aside className="hidden lg:sticky lg:top-24 lg:block lg:self-start">
          <nav className="flex flex-col">
            {groups.map(([group, secs]) => (
              <div key={group} className="mb-5">
                <p className="mb-2 text-[9px] font-bold uppercase tracking-[0.22em] text-white/32">
                  {group}
                </p>
                <div className="flex flex-col gap-1">
                  {secs.map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setActive(s.id)}
                      className={`whitespace-nowrap rounded-lg px-3.5 py-2.5 text-left text-[12px] font-semibold transition ${
                        active === s.id
                          ? "bg-lime text-ink"
                          : "text-white/60 hover:bg-white/8 hover:text-white"
                      }`}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </nav>
        </aside>

        {/* editor */}
        <main>
          <div className="rounded-[18px] border border-white/8 bg-white/[0.03] p-4 sm:rounded-[22px] sm:p-6 lg:p-8">
            <div className="flex flex-col gap-3 border-b border-white/8 pb-5 sm:flex-row sm:flex-wrap sm:items-start sm:justify-between sm:gap-4 sm:pb-6">
              <div>
                <p className="text-[9px] font-bold uppercase tracking-[0.22em] text-lime">
                  {section.group}
                </p>
                <h1 className="mt-2 font-sans text-[clamp(1.7rem,3vw,2.35rem)] font-bold leading-tight tracking-[-0.04em]">
                  {section.label}
                </h1>
                {section.note && (
                  <p className="mt-2 max-w-xl text-[12.5px] leading-6 text-white/50">
                    {section.note}
                  </p>
                )}
              </div>
              <span className="rounded-full border border-white/10 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-white/45">
                {section.kind === "list"
                  ? `${(items as any[]).length} items`
                  : "Settings"}
              </span>
            </div>

            <div className="pt-6">
              {section.kind === "list" && (
                <ListEditor
                  items={items as any[]}
                  fields={section.fields ?? []}
                  emptyItem={section.emptyItem ?? {}}
                  onChange={(next) =>
                    update((draft) => setAt(draft, section.path!, next))
                  }
                />
              )}

              {section.kind === "strings" && (
                <textarea
                  rows={12}
                  value={((items as string[]) ?? []).join("\n\n")}
                  onChange={(e) =>
                    update((draft) =>
                      setAt(
                        draft,
                        section.path!,
                        e.target.value.split(/\n{2,}/).filter((x) => x.trim()),
                      ),
                    )
                  }
                  className="w-full resize-y rounded-xl border border-white/10 bg-white/[0.05] px-3.5 py-3 text-[16px] leading-7 text-white outline-none focus:border-lime sm:px-4 sm:py-3.5 sm:text-[13px]"
                  placeholder="One paragraph per block."
                />
              )}

              {(section.kind === "object" || section.kind === "settings") && (
                <div className="grid gap-5 sm:grid-cols-2">
                  {(section.fields ?? []).map((f) => (
                    <div
                      key={f.key}
                      className={f.type === "textarea" ? "sm:col-span-2" : ""}
                    >
                      <Field
                        def={f}
                        value={
                          section.kind === "settings"
                            ? (data as any)[f.key]
                            : (obj as any)?.[f.key]
                        }
                        onChange={(v) =>
                          update((draft) => {
                            if (section.kind === "settings") (draft as any)[f.key] = v;
                            else setAt(draft, `${section.path}.${f.key}`, v);
                          })
                        }
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="mt-5 hidden flex-col gap-4 rounded-[18px] border border-white/8 bg-white/[0.03] px-5 py-5 sm:flex sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:px-6">
            <p className="text-[12px] text-white/50">
              Saved content is stored in this browser and published to the site
              immediately.
            </p>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => {
                  saveSitePatch(data);
                  setDirty(false);
                  setSaved(true);
                }}
                className="rounded-full bg-lime px-4 py-2.5 text-[11px] font-semibold text-ink"
              >
                Save changes
              </button>
              <Link
                to="/"
                className="rounded-full border border-white/12 px-5 py-2.5 text-[11px] font-semibold text-white/70"
              >
                Preview site
              </Link>
            </div>
          </div>
        </main>
      </div>

      {/* sticky mobile action bar */}
      <div className="sticky bottom-0 z-20 border-t border-white/10 bg-ink/95 px-3 py-2.5 backdrop-blur-xl sm:hidden">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              saveSitePatch(data);
              setDirty(false);
              setSaved(true);
            }}
            className="flex-1 rounded-full bg-lime px-4 py-3 text-[12px] font-semibold text-ink"
          >
            Save changes
          </button>
          <Link
            to="/"
            className="flex-1 rounded-full border border-white/15 px-4 py-3 text-center text-[12px] font-semibold text-white/75"
          >
            Preview site
          </Link>
        </div>
      </div>
    </div>
  );
}
