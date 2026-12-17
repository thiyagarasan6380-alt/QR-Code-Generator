import { useState } from "react";
import {
  Bug,
  Lightbulb,
  MessageCircle,
  Send,
  Copy,
  CheckCircle,
} from "lucide-react";

// Feedback is sent through the visitor's own email app, so no server is needed
const CONTACT_EMAIL = "tyagoo6380@gmail.com";
const MIN_LENGTH = 10;

const FEEDBACK_TYPES = [
  { value: "Bug report", icon: Bug },
  { value: "Feature idea", icon: Lightbulb },
  { value: "Other", icon: MessageCircle },
];

const ringClass =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500";

export default function Feedback() {
  const [type, setType] = useState("Bug report");
  const [message, setMessage] = useState("");
  const [includeInfo, setIncludeInfo] = useState(true);
  const [status, setStatus] = useState(""); // "", "opened", "copied", "failed"

  const trimmed = message.trim();
  const isValid = trimmed.length >= MIN_LENGTH;

  const buildEmail = () => {
    const subject = `[QR Studio] ${type}`;
    let body = trimmed;
    if (includeInfo) {
      body += `\n\n---\nApp: QR Studio 1.0.0\nBrowser: ${navigator.userAgent}`;
    }
    return { subject, body };
  };

  const handleSend = (e) => {
    e.preventDefault();
    if (!isValid) return;

    const { subject, body } = buildEmail();
    window.location.assign(
      `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
        subject,
      )}&body=${encodeURIComponent(body)}`,
    );
    setStatus("opened");
  };

  // For people without an email app set up on their device
  const handleCopy = async () => {
    if (!isValid) return;

    const { subject, body } = buildEmail();
    try {
      await navigator.clipboard.writeText(
        `To: ${CONTACT_EMAIL}\nSubject: ${subject}\n\n${body}`,
      );
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  };

  return (
    <div className="mx-auto max-w-2xl space-y-6 text-zinc-100">
      <div>
        <h1 className="text-2xl font-bold">Feedback</h1>
        <p className="mt-2 text-sm text-zinc-500">
          Report a problem or share an idea to make QR Studio better.
        </p>
      </div>

      <form
        onSubmit={handleSend}
        className="space-y-6 rounded-2xl border border-zinc-800 bg-zinc-900 p-5 sm:p-6"
      >
        {/* TYPE */}
        <fieldset>
          <legend className="mb-2 text-sm font-medium text-zinc-300">
            What is this about?
          </legend>

          <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
            {FEEDBACK_TYPES.map(({ value, icon: Icon }) => (
              <button
                key={value}
                type="button"
                aria-pressed={type === value}
                onClick={() => setType(value)}
                className={`flex items-center justify-center gap-2 rounded-xl border p-3 text-sm transition-colors duration-200 ${ringClass} ${
                  type === value
                    ? "border-blue-500 bg-blue-500/10 text-blue-400"
                    : "border-zinc-800 text-zinc-400 hover:bg-zinc-800 hover:text-zinc-200"
                }`}
              >
                <Icon size={17} />
                {value}
              </button>
            ))}
          </div>
        </fieldset>

        {/* MESSAGE */}
        <div>
          <div className="mb-2 flex items-center justify-between">
            <label
              htmlFor="feedback-message"
              className="text-sm font-medium text-zinc-300"
            >
              Your message
            </label>
            <span className="text-xs tabular-nums text-zinc-500">
              {trimmed.length} characters
            </span>
          </div>

          <textarea
            id="feedback-message"
            rows={6}
            value={message}
            onChange={(e) => {
              setMessage(e.target.value);
              setStatus("");
            }}
            placeholder={
              type === "Bug report"
                ? "What happened, and what did you expect to happen?"
                : "Tell us what you have in mind..."
            }
            className="w-full resize-y rounded-xl border border-zinc-800 bg-zinc-950 px-4 py-3 text-sm text-zinc-100 outline-none transition placeholder:text-zinc-600 hover:border-zinc-700 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
          />

          {!isValid && trimmed.length > 0 && (
            <p className="mt-2 text-xs text-amber-400">
              Please write at least {MIN_LENGTH} characters.
            </p>
          )}
        </div>

        {/* DEVICE INFO */}
        <label className="flex cursor-pointer items-start gap-3 text-sm text-zinc-400">
          <input
            type="checkbox"
            checked={includeInfo}
            onChange={(e) => setIncludeInfo(e.target.checked)}
            className="mt-0.5 h-4 w-4 cursor-pointer accent-blue-500"
          />
          <span>
            Include browser information
            <span className="block text-xs text-zinc-500">
              Helps with fixing bugs. No personal data is added.
            </span>
          </span>
        </label>

        {/* ACTIONS */}
        <div className="flex flex-col gap-3 sm:flex-row">
          <button
            type="submit"
            disabled={!isValid}
            className={`inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-zinc-100 px-4 py-3 text-sm font-semibold text-zinc-900 transition-colors duration-200 hover:bg-zinc-300 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-zinc-100 ${ringClass}`}
          >
            <Send size={17} />
            Send by email
          </button>

          <button
            type="button"
            onClick={handleCopy}
            disabled={!isValid}
            className={`inline-flex items-center justify-center gap-2 rounded-xl border border-zinc-700 bg-zinc-800 px-4 py-3 text-sm font-semibold text-zinc-100 transition-colors duration-200 hover:bg-zinc-700 disabled:cursor-not-allowed disabled:opacity-40 ${ringClass}`}
          >
            {status === "copied" ? (
              <CheckCircle size={17} />
            ) : (
              <Copy size={17} />
            )}
            {status === "copied" ? "Copied!" : "Copy message"}
          </button>
        </div>

        {/* STATUS */}
        <div aria-live="polite" className="min-h-5 text-xs">
          {status === "opened" && (
            <p className="text-zinc-400">
              Your email app should open with the message ready. If nothing
              happens, use Copy message and send it to{" "}
              <span className="text-zinc-200">{CONTACT_EMAIL}</span>.
            </p>
          )}
          {status === "copied" && (
            <p className="text-green-400">
              Copied. Paste it into an email to {CONTACT_EMAIL}.
            </p>
          )}
          {status === "failed" && (
            <p className="text-red-400">
              Could not copy automatically. Please write to {CONTACT_EMAIL}.
            </p>
          )}
        </div>
      </form>
    </div>
  );
}
