import { useEffect, useRef, useState } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";

/* ------------------------------------------------------------------ */
/* 1. CONFIG - change names, routes and colors here, in one place      */
/* ------------------------------------------------------------------ */

const APP_NAME = { first: "QR", second: "Studio" };

// Add / rename / reorder pages here. Sidebar, tab title and the 1-9 keys all follow.
// `icon` must be a key of ICONS below.
const NAV_GROUPS = [
  {
    label: "Main",
    items: [
      { label: "Home", path: "/", icon: "home" },
      { label: "QR Generator", path: "/generator", icon: "qr" },
      { label: "QR Scanner", path: "/scanner", icon: "scan" },
    ],
  },
  {
    label: "Customize",
    items: [
      { label: "Preferences", path: "/preferences", icon: "sliders" },
      { label: "Appearance", path: "/appearance", icon: "palette" },
      { label: "Settings", path: "/settings", icon: "gear" },
    ],
  },
  {
    label: "Help",
    items: [
      { label: "Information", path: "/information", icon: "info" },
      { label: "About Us", path: "/about", icon: "users" },
      { label: "Feedback", path: "/feedback", icon: "chat" },
    ],
  },
];

// Every color / class used by the sidebar.
const ui = {
  sidebar: "border-r border-slate-800 bg-slate-900",
  topBar: "border-b border-slate-800 bg-slate-900",
  brand: "text-xl font-bold text-white",
  accentText: "text-blue-500",
  groupLabel:
    "px-3 pb-1 text-xs font-semibold tracking-wider text-slate-500 uppercase",
  item: "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-slate-300 hover:bg-slate-800 hover:text-white",
  itemActive: "bg-blue-500/15 text-white",
  iconButton: "rounded p-1 text-slate-300 hover:bg-slate-800",
  kbd: "rounded border border-slate-700 px-1.5 text-xs text-slate-500",
  focus:
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400",
  headingFocusColor: "#60a5fa", // outline on the heading reached with the "H" key
  skipLink: "bg-blue-500 text-white",
};

const ICONS = {
  home: "M3 11l9-8 9 8M5 10v10h5v-6h4v6h5V10",
  qr: "M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 14h2v2h-2zM14 18h2v2h-2zM18 18h2v2h-2z",
  scan: "M4 8V5a1 1 0 011-1h3M16 4h3a1 1 0 011 1v3M20 16v3a1 1 0 01-1 1h-3M8 20H5a1 1 0 01-1-1v-3M4 12h16",
  sliders: "M4 6h10M18 6h2M4 12h2M10 12h10M4 18h12M14 4v4M8 10v4M16 16v4",
  palette:
    "M12 3a9 9 0 100 18c1.5 0 2-1 1.5-2s0-2 1.5-2h2a4 4 0 004-4c0-5-4.5-10-9-10zM7.5 11h.01M10 7.5h.01M14.5 7.5h.01",
  gear: "M12 15a3 3 0 100-6 3 3 0 000 6zM19.4 15a1.7 1.7 0 00.3 1.8l.1.1a2 2 0 11-2.8 2.8l-.1-.1a1.7 1.7 0 00-1.8-.3 1.7 1.7 0 00-1 1.5V21a2 2 0 11-4 0v-.1a1.7 1.7 0 00-1.1-1.5 1.7 1.7 0 00-1.8.3l-.1.1a2 2 0 11-2.8-2.8l.1-.1a1.7 1.7 0 00.3-1.8 1.7 1.7 0 00-1.5-1H3a2 2 0 110-4h.1a1.7 1.7 0 001.5-1.1 1.7 1.7 0 00-.3-1.8l-.1-.1a2 2 0 112.8-2.8l.1.1a1.7 1.7 0 001.8.3H9a1.7 1.7 0 001-1.5V3a2 2 0 114 0v.1a1.7 1.7 0 001 1.5 1.7 1.7 0 001.8-.3l.1-.1a2 2 0 112.8 2.8l-.1.1a1.7 1.7 0 00-.3 1.8V9a1.7 1.7 0 001.5 1H21a2 2 0 110 4h-.1a1.7 1.7 0 00-1.5 1z",
  info: "M12 21a9 9 0 100-18 9 9 0 000 18zM12 11v5M12 8h.01",
  users:
    "M17 21v-2a4 4 0 00-4-4H7a4 4 0 00-4 4v2M10 11a4 4 0 100-8 4 4 0 000 8zM21 21v-2a4 4 0 00-3-3.9M16 3.1a4 4 0 010 7.8",
  chat: "M21 12a8 8 0 01-11.6 7.1L4 20l1-4.6A8 8 0 1121 12z",
  menu: "M4 6h16M4 12h16M4 18h16",
  close: "M6 6l12 12M18 6L6 18",
};

