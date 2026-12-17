import { useEffect, useRef, useState } from "react";
import { Html5Qrcode, Html5QrcodeSupportedFormats } from "html5-qrcode";

import {
  Camera,
  Square,
  ScanQrCode,
  Copy,
  CheckCircle,
  AlertCircle,
  ImageUp,
  SwitchCamera,
  ExternalLink,
  X,
  LoaderCircle,
  RotateCcw,
  History,
  Trash2,
} from "lucide-react";

import { useSyncedState } from "../settings";

const CAMERA_ELEMENT_ID = "qr-reader";
const FILE_ELEMENT_ID = "qr-file-reader";

const cardClass =
  "bg-zinc-900 border border-zinc-800 rounded-2xl p-4 sm:p-5 space-y-5";

const ringClass =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500";

// Scanner options shared by camera and image scanning
const scannerConfig = {
  verbose: false,
  formatsToSupport: [Html5QrcodeSupportedFormats.QR_CODE],
  // Uses the native (much faster) detector on Android Chrome when available
  experimentalFeatures: { useBarCodeDetectorIfSupported: true },
};

// Scan box scales with the video, so it works on small phones and big screens
const qrboxSize = (width, height) => {
  const size = Math.floor(Math.min(width, height) * 0.7);
  return { width: size, height: size };
};

function friendlyCameraError(err) {
  const name = err?.name || "";
  const message = String(err?.message || err || "");

  if (typeof window !== "undefined" && !window.isSecureContext) {
    return "Camera needs a secure connection. Open this page over HTTPS (or localhost), or upload an image instead.";
  }
  if (name === "NotAllowedError" || /permission|denied/i.test(message)) {
    return "Camera permission was denied. Allow camera access in your browser settings and try again.";
  }
  if (name === "NotFoundError" || /no camera|device not found/i.test(message)) {
    return "No camera was found on this device. You can upload an image instead.";
  }
  if (name === "NotReadableError" || /could not start|in use/i.test(message)) {
    return "The camera is being used by another app. Close it and try again.";
  }
  return "Unable to start the camera. Try again, or upload an image instead.";
}

// Only http(s) links are treated as openable (blocks javascript: and similar)
function getSafeUrl(text) {
  try {
    const url = new URL(text.trim());
    return ["http:", "https:"].includes(url.protocol) ? url.href : null;
  } catch {
    return null;
  }
}

// Clipboard API needs HTTPS, so fall back to the older method when missing
async function copyToClipboard(text) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return;
  }
  const area = document.createElement("textarea");
  area.value = text;
  area.style.position = "fixed";
  area.style.opacity = "0";
  document.body.appendChild(area);
  area.select();
  const ok = document.execCommand("copy");
  area.remove();
  if (!ok) throw new Error("copy failed");
}

