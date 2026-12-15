import { useEffect, useId, useState } from "react";
import QRCode from "qrcode";

/* ------------------------------------------------------------------ */
/* 1. CONFIG - change things here, the whole page follows              */
/* ------------------------------------------------------------------ */

// Every color/class used on the page lives here (one place to restyle).
const ui = {
  page: "min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8",
  card: "rounded-xl border border-slate-700 bg-slate-900 p-4",
  input:
    "w-full rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 text-slate-100 placeholder:text-slate-500",
  label: "mb-1 block text-sm font-medium text-slate-300",
  heading: "mb-3 text-lg font-semibold text-white",
  accentText: "text-blue-500",
  // Tab/arrow-key focus ring, reused on every interactive element
  focus:
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400",
  choice: "border-slate-700 bg-slate-800 text-slate-300 hover:bg-slate-700",
  choiceActive: "border-blue-500 bg-blue-500/15 text-white",
  button:
    "rounded-lg bg-blue-500 px-4 py-2 font-medium text-white hover:bg-blue-400 disabled:cursor-not-allowed disabled:opacity-40",
};

const DEFAULTS = { foreground: "#000000", background: "#ffffff", size: 512 };
const SIZES = [128, 256, 512, 1024];
const MARGIN = 2; // quiet zone (modules)

