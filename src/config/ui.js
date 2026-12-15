/**
 * UI STYLE TOKENS - the one place to restyle the app.
 *
 * Every component imports `ui` and uses these class strings, so changing
 * `blue-500` -> `violet-500` here changes the whole app (home page, sidebar,
 * buttons, focus rings...).
 */
export const ui = {
  // layout
  page: 'min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8',
  card: 'rounded-xl border border-slate-700 bg-slate-900 p-4',

  // forms
  input:
    'w-full rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 text-slate-100 placeholder:text-slate-500',
  label: 'mb-1 block text-sm font-medium text-slate-300',
  heading: 'mb-3 text-lg font-semibold text-white',
  accentText: 'text-blue-500',

  // keyboard focus rings (Tab / arrow keys)
  focus: 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400',
  peerFocus:
    'peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-blue-400',
  headingFocusColor: '#60a5fa', // used by the "H" shortcut (same blue-400)

  // radio-style choices
  choice: 'border-slate-700 bg-slate-800 text-slate-300 hover:bg-slate-700',
  choiceActive: 'border-blue-500 bg-blue-500/15 text-white',

  // buttons
  button:
    'rounded-lg bg-blue-500 px-4 py-2 font-medium text-white hover:bg-blue-400 disabled:cursor-not-allowed disabled:opacity-40',

  // sidebar + top bar
  sidebar: 'border-r border-slate-800 bg-slate-900',
  navGroupLabel: 'px-3 pb-1 text-xs font-semibold tracking-wider text-slate-500 uppercase',
  navItem:
    'flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-slate-300 hover:bg-slate-800 hover:text-white',
  navItemActive: 'bg-blue-500/15 text-white',
  topBar: 'border-b border-slate-800 bg-slate-900',
}