function Scanner({ settings, history, addScan, removeScan, clearHistory }) {
  const scannerRef = useRef(null);
  const lastScanRef = useRef({ text: "", time: 0 });

  // Camera callbacks live for a long time, so they read the latest settings here
  const prefsRef = useRef(settings);
  useEffect(() => {
    prefsRef.current = settings;
  }, [settings]);

  const [isScanning, setIsScanning] = useState(false);
  const [isStarting, setIsStarting] = useState(false);
  const [isReading, setIsReading] = useState(false);
  const [facingMode, setFacingMode] = useSyncedState(settings.defaultCamera);

  const [result, setResult] = useState("");
  const [error, setError] = useState("");
  const [copiedKey, setCopiedKey] = useState("");

  const [previewUrl, setPreviewUrl] = useState("");
  const [dragging, setDragging] = useState(false);

  const insecure = typeof window !== "undefined" && !window.isSecureContext;
  const safeUrl = result ? getSafeUrl(result) : null;

  const clearPreview = () => setPreviewUrl("");

  // Stop the camera when leaving the page
  useEffect(() => {
    return () => {
      const scanner = scannerRef.current;
      if (scanner?.isScanning) {
        scanner
          .stop()
          .then(() => scanner.clear())
          .catch(() => {});
      }
    };
  }, []);

  // Free the uploaded image from memory when it changes or the page closes
  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const getScanner = () => {
    if (!scannerRef.current) {
      scannerRef.current = new Html5Qrcode(CAMERA_ELEMENT_ID, scannerConfig);
    }
    return scannerRef.current;
  };

  // STOP CAMERA
  const stopCamera = async () => {
    const scanner = scannerRef.current;
    if (scanner) {
      try {
        if (scanner.isScanning) await scanner.stop();
      } catch (err) {
        console.warn("Camera stop error:", err);
      }
      try {
        scanner.clear();
      } catch {
        /* nothing to clear */
      }
    }
    scannerRef.current = null;
    setIsScanning(false);
  };

  // A QR code was found (camera or image)
  const handleDecoded = (text) => {
    const now = Date.now();
    const last = lastScanRef.current;

    // The camera fires several times for one code, so ignore quick repeats
    if (last.text === text && now - last.time < 2500) return;
    lastScanRef.current = { text, time: now };

    const prefs = prefsRef.current;
    if (prefs.vibrateOnScan) navigator.vibrate?.(120); // buzz on Android
    if (prefs.saveScanHistory) addScan(text);

    setResult(text);
    setCopiedKey("");
    setError("");
  };

  const handleCameraDecoded = (text) => {
    handleDecoded(text);
    if (prefsRef.current.autoStopAfterScan) stopCamera();
  };

  // START CAMERA
  const startCamera = async (facing = facingMode) => {
    if (isStarting) return;

    setError("");
    setResult("");
    setCopiedKey("");
    clearPreview();
    lastScanRef.current = { text: "", time: 0 };
    setIsStarting(true);

    try {
      if (!window.isSecureContext) throw new Error("insecure context");

      await stopCamera();
      const scanner = getScanner();

      const config = { fps: 10, qrbox: qrboxSize, aspectRatio: 1 };
      const onError = () => {}; // fires every frame with no QR, safe to ignore

      try {
        // Rear camera on phones, the normal webcam on laptops
        await scanner.start(
          { facingMode: facing },
          config,
          handleCameraDecoded,
          onError,
        );
      } catch (firstError) {
        // Some browsers reject facingMode, so try the first listed camera
        const cameras = await Html5Qrcode.getCameras();
        if (!cameras?.length) throw firstError;
        await scanner.start(
          cameras[0].id,
          config,
          handleCameraDecoded,
          onError,
        );
      }

      setIsScanning(true);
    } catch (err) {
      console.error("Camera initialization failed:", err);
      setError(friendlyCameraError(err));
      await stopCamera();
    } finally {
      setIsStarting(false);
    }
  };

  // FLIP BETWEEN FRONT AND REAR CAMERA
  const flipCamera = async () => {
    const next = facingMode === "environment" ? "user" : "environment";
    setFacingMode(next);
    if (isScanning) await startCamera(next);
  };

  // SCAN AN UPLOADED IMAGE
  const scanImage = async (file) => {
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Please choose an image file (PNG, JPG, WEBP...).");
      return;
    }

    setError("");
    setResult("");
    setCopiedKey("");
    setIsReading(true);
    lastScanRef.current = { text: "", time: 0 };

    await stopCamera(); // a file scan cannot run while the camera is active

    setPreviewUrl(URL.createObjectURL(file));

    const reader = new Html5Qrcode(FILE_ELEMENT_ID, scannerConfig);
    try {
      const text = await reader.scanFile(file, false);
      handleDecoded(text);
    } catch {
      setError(
        "No QR code found in this image. Try a clearer photo with the whole code visible.",
      );
    } finally {
      try {
        reader.clear();
      } catch {
        /* nothing to clear */
      }
      setIsReading(false);
    }
  };

  const onFileChange = (e) => {
    scanImage(e.target.files?.[0]);
    e.target.value = ""; // lets the same file be picked again
  };

  const onDrop = (e) => {
    e.preventDefault();
    setDragging(false);
    scanImage(e.dataTransfer.files?.[0]);
  };

  const resetAll = async () => {
    await stopCamera();
    setResult("");
    setError("");
    setCopiedKey("");
    clearPreview();
  };

  // COPY (the result or a history item)
  const copyText = async (text, key) => {
    try {
      await copyToClipboard(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(""), 1500);
    } catch {
      setError("Unable to copy the text.");
    }
  };

  const formatTime = (time) =>
    new Date(time).toLocaleString([], {
      dateStyle: "medium",
      timeStyle: "short",
    });

  const showHistory = settings.saveScanHistory && history.length > 0;

  return (
    <div className="space-y-6">
      {/* Camera video styling (kept here so this file works on its own) */}
      <style>{`
        #${CAMERA_ELEMENT_ID} {
          width: 100% !important;
          min-height: 280px;
          border: none !important;
          overflow: hidden;
        }
        #${CAMERA_ELEMENT_ID} video {
          width: 100% !important;
          height: 100% !important;
          object-fit: cover !important;
          border-radius: 12px;
        }
        #${CAMERA_ELEMENT_ID}__scan_region { min-height: 250px; }
        #${CAMERA_ELEMENT_ID}__dashboard { display: none !important; }
      `}</style>

      {/* HEADING */}
      <section>
        <h1 className="text-2xl font-bold text-zinc-100">QR Scanner</h1>

        <p className="text-sm text-zinc-500 mt-2">
          Scan a QR code with your camera or upload an image.
        </p>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
        <div className="space-y-6">
          {/* CAMERA PANEL */}
          <div className={cardClass}>
            <h2 className="font-semibold text-zinc-100">Camera Scanner</h2>

            {/* CAMERA PREVIEW */}
            <div className="relative min-h-[280px] bg-zinc-950 border border-zinc-800 rounded-xl overflow-hidden flex items-center justify-center">
              <div id={CAMERA_ELEMENT_ID} className="w-full" />

              {!isScanning && (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 pointer-events-none">
                  {isStarting ? (
                    <>
                      <LoaderCircle
                        size={40}
                        className="text-zinc-500 animate-spin"
                      />
                      <p className="text-sm text-zinc-500">
                        Starting camera...
                      </p>
                    </>
                  ) : (
                    <>
                      <ScanQrCode size={50} className="text-zinc-600" />
                      <p className="text-sm text-zinc-500">
                        Camera is not active
                      </p>
                    </>
                  )}
                </div>
              )}
            </div>

            {/* CAMERA BUTTONS */}
            <div className="flex gap-3">
              <button
                type="button"
                onClick={isScanning ? stopCamera : () => startCamera()}
                disabled={isStarting}
                className={`flex-1 flex items-center justify-center gap-2 rounded-xl py-3 text-sm font-semibold transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed ${ringClass} ${
                  isScanning
                    ? "bg-red-500/10 text-red-400 border border-red-500/30 hover:bg-red-500/20"
                    : "bg-zinc-700 text-zinc-100 hover:bg-zinc-600"
                }`}
              >
                {isScanning ? (
                  <>
                    <Square size={17} />
                    Stop Camera
                  </>
                ) : (
                  <>
                    <Camera size={18} />
                    Start Camera
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={flipCamera}
                disabled={isStarting}
                title={`Switch to ${
                  facingMode === "environment" ? "front" : "rear"
                } camera`}
                aria-label="Switch camera"
                className={`w-12 flex items-center justify-center rounded-xl border border-zinc-700 bg-zinc-800 text-zinc-300 transition-colors duration-200 hover:bg-zinc-700 hover:text-zinc-100 disabled:opacity-50 disabled:cursor-not-allowed ${ringClass}`}
              >
                <SwitchCamera size={19} />
              </button>
            </div>

            {insecure && (
              <div className="flex items-start gap-2 text-xs text-amber-400">
                <AlertCircle size={16} className="shrink-0 mt-0.5" />
                The camera only works on HTTPS or localhost. Image upload still
                works here.
              </div>
            )}
          </div>

          {/* SCAN HISTORY */}
          {showHistory && (
            <div className={cardClass}>
              <div className="flex items-center justify-between gap-3">
                <h2 className="flex items-center gap-2 font-semibold text-zinc-100">
                  <History size={18} className="text-zinc-400" />
                  Recent Scans
                </h2>

                <button
                  type="button"
                  onClick={clearHistory}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs text-zinc-400 transition-colors duration-200 hover:text-red-400 ${ringClass}`}
                >
                  <Trash2 size={14} />
                  Clear all
                </button>
              </div>

              <ul className="max-h-72 space-y-2 overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {history.map((item) => {
                  const itemUrl = getSafeUrl(item.text);
                  return (
                    <li
                      key={item.id}
                      className="flex items-center gap-2 rounded-xl border border-zinc-800 bg-zinc-950 p-2 pl-3"
                    >
                      <button
                        type="button"
                        onClick={() => {
                          setResult(item.text);
                          setCopiedKey("");
                        }}
                        className={`min-w-0 flex-1 rounded-md text-left ${ringClass}`}
                        title="Show in result"
                      >
                        <p className="truncate text-sm text-zinc-200">
                          {item.text}
                        </p>
                        <p className="text-xs text-zinc-500">
                          {formatTime(item.time)}
                        </p>
                      </button>

                      <button
                        type="button"
                        onClick={() => copyText(item.text, item.id)}
                        aria-label="Copy"
                        className={`rounded-lg p-2 text-zinc-400 transition-colors duration-200 hover:bg-zinc-800 hover:text-zinc-100 ${ringClass}`}
                      >
                        {copiedKey === item.id ? (
                          <CheckCircle size={16} className="text-green-400" />
                        ) : (
                          <Copy size={16} />
                        )}
                      </button>

                      {itemUrl && (
                        <a
                          href={itemUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label="Open link"
                          className={`rounded-lg p-2 text-zinc-400 transition-colors duration-200 hover:bg-zinc-800 hover:text-zinc-100 ${ringClass}`}
                        >
                          <ExternalLink size={16} />
                        </a>
                      )}

                      <button
                        type="button"
                        onClick={() => removeScan(item.id)}
                        aria-label="Delete"
                        className={`rounded-lg p-2 text-zinc-400 transition-colors duration-200 hover:bg-zinc-800 hover:text-red-400 ${ringClass}`}
                      >
                        <X size={16} />
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
        </div>

        <div className="space-y-6">
          {/* UPLOAD PANEL */}
          <div className={cardClass}>
            <h2 className="font-semibold text-zinc-100">Upload Image</h2>

            <label
              htmlFor="qr-upload"
              onDragOver={(e) => {
                e.preventDefault();
                setDragging(true);
              }}
              onDragLeave={() => setDragging(false)}
              onDrop={onDrop}
              className={`relative flex min-h-[150px] cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border border-dashed p-4 text-center transition-colors duration-200 focus-within:ring-2 focus-within:ring-blue-500 ${
                dragging
                  ? "border-blue-500 bg-blue-500/10"
                  : "border-zinc-700 bg-zinc-950 hover:border-zinc-600 hover:bg-zinc-900"
              }`}
            >
              <input
                id="qr-upload"
                type="file"
                accept="image/*"
                onChange={onFileChange}
                className="sr-only"
              />

              {previewUrl ? (
                <div className="relative">
                  <img
                    src={previewUrl}
                    alt="Uploaded QR code"
                    className="max-h-40 max-w-full rounded-lg object-contain"
                  />
                  {isReading && (
                    <div className="absolute inset-0 flex items-center justify-center rounded-lg bg-black/50">
                      <LoaderCircle
                        size={28}
                        className="animate-spin text-white"
                      />
                    </div>
                  )}
                </div>
              ) : isReading ? (
                <LoaderCircle
                  size={30}
                  className="animate-spin text-zinc-500"
                />
              ) : (
                <ImageUp size={32} className="text-zinc-500" />
              )}

              <p className="text-sm text-zinc-300">
                {previewUrl
                  ? "Choose another image"
                  : "Tap to upload a QR image"}
              </p>
              <p className="text-xs text-zinc-600">
                PNG, JPG or WEBP. You can also drag and drop.
              </p>
            </label>
          </div>

          {/* ERROR */}
          {error && (
            <div
              role="alert"
              className="flex items-start gap-2 rounded-xl border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-400"
            >
              <AlertCircle size={17} className="shrink-0 mt-0.5" />
              <span className="flex-1">{error}</span>
              <button
                type="button"
                onClick={() => setError("")}
                aria-label="Dismiss error"
                className="text-red-400/70 hover:text-red-300"
              >
                <X size={16} />
              </button>
            </div>
          )}

          {/* RESULT PANEL */}
          <div className={cardClass}>
            <h2 className="font-semibold text-zinc-100">Scan Result</h2>

            <div className="min-h-[160px] bg-zinc-950 border border-zinc-800 rounded-xl p-4 break-all">
              {result ? (
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-green-400 text-sm">
                    <CheckCircle size={18} />
                    QR Code Detected
                  </div>

                  <p className="text-sm text-zinc-200">{result}</p>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => copyText(result, "result")}
                      className={`inline-flex items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-sm text-zinc-200 transition-colors duration-200 hover:bg-zinc-700 ${ringClass}`}
                    >
                      {copiedKey === "result" ? (
                        <CheckCircle size={16} />
                      ) : (
                        <Copy size={16} />
                      )}
                      {copiedKey === "result" ? "Copied!" : "Copy"}
                    </button>

                    {safeUrl && (
                      <a
                        href={safeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center gap-2 rounded-lg border border-blue-500/30 bg-blue-500/10 px-3 py-2 text-sm text-blue-400 transition-colors duration-200 hover:bg-blue-500/20 ${ringClass}`}
                      >
                        <ExternalLink size={16} />
                        Open link
                      </a>
                    )}

                    <button
                      type="button"
                      onClick={resetAll}
                      className={`inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-zinc-400 transition-colors duration-200 hover:text-zinc-100 ${ringClass}`}
                    >
                      <RotateCcw size={16} />
                      Scan again
                    </button>
                  </div>
                </div>
              ) : (
                <div className="min-h-[128px] flex items-center justify-center text-center text-sm text-zinc-600">
                  Scanned content will appear here.
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Hidden element required by the library when scanning image files */}
      <div id={FILE_ELEMENT_ID} className="hidden" />
    </div>
  );
}

export default Scanner;
