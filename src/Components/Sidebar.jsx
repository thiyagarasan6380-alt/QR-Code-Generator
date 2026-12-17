import { useEffect, useState } from "react";
import {
  QrCode,
  House,
  ScanQrCode,
  Settings,
  Info,
  MessageSquare,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const mainItems = [
  { name: "Home", icon: House },
  { name: "Scanner", icon: ScanQrCode },
];

const bottomItems = [
  { name: "Settings", icon: Settings },
  { name: "About Us", icon: Info },
  { name: "Feedback", icon: MessageSquare },
];

const DESKTOP_QUERY = "(min-width: 768px)";

function Sidebar({ activePage, onNavigate }) {
  // Expanded on desktop, icon-only rail on mobile (like the reference)
  const [collapsed, setCollapsed] = useState(() =>
    typeof window === "undefined"
      ? false
      : !window.matchMedia(DESKTOP_QUERY).matches,
  );

  // Re-sync when the screen crosses the mobile / desktop breakpoint
  useEffect(() => {
    const mq = window.matchMedia(DESKTOP_QUERY);
    const onChange = (e) => setCollapsed(!e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const handleNavigate = (name) => {
    onNavigate(name);
    // On mobile the expanded sidebar is an overlay, so close it after choosing
    if (!window.matchMedia(DESKTOP_QUERY).matches) setCollapsed(true);
  };

  const itemClass = (name) => `
    w-full h-11 flex items-center rounded-lg text-sm font-medium
    transition-colors duration-200
    focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400
    ${collapsed ? "justify-center" : "gap-3 px-3"}
    ${
      activePage === name
        ? "bg-zinc-200 text-black"
        : "text-zinc-200 hover:bg-white/10 hover:text-white"
    }
  `;

  const renderItem = ({ name, icon: Icon }) => (
    <button
      key={name}
      type="button"
      onClick={() => handleNavigate(name)}
      aria-current={activePage === name ? "page" : undefined}
      aria-label={name}
      title={collapsed ? name : undefined}
      className={itemClass(name)}
    >
      <Icon size={20} strokeWidth={1.8} className="shrink-0" />
      {!collapsed && <span className="truncate">{name}</span>}
    </button>
  );

  return (
    /* Column that reserves room for the sidebar. The page never scrolls (only
       the content area inside <main> does), so the sidebar stays in place.
       On mobile it always stays rail-width, so the expanded sidebar overlays. */
    <div
      className={`
        relative z-40 shrink-0
        w-[72px] transition-[width] duration-300 motion-reduce:transition-none
        ${collapsed ? "md:w-[72px]" : "md:w-60"}
      `}
    >
      {/* Mobile backdrop */}
      {!collapsed && (
        <button
          type="button"
          aria-label="Close sidebar"
          onClick={() => setCollapsed(true)}
          className="fixed inset-0 z-30 bg-black/60 backdrop-blur-[1px] md:hidden"
        />
      )}

      <aside
        className={`
          qs-sidebar absolute inset-y-0 left-0 z-40 flex flex-col
          rounded-xl border border-white/10 bg-[#545454] p-3 text-white
          shadow-xl shadow-black/30
          transition-[width] duration-300 motion-reduce:transition-none
          ${collapsed ? "w-[72px]" : "w-60"}
        `}
      >
        {/* Logo */}
        <div
          className={`flex items-center gap-2 py-2 ${
            collapsed ? "justify-center" : "px-1"
          }`}
        >
          <div className="w-9 h-9 shrink-0 rounded-full bg-black border border-zinc-700 flex items-center justify-center">
            <QrCode size={20} />
          </div>

          {!collapsed && (
            <span className="bg-zinc-200 text-black rounded-full px-3 py-1.5 text-sm font-bold whitespace-nowrap">
              QR Studio
            </span>
          )}
        </div>

        <div className="my-3 h-px bg-white/15" />

        {/* Scrollable navigation area */}
        <div className="flex min-h-0 flex-1 flex-col overflow-y-auto overflow-x-hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {/* Main navigation */}
          <nav className="space-y-2">{mainItems.map(renderItem)}</nav>

          {/* Bottom navigation */}
          <div className="mt-8 md:mt-auto space-y-2 border-t border-white/15 pt-3">
            {bottomItems.map(renderItem)}
          </div>
        </div>

        {/* Collapse / expand tab on the right edge */}
        <button
          type="button"
          onClick={() => setCollapsed((c) => !c)}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          aria-expanded={!collapsed}
          className="
            absolute top-1/2 -right-[22px] -translate-y-1/2
            flex h-12 w-6 items-center justify-center
            rounded-r-xl bg-[#545454] text-zinc-200
            border-y border-r border-white/10 shadow-lg shadow-black/30
            transition-colors duration-200 hover:text-white
            focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400
          "
        >
          {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
        </button>
      </aside>
    </div>
  );
}

export default Sidebar;
