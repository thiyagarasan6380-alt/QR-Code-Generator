import { ui } from "../config/ui";

// Temporary page used for sections that are not built yet.
// Replace the matching <Route> in App.jsx with the real page when ready.
function PlaceholderPage({ title }) {
  return (
    <main className="p-4 md:p-8">
      <div className={`${ui.card} mx-auto max-w-2xl`}>
        <h1 className="text-3xl font-bold text-white">{title}</h1>
        <p className="mt-2 text-slate-400">This page is coming soon.</p>
      </div>
    </main>
  );
}

export default PlaceholderPage;
