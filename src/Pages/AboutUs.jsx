import { useState } from "react";
import {
  Mail,
  QrCode,
  ScanLine,
  Download,
  ShieldCheck,
  Code,
  ArrowUpRight,
  Flame,
  Palette,
  SlidersHorizontal,
  MessageSquare,
} from "lucide-react";

/* Brand icons drawn here, because newer lucide-react versions removed them */
function BrandIcon({ size = 19, className, children }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {children}
    </svg>
  );
}

function GithubIcon(props) {
  return (
    <BrandIcon {...props}>
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </BrandIcon>
  );
}

function LinkedinIcon(props) {
  return (
    <BrandIcon {...props}>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </BrandIcon>
  );
}

function InstagramIcon(props) {
  return (
    <BrandIcon {...props}>
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </BrandIcon>
  );
}

const socialLinks = [
  {
    name: "GitHub",
    username: "thiyagarasan6380-alt",
    href: "https://github.com/thiyagarasan6380-alt",
    icon: GithubIcon,
  },
  {
    name: "LinkedIn",
    username: "THIYAGARASAN",
    href: "https://linkedin.com/in/THIYAGARASAN",
    icon: LinkedinIcon,
  },
  {
    name: "Instagram",
    username: "@thiyagu_638",
    href: "https://instagram.com/thiyagu_638",
    icon: InstagramIcon,
  },
  {
    name: "Email",
    username: "tyagoo6380@gmail.com",
    href: "mailto:tyagoo6380@gmail.com",
    icon: Mail,
  },
];

const features = [
  {
    icon: QrCode,
    title: "QR Code Generator",
    description:
      "Create QR codes for links, text, Wi-Fi networks, email addresses and phone numbers.",
  },
  {
    icon: Palette,
    title: "Custom Design",
    description:
      "Pick your own colors, size and error correction. You get a warning if the colors are hard to scan.",
  },
  {
    icon: Download,
    title: "Easy Export",
    description:
      "Download your QR codes as sharp SVG or PNG images and use them anywhere.",
  },
  {
    icon: ScanLine,
    title: "Camera & Image Scanner",
    description:
      "Scan with your phone or laptop camera, or upload a photo or screenshot to read the code.",
  },
  {
    icon: SlidersHorizontal,
    title: "Your Preferences",
    description:
      "Choose a theme, set your QR defaults and keep a history of recent scans.",
  },
  {
    icon: ShieldCheck,
    title: "Privacy Focused",
    description:
      "No account required. Your QR content is never uploaded to a server by this application.",
  },
];

const techStack = [
  "React",
  "JavaScript",
  "Tailwind CSS",
  "Vite",
  "qrcode.react",
  "html5-qrcode",
];

const ringClass =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500";

// Shows the profile photo, or the initials when the image file is missing
function Avatar() {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label="T--Yagoo"
        className="grid h-32 w-32 place-items-center rounded-full border-2 border-zinc-700 bg-zinc-800 text-3xl font-bold text-zinc-300"
      >
        TY
      </div>
    );
  }

  return (
    <img
      src={`${import.meta.env.BASE_URL}profile.png`}
      alt="T--Yagoo"
      onError={() => setFailed(true)}
      className="h-32 w-32 rounded-full border-2 border-zinc-700 object-cover"
    />
  );
}

