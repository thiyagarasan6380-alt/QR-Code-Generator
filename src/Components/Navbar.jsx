import { QrCode, CircleHelp } from "lucide-react";

function Navbar({ activePage }) {
  return (
    <header className="h-[76px] shrink-0 bg-zinc-900/60 border-b border-zinc-800 px-4 sm:px-5 md:px-8 flex items-center justify-between">
      <div>
        <h2 className="text-lg font-semibold text-zinc-100">{activePage}</h2>

        <p className="text-xs text-zinc-500 mt-1">Your QR workspace</p>
      </div>

      <div className="flex items-center gap-4">
        <button
          type="button"
          className="text-zinc-500 hover:text-blue-400 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-full"
          title="Help"
          aria-label="Help"
        >
          <CircleHelp size={20} />
        </button>

        <div className="w-9 h-9 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 flex items-center justify-center">
          <QrCode size={19} />
        </div>
      </div>
    </header>
  );
}

export default Navbar;