// Each QR type: its input fields and how the fields become the QR text.
// To add a type, add one entry here - nothing else needs to change.
const QR_TYPES = [
  {
    id: "url",
    label: "Website URL",
    fields: [
      {
        name: "url",
        label: "Website address",
        type: "url",
        placeholder: "https://example.com",
      },
    ],
    build: (v) =>
      /^https?:\/\//i.test(v.url) ? v.url : v.url && `https://${v.url}`,
  },
  {
    id: "text",
    label: "Plain text",
    fields: [
      {
        name: "text",
        label: "Text",
        type: "textarea",
        placeholder: "Type anything...",
      },
    ],
    build: (v) => v.text,
  },
  {
    id: "email",
    label: "Email",
    fields: [
      {
        name: "to",
        label: "Email address",
        type: "email",
        placeholder: "name@example.com",
      },
      { name: "subject", label: "Subject (optional)", type: "text" },
      { name: "body", label: "Message (optional)", type: "textarea" },
    ],
    build: (v) =>
      v.to &&
      `mailto:${v.to}?subject=${encodeURIComponent(v.subject || "")}&body=${encodeURIComponent(v.body || "")}`,
  },
  {
    id: "phone",
    label: "Phone call",
    fields: [
      {
        name: "phone",
        label: "Phone number",
        type: "tel",
        placeholder: "+91 98765 43210",
      },
    ],
    build: (v) => v.phone && `tel:${v.phone.replace(/\s/g, "")}`,
  },
  {
    id: "sms",
    label: "SMS",
    fields: [
      { name: "phone", label: "Phone number", type: "tel" },
      { name: "message", label: "Message", type: "textarea" },
    ],
    build: (v) =>
      v.phone && `SMSTO:${v.phone.replace(/\s/g, "")}:${v.message || ""}`,
  },
  {
    id: "wifi",
    label: "Wi-Fi",
    fields: [
      { name: "ssid", label: "Network name (SSID)", type: "text" },
      { name: "password", label: "Password", type: "text" },
      {
        name: "security",
        label: "Security",
        type: "select",
        options: [
          { value: "WPA", label: "WPA/WPA2/WPA3" },
          { value: "WEP", label: "WEP" },
          { value: "nopass", label: "None" },
        ],
      },
    ],
    build: (v) => {
      if (!v.ssid) return "";
      const esc = (s = "") => s.replace(/([\\;,:"])/g, "\\$1");
      const security = v.security || "WPA";
      return `WIFI:T:${security};S:${esc(v.ssid)};P:${esc(v.password)};;`;
    },
  },
];

/* ------------------------------------------------------------------ */
/* 2. HELPERS                                                          */
/* ------------------------------------------------------------------ */

const qrOptions = ({ foreground, background }) => ({
  margin: MARGIN,
  errorCorrectionLevel: "M",
  color: { dark: foreground, light: background },
});

function download(href, filename) {
  const a = document.createElement("a");
  a.href = href;
  a.download = filename;
  a.click();
}

// WCAG relative luminance -> contrast ratio (QR needs dark-on-light or vice versa)
function contrastRatio(hexA, hexB) {
  const lum = (hex) => {
    const [r, g, b] = [1, 3, 5].map((i) => {
      const c = parseInt(hex.slice(i, i + 2), 16) / 255;
      return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  const [hi, lo] = [lum(hexA), lum(hexB)].sort((a, b) => b - a);
  return (hi + 0.05) / (lo + 0.05);
}

/* ------------------------------------------------------------------ */
/* 3. SMALL REUSABLE PIECES                                            */
/* ------------------------------------------------------------------ */

// Radio group = Tab enters the group, Arrow keys move between options (native).
function ChoiceGroup({
  legend,
  name,
  options,
  value,
  onChange,
  columns = "grid-cols-1",
}) {
  return (
    <fieldset>
      <legend className={ui.heading}>{legend}</legend>
      <div className={`grid gap-2 ${columns}`}>
        {options.map((o) => (
          <label key={o.value} className="block">
            <input
              type="radio"
              name={name}
              value={o.value}
              checked={value === o.value}
              onChange={() => onChange(o.value)}
              className="peer sr-only"
            />
            <span
              className={`block cursor-pointer rounded-lg border px-3 py-2 text-sm peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-blue-400 ${
                value === o.value ? ui.choiceActive : ui.choice
              }`}
            >
              {o.label}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

function ColorField({ label, value, onChange }) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className={ui.label}>
        {label}
      </label>
      <div className="flex items-center gap-2">
        <input
          id={id}
          type="color"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={`h-10 w-12 cursor-pointer rounded border border-slate-700 bg-transparent ${ui.focus}`}
        />
        <input
          type="text"
          aria-label={`${label} hex code`}
          value={value}
          maxLength={7}
          onChange={(e) =>
            /^#[0-9a-fA-F]{0,6}$/.test(e.target.value) &&
            onChange(e.target.value)
          }
          className={`${ui.input} font-mono ${ui.focus}`}
        />
      </div>
    </div>
  );
}

function TypeFields({ fields, values, onChange }) {
  const baseId = useId();
  return (
    <div className="space-y-4">
      {fields.map((f) => {
        const id = `${baseId}-${f.name}`;
        const common = {
          id,
          value:
            values[f.name] ?? (f.type === "select" ? f.options[0].value : ""),
          onChange: (e) => onChange(f.name, e.target.value),
          className: `${ui.input} ${ui.focus}`,
        };
        return (
          <div key={f.name}>
            <label htmlFor={id} className={ui.label}>
              {f.label}
            </label>
            {f.type === "textarea" ? (
              <textarea rows={3} placeholder={f.placeholder} {...common} />
            ) : f.type === "select" ? (
              <select {...common}>
                {f.options.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            ) : (
              <input type={f.type} placeholder={f.placeholder} {...common} />
            )}
          </div>
        );
      })}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 4. PAGE                                                             */
/* ------------------------------------------------------------------ */

function Home() {
  const [typeId, setTypeId] = useState(QR_TYPES[0].id);
  const [values, setValues] = useState({}); // keyed by type id, so switching type keeps what you typed
  const [foreground, setForeground] = useState(DEFAULTS.foreground);
  const [background, setBackground] = useState(DEFAULTS.background);
  const [size, setSize] = useState(DEFAULTS.size);
  const [svg, setSvg] = useState("");
  const [error, setError] = useState("");

  const type = QR_TYPES.find((t) => t.id === typeId);
  const typeValues = values[typeId] ?? {};
  const content = type.build(typeValues) || "";
  const lowContrast = contrastRatio(foreground, background) < 3;

  const setField = (name, val) =>
    setValues((prev) => ({
      ...prev,
      [typeId]: { ...prev[typeId], [name]: val },
    }));

  // Re-render the preview whenever the content or colors change
  useEffect(() => {
    let cancelled = false;
    if (!content) {
      Promise.resolve().then(() => {
        if (!cancelled) {
          setSvg("");
          setError("");
        }
      });
      return () => {
        cancelled = true;
      };
    }
    QRCode.toString(content, {
      ...qrOptions({ foreground, background }),
      type: "svg",
    })
      .then((out) => {
        if (cancelled) return;
        setSvg(out);
        setError("");
      })
      .catch(() => {
        if (cancelled) return;
        setSvg("");
        setError("This content is too long to fit in a QR code.");
      });
    return () => {
      cancelled = true;
    };
  }, [content, foreground, background]);

  const fileName = `qr-${typeId}-${size}px`;

  const downloadPng = async () => {
    const url = await QRCode.toDataURL(content, {
      ...qrOptions({ foreground, background }),
      width: size,
    });
    download(url, `${fileName}.png`);
  };

  const downloadSvg = async () => {
    const out = await QRCode.toString(content, {
      ...qrOptions({ foreground, background }),
      type: "svg",
      width: size,
    });
    const url = URL.createObjectURL(new Blob([out], { type: "image/svg+xml" }));
    download(url, `${fileName}.svg`);
    URL.revokeObjectURL(url);
  };

  return (
    <div className={ui.page}>
      <header className="mb-6 text-center">
        <h1 className="text-4xl font-bold text-white">
          QR <span className={ui.accentText}>Studio</span>
        </h1>
        <p className="mt-1 text-slate-400">
          Create, customize and download QR codes.
        </p>
      </header>

      <main className="mx-auto grid max-w-6xl gap-4 lg:grid-cols-[14rem_1fr] xl:grid-cols-[14rem_1fr_20rem]">
        {/* LEFT: QR type */}
        <section aria-label="QR type" className={`${ui.card} lg:self-start`}>
          <ChoiceGroup
            legend="QR type"
            name="qr-type"
            options={QR_TYPES.map((t) => ({ value: t.id, label: t.label }))}
            value={typeId}
            onChange={setTypeId}
          />
        </section>

        {/* MIDDLE: content + customization */}
        <section aria-label="QR content and style" className="space-y-4">
          <div className={ui.card}>
            <h2 className={ui.heading}>Content</h2>
            <TypeFields
              key={typeId}
              fields={type.fields}
              values={typeValues}
              onChange={setField}
            />
          </div>

          <div className={ui.card}>
            <h2 className={ui.heading}>Customize</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <ColorField
                label="Foreground color"
                value={foreground}
                onChange={setForeground}
              />
              <ColorField
                label="Background color"
                value={background}
                onChange={setBackground}
              />
            </div>
            {lowContrast && (
              <p role="alert" className="mt-3 text-sm text-amber-400">
                Low contrast: this QR code may not scan reliably. Use a darker
                foreground on a lighter background.
              </p>
            )}
            <div className="mt-5">
              <ChoiceGroup
                legend="Size (pixels)"
                name="qr-size"
                columns="grid-cols-2 sm:grid-cols-4"
                options={SIZES.map((s) => ({ value: s, label: `${s} × ${s}` }))}
                value={size}
                onChange={setSize}
              />
            </div>
          </div>
        </section>

        {/* RIGHT: preview + downloads */}
        <section
          aria-label="Preview and download"
          className={`${ui.card} lg:col-span-2 xl:col-span-1 xl:self-start`}
        >
          <h2 className={ui.heading}>Preview</h2>
          <div
            className="mx-auto flex aspect-square w-full max-w-xs items-center justify-center overflow-hidden rounded-lg border border-slate-700"
            style={{ background }}
          >
            {svg ? (
              <div
                role="img"
                aria-label={`QR code for: ${content}`}
                className="h-full w-full [&>svg]:h-full [&>svg]:w-full"
                dangerouslySetInnerHTML={{ __html: svg }}
              />
            ) : (
              <p className="px-4 text-center text-sm text-slate-500">
                {error || "Fill in the content to see your QR code here."}
              </p>
            )}
          </div>

          <h3 className="mt-4 mb-2 text-sm font-medium text-slate-300">
            Download ({size} × {size}px)
          </h3>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              disabled={!svg}
              onClick={downloadPng}
              className={`${ui.button} ${ui.focus}`}
            >
              PNG
            </button>
            <button
              type="button"
              disabled={!svg}
              onClick={downloadSvg}
              className={`${ui.button} ${ui.focus}`}
            >
              SVG
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}

export default Home;
