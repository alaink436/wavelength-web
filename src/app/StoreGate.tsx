"use client";

// Gets a phone from the landing page into its store.
//
//   · iPhone inside TikTok, Instagram, Threads or Facebook: a full-screen note on how to open
//     the page in the real browser, because the App Store is blocked in there.
//   · Any other phone: its store opens by itself, once per tab session. Once, so that coming
//     back from the store lands on the page instead of bouncing straight out again.
//   · Desktop: nothing happens.
//
// Visibility comes from the data attributes VISITOR_SCRIPT sets, not from React state.

import { useEffect, useState } from "react";

import { APP_STORE_URL, PLAY_STORE_URL } from "@/lib/visitor";

const SENT_KEY = "basalt-store-opened";

/** Long enough for the pageview ping to leave and the page to show whose store is opening. */
const STORE_DELAY_MS = 500;

async function copy(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // In-app browsers may withhold the clipboard API; the old command still works in many.
    const field = document.createElement("textarea");
    field.value = text;
    field.style.position = "fixed";
    field.style.opacity = "0";
    document.body.appendChild(field);
    field.select();
    const ok = document.execCommand("copy");
    field.remove();
    return ok;
  }
}

export function StoreGate() {
  const [copied, setCopied] = useState<"idle" | "done" | "failed">("idle");

  useEffect(() => {
    const { os, trapped } = document.documentElement.dataset;
    if (trapped || (os !== "ios" && os !== "android")) return;
    try {
      if (sessionStorage.getItem(SENT_KEY)) return;
    } catch {
      return; // Without storage "once" cannot be kept, and a loop is worse than a tap.
    }
    const timer = setTimeout(() => {
      try {
        sessionStorage.setItem(SENT_KEY, "1");
      } catch {
        return;
      }
      window.location.href = os === "ios" ? APP_STORE_URL : PLAY_STORE_URL;
    }, STORE_DELAY_MS);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="open-in-browser"
      className="store-gate fixed inset-0 z-50 flex-col overflow-y-auto bg-[var(--ink)] px-6 pb-8 pt-4 text-[var(--paper)]"
    >
      {/* Points at the ••• both apps keep in the top right corner. */}
      <svg
        aria-hidden
        viewBox="0 0 120 120"
        className="store-gate-arrow mr-1 size-[clamp(84px,17vh,132px)] flex-none self-end fill-none stroke-current"
        strokeWidth={8}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M14 108C62 104 98 74 102 16" />
        <path d="M78 36L102 14L116 44" />
      </svg>

      <h2
        id="open-in-browser"
        className="mt-2 text-[clamp(38px,11.5vw,56px)] font-extrabold leading-[1.02] tracking-[-0.038em]"
      >
        open this in your browser.
      </h2>

      <ol className="mt-8 flex flex-col gap-5 text-[clamp(20px,5.8vw,26px)] font-bold leading-[1.25] tracking-[-0.02em]">
        <li className="flex items-center gap-4">
          <Step n={1} />
          <span>
            tap{" "}
            <span className="mx-1 inline-flex items-center rounded-full bg-[var(--paper)] px-3 py-1.5 align-middle">
              <span className="sr-only">the three dots</span>
              <svg aria-hidden viewBox="0 0 28 8" className="h-2 w-7 fill-[var(--ink)]">
                <circle cx="4" cy="4" r="3.4" />
                <circle cx="14" cy="4" r="3.4" />
                <circle cx="24" cy="4" r="3.4" />
              </svg>
            </span>{" "}
            at the top right
          </span>
        </li>
        <li className="flex items-center gap-4">
          <Step n={2} />
          <span>
            tap “open in <span className="only-meta">external </span>browser”
          </span>
        </li>
        <li className="flex items-center gap-4">
          <Step n={3} />
          <span>the App&nbsp;Store opens. get basalt.</span>
        </li>
      </ol>

      <div className="mt-auto pt-10">
        <button
          type="button"
          onClick={async () =>
            setCopied((await copy(window.location.origin)) ? "done" : "failed")
          }
          className="h-14 w-full rounded-full bg-[var(--paper)] text-[17px] font-bold text-[var(--ink)] active:opacity-80"
        >
          <span aria-live="polite">
            {copied === "done"
              ? "copied. paste it in Safari"
              : copied === "failed"
                ? "type onwavelength.space in Safari"
                : "or copy the link"}
          </span>
        </button>
      </div>
    </div>
  );
}

function Step({ n }: { n: number }) {
  return (
    <span
      aria-hidden
      className="flex size-10 flex-none items-center justify-center rounded-full border-2 border-current text-[18px]"
    >
      {n}
    </span>
  );
}