const NAV_ITEMS = NAV_GROUPS.flatMap((g) => g.items); // index + 1 = number-key shortcut

/* ------------------------------------------------------------------ */
/* 2. SMALL PIECES                                                     */
/* ------------------------------------------------------------------ */

function Icon({ name, className = "h-5 w-5" }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d={ICONS[name]} />
    </svg>
  );
}

function Brand() {
  return (
    <span className={ui.brand}>
      {APP_NAME.first} <span className={ui.accentText}>{APP_NAME.second}</span>
    </span>
  );
}

const isTyping = (el) =>
  el &&
  (["INPUT", "TEXTAREA", "SELECT"].includes(el.tagName) ||
    el.isContentEditable);

const getMain = () => document.querySelector("main");

/* ------------------------------------------------------------------ */
/* 3. SIDEBAR                                                          */
/* ------------------------------------------------------------------ */

/**
 * Usage (App.jsx):
 *   <BrowserRouter>
 *     <div className="flex h-screen flex-col md:flex-row">
 *       <Sidebar />
 *       <div className="min-w-0 flex-1 overflow-y-auto"> ...<Routes/>... </div>
 *     </div>
 *   </BrowserRouter>
 * Every page should render its content inside a <main> element.
 *
 * Keyboard:
 *   Tab            first stop is "Skip to content", then the sidebar links
 *   Up / Down      move between sidebar links (Home / End = first / last)
 *   H / Shift+H    jump to next / previous heading in <main>
 *   1 - 9          go to that page (numbers shown beside each link)
 *   Escape         closes the mobile menu
 */