export default function AboutUs({ onNavigate = () => {} }) {
  return (
    <div className="mx-auto w-full max-w-6xl space-y-8 pb-10 text-zinc-100">
      {/* Header */}
      <div>
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-zinc-500">
          Discover the application
        </p>
        <h1 className="text-3xl font-semibold tracking-tight">About Us</h1>
        <p className="mt-2 text-sm text-zinc-400">
          Get to know the application and the person behind it.
        </p>
      </div>

      {/* Hero */}
      <section className="relative overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900 p-5 sm:p-10">
        <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-zinc-700/10 blur-3xl" />

        <div className="relative max-w-2xl">
          <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-zinc-700 bg-zinc-800">
            <QrCode size={25} />
          </div>

          <p className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-zinc-500">
            QR Code Generator & Scanner
          </p>

          <h2 className="text-3xl font-bold tracking-tight sm:text-5xl">
            Create. <span className="text-zinc-500">Scan.</span>
            <br />
            Simplify.
          </h2>

          <p className="mt-5 max-w-xl text-sm leading-7 text-zinc-400 sm:text-base">
            A simple and convenient workspace to generate, customize, scan and
            download QR codes. Everything you need, in one place.
          </p>

          {/* Quick actions */}
          <div className="mt-7 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onNavigate("Home")}
              className={`inline-flex items-center gap-2 rounded-xl bg-zinc-100 px-4 py-2.5 text-sm font-semibold text-zinc-900 transition-colors duration-200 hover:bg-zinc-300 ${ringClass}`}
            >
              <QrCode size={17} />
              Create a QR code
            </button>

            <button
              type="button"
              onClick={() => onNavigate("Scanner")}
              className={`inline-flex items-center gap-2 rounded-xl border border-zinc-700 bg-zinc-800 px-4 py-2.5 text-sm font-semibold text-zinc-100 transition-colors duration-200 hover:bg-zinc-700 ${ringClass}`}
            >
              <ScanLine size={17} />
              Scan a QR code
            </button>
          </div>
        </div>
      </section>

      {/* Application overview */}
      <section className="space-y-4">
        <div>
          <h2 className="text-lg font-semibold">What is this application?</h2>
          <p className="mt-2 max-w-3xl text-sm leading-7 text-zinc-400">
            This QR Code Generator is designed to make creating and scanning QR
            codes simple. Generate QR codes with your preferred colors and
            dimensions, scan existing codes using your camera or an image, and
            download your creations for everyday use.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="rounded-xl border border-zinc-800 bg-zinc-900/70 p-5 transition-colors hover:border-zinc-700"
              >
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-zinc-800 text-zinc-200">
                  <Icon size={20} />
                </div>

                <h3 className="font-medium">{feature.title}</h3>
                <p className="mt-2 text-sm leading-6 text-zinc-400">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Developer profile */}
      <section className="overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900">
        <div className="border-b border-zinc-800 px-5 py-5 sm:px-6">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500">
            Behind the project
          </p>
          <h2 className="mt-1 text-xl font-semibold">Developer Profile</h2>
        </div>

        <div className="flex flex-col items-center gap-7 p-5 text-center sm:flex-row sm:items-center sm:p-8 sm:text-left">
          <div className="shrink-0">
            <Avatar />
          </div>

          <div className="min-w-0 flex-1 text-left">
            <div className="text-center sm:text-left">
              <h3 className="text-2xl font-bold">T--Yagoo</h3>
              <p className="mt-1 text-sm text-zinc-500">
                @thiyagarasan6380-alt
              </p>

              <p className="mt-4 max-w-xl text-sm leading-7 text-zinc-400">
                Curious about everything. Interested in learning, experimenting
                with ideas, and building things that are useful.
              </p>
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {socialLinks.map((social) => {
                const Icon = social.icon;

                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${social.name}: ${social.username}`}
                    className={`group flex min-w-0 items-center gap-3 rounded-lg border border-zinc-800 bg-zinc-950/60 p-3 transition-colors hover:border-zinc-600 hover:bg-zinc-800 ${ringClass}`}
                  >
                    <Icon size={19} className="shrink-0 text-zinc-300" />

                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium">{social.name}</p>
                      <p className="truncate text-xs text-zinc-500">
                        {social.username}
                      </p>
                    </div>

                    <ArrowUpRight
                      size={16}
                      className="shrink-0 text-zinc-600 transition-colors group-hover:text-zinc-200"
                    />
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Technology */}
      <section className="rounded-2xl border border-zinc-800 bg-zinc-900 p-5 sm:p-6">
        <div className="flex items-center gap-3">
          <Code size={21} className="text-zinc-300" />
          <h2 className="text-lg font-semibold">Built With</h2>
        </div>

        <p className="mt-2 text-sm text-zinc-400">
          Technologies used to build this application.
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {techStack.map((tech) => (
            <span
              key={tech}
              className="rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-xs font-medium text-zinc-300"
            >
              {tech}
            </span>
          ))}
        </div>
      </section>

      {/* Privacy */}
      <section className="flex gap-4 rounded-xl border border-zinc-800 bg-zinc-900/60 p-5">
        <ShieldCheck className="mt-1 shrink-0 text-zinc-400" size={22} />
        <div>
          <h3 className="font-medium">Your privacy matters</h3>
          <p className="mt-2 text-sm leading-6 text-zinc-400">
            This application does not require an account or send your QR content
            to a server. Your settings and recent scans are saved only in this
            browser, and you can clear them anytime in Settings. Camera access
            is needed only when you use the scanner, and you can control it
            through your browser or device settings.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="flex flex-col items-center justify-center gap-3 border-t border-zinc-800 pt-6 text-center">
        <button
          type="button"
          onClick={() => onNavigate("Feedback")}
          className={`inline-flex items-center gap-2 rounded-lg border border-zinc-800 px-4 py-2 text-sm text-zinc-300 transition-colors duration-200 hover:bg-zinc-800 ${ringClass}`}
        >
          <MessageSquare size={16} />
          Found a bug or have an idea? Send feedback
        </button>

        <p className="flex items-center gap-2 text-sm text-zinc-500">
          Made with <Flame size={14} className="text-orange-500" /> by T--Yagoo
        </p>
        <p className="text-xs text-zinc-600">
          QR Code Generator · Create. Scan. Simplify. · Version 1.0.0
        </p>
      </footer>
    </div>
  );
}
