import { useEffect, useState } from "react";
import { QRCodeSVG } from "qrcode.react";

import {
  Palette,
  QrCode,
  ScanQrCode,
  Info,
  RotateCcw,
  Moon,
  Sun,
  Monitor,
  Database,
  Trash2,
  AlertCircle,
} from "lucide-react";

import { qrColorWarning } from "../settings";

const cardClass =
  "rounded-2xl border border-zinc-800 bg-zinc-900 p-4 sm:p-6 space-y-5";

const selectClass =
  "rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-sm text-zinc-100 outline-none transition " +
  "hover:border-zinc-600 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10";

const ringClass =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500";

const THEME_OPTIONS = [
  { value: "dark", label: "Dark", icon: Moon },
  { value: "light", label: "Light", icon: Sun },
  { value: "system", label: "System", icon: Monitor },
];

const CAMERA_OPTIONS = [
  { value: "environment", label: "Rear" },
  { value: "user", label: "Front" },
];

const ERROR_LEVELS = [
  { value: "L", label: "Low (7%)" },
  { value: "M", label: "Medium (15%)" },
  { value: "Q", label: "Quartile (25%)" },
  { value: "H", label: "High (30%)" },
];

/* ---------- Small building blocks ---------- */

function Section({ icon: Icon, title, description, children }) {
  return (
    <section className={cardClass}>
      <div className="flex items-center gap-3">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-zinc-800 text-zinc-300">
          <Icon size={20} />
        </span>
        <div className="min-w-0">
          <h2 className="font-semibold text-zinc-100">{title}</h2>
          <p className="mt-0.5 text-xs text-zinc-500">{description}</p>
        </div>
      </div>
      {children}
    </section>
  );
}

function Row({ label, hint, inline = false, children }) {
  return (
    <div
      className={`py-4 first:pt-0 last:pb-0 ${
        inline
          ? "flex items-center justify-between gap-4"
          : "flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"
      }`}
    >
      <div className="min-w-0">
        <p className="text-sm text-zinc-200">{label}</p>
        {hint && <p className="mt-0.5 text-xs text-zinc-500">{hint}</p>}
      </div>
      <div className={inline ? "shrink-0" : "w-full sm:w-auto sm:shrink-0"}>
        {children}
      </div>
    </div>
  );
}

function Toggle({ checked, onChange, label }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={`relative h-6 w-11 rounded-full transition-colors duration-200 motion-reduce:transition-none ${ringClass} focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-900 ${
        checked ? "bg-blue-500" : "bg-zinc-700"
      }`}
    >
      <span
        className={`absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform duration-200 motion-reduce:transition-none ${
          checked ? "translate-x-5" : "translate-x-0"
        }`}
      />
    </button>
  );
}

function Segmented({ value, options, onChange, label }) {
  return (
    <div
      role="radiogroup"
      aria-label={label}
      className="flex w-full rounded-xl border border-zinc-800 bg-zinc-950 p-1 sm:inline-flex sm:w-auto"
    >
      {options.map(({ value: v, label: text, icon: Icon }) => (
        <button
          key={v}
          type="button"
          role="radio"
          aria-checked={value === v}
          onClick={() => onChange(v)}
          className={`inline-flex min-w-0 flex-1 items-center justify-center gap-1.5 rounded-lg px-2 py-1.5 text-xs transition-colors duration-200 sm:flex-none sm:gap-2 sm:px-3 sm:text-sm ${ringClass} ${
            value === v
              ? "bg-zinc-700 text-zinc-100"
              : "text-zinc-400 hover:text-zinc-200"
          }`}
        >
          {Icon && <Icon size={15} className="hidden shrink-0 sm:block" />}
          <span className="truncate">{text}</span>
        </button>
      ))}
    </div>
  );
}

/* ---------- Page ---------- */