function Sidebar() {
  const [open, setOpen] = useState(false);
  const navRef = useRef(null);
  const menuButtonRef = useRef(null);
  const lastHeading = useRef(-1);
  const { pathname } = useLocation();
  const navigate = useNavigate();

  // Close the mobile drawer, reset heading position, update tab title, focus new page.
  const previousPath = useRef(pathname);
  useEffect(() => {
    const page = NAV_ITEMS.find((i) => i.path === pathname);
    document.title = page
      ? `${page.label} - ${APP_NAME.first} ${APP_NAME.second}`
      : `${APP_NAME.first} ${APP_NAME.second}`;
    lastHeading.current = -1;
    if (previousPath.current !== pathname) {
      previousPath.current = pathname;
      const main = getMain();
      if (main) {
        main.tabIndex = -1; // focusable by script only
        main.focus({ preventScroll: true });
        main.style.outline = "none";
      }
    }
  }, [pathname]);

  // Move focus into the drawer when it opens.
  useEffect(() => {
    if (open) navRef.current?.querySelector("a")?.focus();
  }, [open]);

  // Global shortcuts: Escape, H / Shift+H, 1-9
  useEffect(() => {
    const jumpToHeading = (direction) => {
      const root = getMain();
      if (!root) return;
      const headings = [...root.querySelectorAll("h1, h2, h3")].filter(
        (h) => h.offsetParent !== null,
      );
      if (!headings.length) return;

      const focused = headings.indexOf(document.activeElement);
      const from = focused !== -1 ? focused : lastHeading.current;
      const next = (from + direction + headings.length) % headings.length;
      lastHeading.current = next;

      const el = headings[next];
      el.tabIndex = -1;
      el.focus();
      el.scrollIntoView({ block: "center" });
      el.style.outline = `2px solid ${ui.headingFocusColor}`;
      el.style.outlineOffset = "4px";
      el.addEventListener(
        "blur",
        () => {
          el.style.outline = "";
          el.style.outlineOffset = "";
        },
        { once: true },
      );
    };

    const onKeyDown = (e) => {
      if (e.key === "Escape" && open) {
        setOpen(false);
        menuButtonRef.current?.focus();
        return;
      }
      if (
        e.ctrlKey ||
        e.metaKey ||
        e.altKey ||
        e.defaultPrevented ||
        isTyping(e.target)
      )
        return;

      if (e.key.toLowerCase() === "h") {
        e.preventDefault();
        jumpToHeading(e.shiftKey ? -1 : 1);
      } else if (/^[1-9]$/.test(e.key) && NAV_ITEMS[Number(e.key) - 1]) {
        e.preventDefault();
        navigate(NAV_ITEMS[Number(e.key) - 1].path);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, navigate]);

  // Arrow keys inside the sidebar
  const handleNavKeyDown = (e) => {
    const links = [...navRef.current.querySelectorAll("a")];
    const current = links.indexOf(document.activeElement);
    if (current === -1) return;

    const target = {
      ArrowDown: (current + 1) % links.length,
      ArrowUp: (current - 1 + links.length) % links.length,
      Home: 0,
      End: links.length - 1,
    }[e.key];

    if (target !== undefined) {
      e.preventDefault();
      links[target].focus();
    }
  };

  const skipToContent = () => {
    const main = getMain();
    if (!main) return;
    main.tabIndex = -1;
    main.focus();
  };

  return (
    <>
      <button
        type="button"
        onClick={skipToContent}
        className={`sr-only z-50 rounded px-3 py-2 focus:not-sr-only focus:absolute focus:top-2 focus:left-2 ${ui.skipLink}`}
      >
        Skip to content
      </button>

      {/* Mobile top bar */}
      <header className={`${ui.topBar} flex items-center gap-3 p-3 md:hidden`}>
        <button
          ref={menuButtonRef}
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open menu"
          aria-expanded={open}
          aria-controls="sidebar"
          className={`${ui.iconButton} ${ui.focus}`}
        >
          <Icon name="menu" className="h-6 w-6" />
        </button>
        <Brand />
      </header>

      {/* Dimmed backdrop (mobile drawer only; keyboard users press Escape) */}
      {open && (
        <div
          aria-hidden="true"
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-30 bg-black/60 md:hidden"
        />
      )}

      <aside
        id="sidebar"
        className={`${ui.sidebar} w-64 shrink-0 flex-col overflow-y-auto p-3 ${
          open ? "fixed inset-y-0 left-0 z-40 flex" : "hidden md:flex"
        }`}
      >
        <div className="mb-4 flex items-center justify-between px-3 py-2">
          <Brand />
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              menuButtonRef.current?.focus();
            }}
            aria-label="Close menu"
            className={`${ui.iconButton} md:hidden ${ui.focus}`}
          >
            <Icon name="close" />
          </button>
        </div>

        <nav
          ref={navRef}
          aria-label="Main"
          onKeyDown={handleNavKeyDown}
          className="space-y-5"
        >
          {NAV_GROUPS.map((group) => (
            <section key={group.label} aria-label={group.label}>
              <h2 className={ui.groupLabel}>{group.label}</h2>
              <ul className="space-y-1">
                {group.items.map((item) => {
                  const number = NAV_ITEMS.indexOf(item) + 1;
                  return (
                    <li key={item.path}>
                      <NavLink
                        to={item.path}
                        end={item.path === "/"}
                        onClick={() => setOpen(false)}
                        className={({ isActive }) =>
                          `${ui.item} ${ui.focus} ${isActive ? ui.itemActive : ""}`
                        }
                      >
                        <Icon name={item.icon} />
                        <span className="flex-1">{item.label}</span>
                        {number <= 9 && (
                          <kbd aria-hidden="true" className={ui.kbd}>
                            {number}
                          </kbd>
                        )}
                      </NavLink>
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}
        </nav>

        <p className="mt-auto px-3 pt-6 text-xs text-slate-500">
          Press <kbd className="rounded border border-slate-700 px-1">H</kbd> to
          jump between headings,{" "}
          <kbd className="rounded border border-slate-700 px-1">1</kbd>–
          <kbd className="rounded border border-slate-700 px-1">
            {Math.min(NAV_ITEMS.length, 9)}
          </kbd>{" "}
          to switch pages.
        </p>
      </aside>
    </>
  );
}

export default Sidebar;
