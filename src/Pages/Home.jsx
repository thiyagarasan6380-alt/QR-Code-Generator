import { Capacitor } from "@capacitor/core";
import { Filesystem, Directory } from "@capacitor/filesystem";
import { Share } from "@capacitor/share";

import { useEffect, useRef, useState } from "react";
import { QRCodeSVG } from "qrcode.react";

import Sidebar from "../Components/Sidebar";
import Navbar from "../Components/Navbar";
import Scanner from "./Scanner";
import SettingsPage from "./Settings";
import AboutUs from "./AboutUs";
import Feedback from "./Feedback";
import {
  useSettings,
  useSyncedState,
  qrColorWarning,
  THEME_CSS,
} from "../settings";
import {
  Link,
  Type,
  Wifi,
  Mail,
  Phone,
  Palette,
  Download,
  QrCode,
  FileCode2,
  FileImage,
  AlertCircle,
} from "lucide-react";

const qrTypes = [
  { name: "URL", icon: Link },
  { name: "Text", icon: Type },
  { name: "Wi-Fi", icon: Wifi },
  { name: "Email", icon: Mail },
  { name: "Phone", icon: Phone },
];

const ERROR_LEVELS = [
  { value: "L", label: "Low (7%)" },
  { value: "M", label: "Medium (15%)" },
  { value: "Q", label: "Quartile (25%)" },
  { value: "H", label: "High (30%)" },
];

const inputClass =
  "w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 text-sm text-zinc-100 " +
  "placeholder:text-zinc-600 outline-none transition hover:border-zinc-700 " +
  "focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10";

const cardClass =
  "bg-zinc-900 border border-zinc-800 rounded-2xl p-4 sm:p-5 md:p-7";