function SettingsPage({
  settings,
  updateSetting,
  resetSettings,
  history,
  clearHistory,
  lightSupported,
}) {
  const [confirmClear, setConfirmClear] = useState(false);

  // Second click must happen within 3 seconds
  useEffect(() => {
    if (!confirmClear) return;
    const timer = setTimeout(() => setConfirmClear(false), 3000);
    return () => clearTimeout(timer);
  }, [confirmClear]);

  const colorWarning = qrColorWarning(
    settings.qrForeground,
    settings.qrBackground,
  );

  const handleClearHistory = () => {
    if (!confirmClear) {
      setConfirmClear(true);
      return;
    }
    clearHistory();
    setConfirmClear(false);
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      {/* HEADER */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-zinc-100">Settings</h1>
          <p className="mt-2 text-sm text-zinc-500">
            Manage your QR Studio preferences. Changes are saved automatically.
          </p>
        </div>

        <button
          type="button"
          onClick={resetSettings}
          className={`flex shrink-0 items-center gap-2 self-start rounded-xl border border-zinc-800 px-4 py-2.5 text-sm text-zinc-400 transition-colors duration-200 hover:bg-zinc-800 hover:text-zinc-100 ${ringClass}`}
        >
          <RotateCcw size={16} />
          Reset
        </button>
      </div>

      {/* APPEARANCE */}
      <Section
        icon={Palette}
        title="Appearance"
        description="Customize how the workspace looks."
      >
        <div className="divide-y divide-zinc-800">
          <Row
            label="Interface theme"
            hint="System follows your device setting."
          >
            <Segmented
              label="Interface theme"
              value={settings.theme}
              options={THEME_OPTIONS}
              onChange={(v) => updateSetting("theme", v)}
            />
          </Row>
        </div>

        {!lightSupported && (
          <div className="flex items-start gap-2 text-xs text-amber-400">
            <AlertCircle size={15} className="mt-0.5 shrink-0" />
            The Light theme needs Tailwind CSS v4. It will not change colors on
            your current setup.
          </div>
        )}
      </Section>

      {/* QR DEFAULTS */}
      <Section
        icon={QrCode}
        title="QR Code Defaults"
        description="Used as the starting values on the Home page."
      >
        <div className="grid gap-6 sm:grid-cols-[1fr_auto]">
          <div className="min-w-0 space-y-5">
            {/* SIZE */}
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <label htmlFor="default-size" className="text-zinc-300">
                  Default QR size
                </label>
                <span className="tabular-nums text-zinc-400">
                  {settings.qrSize} px
                </span>
              </div>

              <input
                id="default-size"
                type="range"
                min="128"
                max="512"
                step="16"
                value={settings.qrSize}
                onChange={(e) =>
                  updateSetting("qrSize", Number(e.target.value))
                }
                className="w-full cursor-pointer accent-blue-500"
              />
            </div>

            {/* COLORS */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {[
                ["qrForeground", "Foreground color"],
                ["qrBackground", "Background color"],
              ].map(([key, label]) => (
                <div key={key} className="space-y-2">
                  <label htmlFor={key} className="text-sm text-zinc-300">
                    {label}
                  </label>

                  <div className="flex items-center gap-3 rounded-lg border border-zinc-800 bg-zinc-950 p-2.5">
                    <input
                      id={key}
                      type="color"
                      value={settings[key]}
                      onChange={(e) => updateSetting(key, e.target.value)}
                      className="h-8 w-10 cursor-pointer rounded bg-transparent"
                    />
                    <span className="text-sm tabular-nums text-zinc-400">
                      {settings[key].toUpperCase()}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {colorWarning && (
              <div className="flex items-start gap-2 text-xs text-amber-400">
                <AlertCircle size={15} className="mt-0.5 shrink-0" />
                {colorWarning}
              </div>
            )}

            {/* ERROR CORRECTION */}
            <div className="space-y-2">
              <label htmlFor="default-level" className="text-sm text-zinc-300">
                Error correction level
              </label>

              <select
                id="default-level"
                value={settings.qrLevel}
                onChange={(e) => updateSetting("qrLevel", e.target.value)}
                className={`w-full ${selectClass}`}
              >
                {ERROR_LEVELS.map((l) => (
                  <option key={l.value} value={l.value}>
                    {l.label}
                  </option>
                ))}
              </select>
              <p className="text-xs text-zinc-500">
                Higher levels survive more damage but make the code denser.
              </p>
            </div>
          </div>

          {/* LIVE PREVIEW */}
          <div className="mx-auto w-fit space-y-2 text-center sm:mx-0">
            <div className="grid place-items-center rounded-xl border border-zinc-800 bg-zinc-950 p-3">
              <QRCodeSVG
                value="QR Studio"
                size={112}
                fgColor={settings.qrForeground}
                bgColor={settings.qrBackground}
                level={settings.qrLevel}
                marginSize={2}
                className="rounded-md"
              />
            </div>
            <p className="text-xs text-zinc-500">Preview</p>
          </div>
        </div>
      </Section>

      {/* SCANNER PREFERENCES */}
      <Section
        icon={ScanQrCode}
        title="Scanner Preferences"
        description="Control how scanning behaves."
      >
        <div className="divide-y divide-zinc-800">
          <Row
            label="Default camera"
            hint="Rear is best on phones. Laptops use their only webcam."
          >
            <Segmented
              label="Default camera"
              value={settings.defaultCamera}
              options={CAMERA_OPTIONS}
              onChange={(v) => updateSetting("defaultCamera", v)}
            />
          </Row>

          <Row
            inline
            label="Stop camera after a scan"
            hint="Turn off to keep scanning several codes in a row."
          >
            <Toggle
              label="Stop camera after a scan"
              checked={settings.autoStopAfterScan}
              onChange={(v) => updateSetting("autoStopAfterScan", v)}
            />
          </Row>

          <Row
            inline
            label="Vibrate on scan"
            hint="Short buzz on phones that support it."
          >
            <Toggle
              label="Vibrate on scan"
              checked={settings.vibrateOnScan}
              onChange={(v) => updateSetting("vibrateOnScan", v)}
            />
          </Row>

          <Row
            inline
            label="Save scan history"
            hint="Keeps your last 20 scans on this device."
          >
            <Toggle
              label="Save scan history"
              checked={settings.saveScanHistory}
              onChange={(v) => updateSetting("saveScanHistory", v)}
            />
          </Row>
        </div>
      </Section>

      {/* DATA */}
      <Section
        icon={Database}
        title="Data & Privacy"
        description="Everything stays on this device. Nothing is uploaded."
      >
        <div className="divide-y divide-zinc-800">
          <Row
            label="Scan history"
            hint={
              history.length === 1
                ? "1 scan saved"
                : `${history.length} scans saved`
            }
          >
            <button
              type="button"
              onClick={handleClearHistory}
              disabled={history.length === 0}
              className={`inline-flex w-full items-center justify-center gap-2 rounded-lg border px-3 py-2 text-sm transition-colors duration-200 disabled:cursor-not-allowed sm:w-auto disabled:opacity-40 ${ringClass} ${
                confirmClear
                  ? "border-red-500/40 bg-red-500/10 text-red-400"
                  : "border-zinc-700 text-zinc-300 hover:bg-zinc-800"
              }`}
            >
              <Trash2 size={15} />
              {confirmClear ? "Click again to confirm" : "Clear history"}
            </button>
          </Row>
        </div>
      </Section>

      {/* ABOUT */}
      <Section
        icon={Info}
        title="About QR Studio"
        description="Your personal QR creation workspace."
      >
        <div className="flex justify-between border-t border-zinc-800 pt-4 text-sm">
          <span className="text-zinc-400">Version</span>
          <span className="text-zinc-200">1.0.0</span>
        </div>
      </Section>
    </div>
  );
}

export default SettingsPage;