// Escape special characters for the Wi-Fi QR format
const escapeWifi = (v) => v.replace(/([\\;,:"])/g, "\\$1");

const APK_URL =
  "https://github.com/thiyagarasan6380-alt/QR-Code-Generator/releases/latest/download/QR-Studio.apk";

async function triggerDownload(blob, filename) {
  // Normal website download
  if (!Capacitor.isNativePlatform()) {
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();

    URL.revokeObjectURL(url);
    return;
  }

  // Native Android file handling
  const reader = new FileReader();

  const base64 = await new Promise((resolve, reject) => {
    reader.onloadend = () => {
      const result = reader.result;
      resolve(result.split(",")[1]);
    };

    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });

  const file = await Filesystem.writeFile({
    path: filename,
    data: base64,
    directory: Directory.Cache,
  });

  try {
    await Share.share({
      title: "QR Studio",
      text: "Your generated QR code",
      url: file.uri,
      dialogTitle: "Save or share your QR code",
    });
  } catch (error) {
    // Closing the share sheet without choosing an app is not a failure
    if (/cancel/i.test(String(error?.message ?? error))) return;
    throw error;
  }
}

function Home() {
  // Shared settings + scan history, passed down to Scanner and Settings
  const app = useSettings();
  const { settings } = app;

  const [activePage, setActivePage] = useState("Home");

  const [qrType, setQrType] = useState("URL");
  const [content, setContent] = useState("");
  const [ssid, setSsid] = useState("");
  const [password, setPassword] = useState("");

  // Start from the saved defaults in Settings, and follow them when they change
  const [foreground, setForeground] = useSyncedState(settings.qrForeground);
  const [background, setBackground] = useSyncedState(settings.qrBackground);
  const [size, setSize] = useSyncedState(settings.qrSize);
  const [level, setLevel] = useSyncedState(settings.qrLevel);

  const svgRef = useRef(null);
  const contentRef = useRef(null);

  // Jump back to the top whenever the page changes
  useEffect(() => {
    contentRef.current?.scrollTo({ top: 0 });
  }, [activePage]);

  // Build the final value encoded in the QR based on the selected type
  const qrValue = (() => {
    if (qrType === "Wi-Fi") {
      return ssid.trim()
        ? `WIFI:T:WPA;S:${escapeWifi(ssid.trim())};P:${escapeWifi(password)};;`
        : "";
    }
    const v = content.trim();
    if (!v) return "";
    if (qrType === "Email") return `mailto:${v}`;
    if (qrType === "Phone") return `tel:${v}`;
    return v;
  })();

  const hasContent = qrValue.length > 0;
  const colorWarning = qrColorWarning(foreground, background);

  const getSvgString = () =>
    new XMLSerializer().serializeToString(svgRef.current);

  const downloadSVG = async () => {
    if (!hasContent || !svgRef.current) return;

    const blob = new Blob([getSvgString()], {
      type: "image/svg+xml",
    });

    try {
      await triggerDownload(blob, "qr-studio.svg");
    } catch (error) {
      console.error("SVG download failed:", error);
      alert("Unable to save QR image.");
    }
  };

  const downloadPNG = () => {
    if (!hasContent || !svgRef.current) return;

    const blob = new Blob([getSvgString()], {
      type: "image/svg+xml",
    });

    const url = URL.createObjectURL(blob);
    const img = new Image();

    img.onload = async () => {
      const scale = 2;
      const canvas = document.createElement("canvas");

      canvas.width = size * scale;
      canvas.height = size * scale;

      const ctx = canvas.getContext("2d");
      ctx.imageSmoothingEnabled = false;

      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

      canvas.toBlob(async (png) => {
        if (png) {
          try {
            await triggerDownload(png, "qr-studio.png");
          } catch (error) {
            console.error("PNG download failed:", error);
            alert("Unable to save QR image.");
          }
        }

        URL.revokeObjectURL(url);
      }, "image/png");
    };

    img.onerror = () => {
      URL.revokeObjectURL(url);
      alert("Unable to generate QR image.");
    };

    img.src = url;
  };

  const downloadBtn =
    "inline-flex items-center justify-center gap-2 rounded-xl border border-zinc-700 bg-zinc-800 px-4 py-3 " +
    "text-sm font-semibold text-zinc-100 transition-all duration-200 " +
    "hover:-translate-y-0.5 hover:bg-zinc-700 hover:border-zinc-600 active:translate-y-0 " +
    "disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:translate-y-0 disabled:hover:bg-zinc-800 " +
    "motion-reduce:transition-none motion-reduce:hover:translate-y-0 " +
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500";

  return (
    <div className="flex h-dvh gap-2 overflow-hidden bg-zinc-950 p-2 text-zinc-100 antialiased md:gap-3 md:p-3">
      <style>{THEME_CSS}</style>

      {/* SIDEBAR */}
      <Sidebar activePage={activePage} onNavigate={setActivePage} />

      {/* MAIN WORKSPACE */}
      <main className="flex min-w-0 flex-1 flex-col overflow-hidden rounded-xl border border-zinc-800">
        <Navbar activePage={activePage} />

        <div
          ref={contentRef}
          className="min-h-0 flex-1 overflow-y-auto overflow-x-hidden p-4 sm:p-5 md:p-8 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {activePage === "Home" && (
            <>
              {/* PAGE HEADING */}
              <section className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h1 className="text-2xl md:text-3xl font-bold text-zinc-100">
                    Create your QR Code
                  </h1>

                  <p className="text-sm text-zinc-500 mt-2">
                    Enter your content, customize your design and generate.
                  </p>
                </div>

                {/* Only shown on the website, never inside the installed app */}
                {!Capacitor.isNativePlatform() && (
                  <a
                    href={APK_URL}
                    className="inline-flex shrink-0 items-center gap-2 self-start rounded-xl border border-zinc-700 bg-zinc-800 px-4 py-2.5 text-sm font-semibold text-zinc-100 transition-colors duration-200 hover:bg-zinc-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                  >
                    <Download size={16} />
                    Get the Android app
                  </a>
                )}
              </section>

              {/* GENERATOR GRID */}
              <section className="grid grid-cols-1 xl:grid-cols-[1fr_0.85fr] gap-6">
                {/* INPUT PANEL */}
                <div className={`${cardClass} space-y-6`}>
                  <div>
                    <h2 className="font-semibold text-zinc-100">QR Content</h2>

                    <p className="text-xs text-zinc-500 mt-1">
                      Choose your QR type and enter information.
                    </p>
                  </div>

                  {/* QR TYPE */}
                  <div>
                    <label className="block text-sm font-medium text-zinc-300 mb-2">
                      Select QR type
                    </label>

                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                      {qrTypes.map(({ name, icon: Icon }) => (
                        <button
                          key={name}
                          type="button"
                          onClick={() => {
                            setQrType(name);
                            setContent("");
                            setSsid("");
                            setPassword("");
                          }}
                          aria-pressed={qrType === name}
                          className={`flex items-center justify-center gap-2 p-3 rounded-xl border text-sm transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                            qrType === name
                              ? "border-blue-500 bg-blue-500/10 text-blue-400"
                              : "border-zinc-800 text-zinc-400 hover:bg-zinc-800 hover:text-zinc-200"
                          }`}
                        >
                          <Icon size={17} />
                          {name}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* CONTENT INPUT */}
                  {qrType === "Wi-Fi" ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-zinc-300 mb-2">
                          Network name
                        </label>
                        <input
                          type="text"
                          value={ssid}
                          onChange={(e) => setSsid(e.target.value)}
                          placeholder="Wi-Fi name (SSID)"
                          className={inputClass}
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-zinc-300 mb-2">
                          Password
                        </label>
                        <input
                          type="text"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          placeholder="Wi-Fi password"
                          className={inputClass}
                        />
                      </div>
                    </div>
                  ) : (
                    <div>
                      <label className="block text-sm font-medium text-zinc-300 mb-2">
                        Enter your content
                      </label>

                      <input
                        type="text"
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                        placeholder={
                          qrType === "URL"
                            ? "https://example.com"
                            : `Enter ${qrType.toLowerCase()} content`
                        }
                        className={inputClass}
                      />
                    </div>
                  )}

                  {/* CUSTOMIZATION */}
                  <div className="border border-zinc-800 bg-zinc-950/40 rounded-xl p-4 space-y-5">
                    <div className="flex items-center gap-2">
                      <Palette size={18} className="text-blue-400" />
                      <h3 className="font-semibold text-sm text-zinc-200">
                        QR Customization
                      </h3>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs text-zinc-500 mb-2">
                          Foreground
                        </label>

                        <input
                          type="color"
                          value={foreground}
                          onChange={(e) => setForeground(e.target.value)}
                          className="w-full h-10 cursor-pointer rounded-lg border border-zinc-800 bg-zinc-900 p-1"
                        />
                      </div>

                      <div>
                        <label className="block text-xs text-zinc-500 mb-2">
                          Background
                        </label>

                        <input
                          type="color"
                          value={background}
                          onChange={(e) => setBackground(e.target.value)}
                          className="w-full h-10 cursor-pointer rounded-lg border border-zinc-800 bg-zinc-900 p-1"
                        />
                      </div>
                    </div>

                    {colorWarning && (
                      <div className="flex items-start gap-2 text-xs text-amber-400">
                        <AlertCircle size={15} className="mt-0.5 shrink-0" />
                        {colorWarning}
                      </div>
                    )}

                    {/* SIZE */}
                    <div>
                      <div className="flex justify-between mb-2">
                        <label className="text-xs text-zinc-500">QR Size</label>

                        <span className="text-xs font-medium text-zinc-300 tabular-nums">
                          {size}px
                        </span>
                      </div>

                      <input
                        type="range"
                        min="128"
                        max="512"
                        step="16"
                        value={size}
                        onChange={(e) => setSize(Number(e.target.value))}
                        className="w-full cursor-pointer accent-blue-500"
                      />
                    </div>

                    {/* ERROR CORRECTION */}
                    <div>
                      <label
                        htmlFor="qr-level"
                        className="block text-xs text-zinc-500 mb-2"
                      >
                        Error correction
                      </label>

                      <select
                        id="qr-level"
                        value={level}
                        onChange={(e) => setLevel(e.target.value)}
                        className={inputClass}
                      >
                        {ERROR_LEVELS.map((l) => (
                          <option key={l.value} value={l.value}>
                            {l.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                {/* QR PREVIEW */}
                <div className={cardClass}>
                  <h2 className="font-semibold text-zinc-100">QR Preview</h2>

                  <p className="text-xs text-zinc-500 mt-1 mb-6">
                    Your QR code updates automatically.
                  </p>

                  <div className="aspect-square max-w-[340px] mx-auto rounded-2xl border border-zinc-800 bg-zinc-950/60 flex items-center justify-center p-5 overflow-hidden">
                    {hasContent ? (
                      <QRCodeSVG
                        ref={svgRef}
                        value={qrValue}
                        size={size}
                        fgColor={foreground}
                        bgColor={background}
                        level={level}
                        marginSize={2}
                        className="max-w-full max-h-full w-full h-auto rounded-lg"
                      />
                    ) : (
                      <div className="text-center text-zinc-600">
                        <QrCode size={55} className="mx-auto mb-3" />
                        <p className="text-sm">Enter content to generate QR</p>
                      </div>
                    )}
                  </div>

                  {/* DOWNLOAD */}
                  <div className="mt-6">
                    <div className="flex items-center justify-center gap-2 text-sm font-medium text-zinc-400">
                      <Download size={16} />
                      Download
                    </div>

                    <div className="grid grid-cols-2 gap-3 mt-4 max-w-[340px] mx-auto">
                      <button
                        type="button"
                        onClick={downloadSVG}
                        disabled={!hasContent}
                        className={downloadBtn}
                      >
                        <FileCode2 size={18} />
                        SVG
                      </button>

                      <button
                        type="button"
                        onClick={downloadPNG}
                        disabled={!hasContent}
                        className={downloadBtn}
                      >
                        <FileImage size={18} />
                        PNG
                      </button>
                    </div>
                  </div>
                </div>
              </section>
            </>
          )}

          {activePage === "Scanner" && <Scanner {...app} />}

          {activePage === "Settings" && <SettingsPage {...app} />}

          {activePage === "About Us" && <AboutUs onNavigate={setActivePage} />}

          {activePage === "Feedback" && <Feedback />}
        </div>
      </main>
    </div>
  );
}

export default Home;
