"use client";

// Basalt - Follow Through, marketing page for the dedicated domain.
//
// One screen since 2026-08-16. Everything that matters is in view when the page loads, and
// there is nothing below the fold to go looking for. The only thing this page has to
// accomplish is getting a phone into the App Store — the store listing is where someone who
// wants the full account goes, and it is one tap away.
//
// ⚠️ Fits rather than clips. The height is 100dvh and the content is sized to sit inside it, so
// on any ordinary phone or laptop there is simply nothing to scroll. What it deliberately does
// NOT do is set overflow:hidden on the page — on a landscape phone or a 500px-tall window that
// would cut the legal links off the bottom with no way to reach them. Below the point where the
// content physically cannot fit, it scrolls. "No scrollbar" is the goal; "unreachable content"
// is not an acceptable way to get there.
//
// Type is sized off min(vw, vh), not vw alone: a 1280x720 laptop has plenty of width and very
// little height, and headline sizes chosen on width alone are exactly what pushes the button
// off the bottom of a screen like that.
//
// ⚠️ Jeder Satz hier ist aus der freigegebenen englischen Store-Beschreibung belegbar,
// AI-Brain/Projects/Basalt/ASC-LISTING.md. Nichts wird versprochen, was der ausgelieferte
// Build nicht tut. Die Belege, Satz fuer Satz:
//   · "consistency is programmable." ist die These der Seite, keine Funktionszusage: was der
//     Nutzer programmiert, sind die Anzahl pro Woche, der Ort an dem sie zaehlt, das Ende der
//     Routine und die Apps, die dafuer zugehen. Alle vier stehen in der Beschreibung.
//   · "how many times a week" → "run several at once, each with its own weekly frequency"
//   · "where it counts" ist woertlich der Titel des Orts-Screens in der App
//     (routine-places.tsx, Stack.Screen-Option), und der Screen liegt seit Build 14 im Binary.
//   · "tick it off from the home screen" → "check in from the home screen, without opening
//     anything"
//   · "free. the app shutting is the paid upgrade." → "routines, check-ins, the widget, the
//     plan and sharing are free and stay free. the shutting part is the paid upgrade."
//   · die Vertrauenszeile steht wortgleich unter "quiet on purpose".
//
// ⚠️ Die Positionierungsregel aus ASC-LISTING.md gilt hier mit: Digital Wellbeing und
// Gewohnheiten, das Zumachen von Apps bleibt EIN Nebensatz und wird nie zum Kern. Deshalb
// steht es in der Zeile unter dem Knopf und nicht in der Ueberschrift.
//
// Look: design v3 (2026-08-04), the app's own — Figtree, ink #111111 on white, no accent
// colour.
//
// ── Der Umbau vom 2026-08-26 ─────────────────────────────────────────────────────────────
// Bis dahin stand hier eine Seite ohne ein einziges Bild der App, unter einer Wortwand, mit
// den ersten zwei Absaetzen der Store-Beschreibung als Text und drei rohen <ul>-Punkten
// darunter. Das las sich als eingefuegtes Listing, nicht als Seite. Vier Aenderungen:
//
//   · Das Geraet. Seit 2026-12-28 ersetzt durch den Turm aus dem App-Icon (Alain).
//   · Der Grund. Die Wortwand ist raus, siehe shader-ground.tsx.
//   · Die Copy neu geschrieben statt aus dem Listing kopiert, und kuerzer, damit das Geraet
//     den Platz bekommt.
//   · Zwei Spalten ab lg. Vorher stand eine 720px-Spalte links in einem 1440px-Fenster und die
//     rechte Haelfte war leer; das las sich als Layout, das nie fertig wurde.

import Image from "next/image";
import { motion } from "framer-motion";

import { APP_STORE_URL, PLAY_STORE_URL } from "@/lib/visitor";

import { ShaderGround } from "./shader-ground";
import { StoreGate } from "./StoreGate";

const ease = [0.16, 1, 0.3, 1] as [number, number, number, number];

const fadeUp = {
  hidden: { opacity: 0, y: 14 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.07, duration: 0.6, ease },
  }),
};

const APPLE_MARK =
  "M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701";
const PRIVACY_URL = "https://getklar.org/basalt/privacy";
const TERMS_URL = "https://getklar.org/basalt/terms";
const CONTACT = "support@getklar.org";

/** Aus "quiet on purpose" in der Store-Beschreibung: "no feed, no profile, no points, no
 *  leaderboard, nothing to scroll". Drei davon, nicht fuenf — bei 393px passen vier Absagen
 *  nicht auf eine Zeile, und umgebrochen kostet die Zeile 44px, die dem Geraet fehlen.
 *  "no leaderboard" faellt zuerst, weil "no points" dasselbe schon sagt. */
const QUIET = ["no feed", "no points", "nothing to scroll"];

export default function Home() {
  return (
    <>
      <StoreGate />
      <ShaderGround />
      <main className="relative z-10 flex min-h-[100dvh] flex-col px-5 py-6 text-[var(--ink)] sm:px-8 sm:py-8">
        <div className="mx-auto flex w-full max-w-[720px] flex-1 flex-col lg:max-w-[1180px]">
          {/* ── Masthead */}
          <motion.div
            initial="hidden"
            animate="visible"
            custom={0}
            variants={fadeUp}
            className="flex items-center justify-center gap-3.5 lg:justify-start"
          >
            <Image
              src="/basalt/icon-v2.png"
              alt="Basalt app icon"
              width={48}
              height={48}
              priority
              className="size-11 rounded-[12px] border border-[var(--line)] sm:size-12"
            />
            <div>
              <div className="text-[19px] font-extrabold leading-[1.1] tracking-[-0.02em] sm:text-[21px]">
                basalt
              </div>
              <div className="text-[12.5px] font-medium text-[var(--mute)] sm:text-[13px]">
                habit tracker in a widget · iPhone & Android
              </div>
            </div>
          </motion.div>

          {/* ── The screen. One column on the phone: words, tower, both stores. From lg the
               tower takes the right half and spans the two rows on the left. */}
          <div className="flex flex-1 flex-col items-center lg:grid lg:grid-cols-2 lg:grid-rows-[1fr_auto_auto_1fr] lg:gap-x-10">
            <div className="flex flex-none flex-col items-center pt-5 text-center sm:pt-7 lg:col-start-1 lg:row-start-2 lg:items-start lg:justify-self-start lg:pt-0 lg:text-left">
              <motion.h1
                initial="hidden"
                animate="visible"
                custom={1}
                variants={fadeUp}
                className="max-w-[12ch] text-balance text-[clamp(34px,min(10.4vw,7.4vh),62px)] font-extrabold leading-[1.02] tracking-[-0.038em]"
              >
                consistency is programmable.
              </motion.h1>

              <motion.p
                initial="hidden"
                animate="visible"
                custom={2}
                variants={fadeUp}
                className="mt-3 max-w-[40ch] text-balance text-[clamp(15px,min(4.2vw,2.1vh),18px)] font-medium leading-[1.5] text-[var(--mute)] sm:mt-5"
              >
                set what you want to hold, how many times a week, and where it
                counts. then tick it off from the home screen.
              </motion.p>
            </div>

            {/* ── The tower, the same stones as the app icon. It takes whatever height the
                 words and the buttons leave over, and is never cropped. */}
            <motion.div
              initial="hidden"
              animate="visible"
              custom={2.5}
              variants={fadeUp}
              className="relative my-2 min-h-[170px] w-full flex-1 lg:col-start-2 lg:row-span-4 lg:row-start-1 lg:my-0 lg:h-full lg:max-h-[640px] lg:self-center"
            >
              <Image
                src="/basalt/tower.png"
                alt="Six polished black stones stacked into a tower"
                fill
                priority
                sizes="(min-width: 1024px) 600px, 96vw"
                className="object-contain"
              />
            </motion.div>

            <motion.div
              initial="hidden"
              animate="visible"
              custom={3}
              variants={fadeUp}
              className="flex w-full flex-none flex-col items-center gap-2.5 lg:col-start-1 lg:row-start-3 lg:mt-8 lg:items-start"
            >
              <div className="flex w-full max-w-[420px] gap-2.5">
                <StoreButton href={APP_STORE_URL} label="App Store">
                  <svg aria-hidden viewBox="0 0 24 24" className="size-[22px] fill-current">
                    <path d={APPLE_MARK} />
                  </svg>
                </StoreButton>
                <StoreButton href={PLAY_STORE_URL} label="Google Play">
                  <svg aria-hidden viewBox="0 0 24 24" className="size-[19px] fill-current">
                    <path d="M5 2.6v18.8c0 .8.9 1.3 1.6.9l15.2-9.4c.7-.4.7-1.4 0-1.8L6.6 1.7C5.9 1.3 5 1.8 5 2.6Z" />
                  </svg>
                </StoreButton>
              </div>
              <span className="text-[13px] font-medium leading-[1.5] text-[var(--mute)] sm:text-[13.5px]">
                free. the app shutting is the paid upgrade.
              </span>

              {/* What the app does NOT do is the argument for this product. */}
              <ul className="mt-1 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--faint)] sm:mt-3 sm:text-[12px] sm:tracking-[0.14em] lg:justify-start">
                {QUIET.map((q, i) => (
                  <li key={q} className="flex items-center gap-2.5">
                    {i > 0 && (
                      <span aria-hidden className="text-[var(--line)]">
                        ·
                      </span>
                    )}
                    {q}
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>

          {/* ── Footer. One line, because three 44px rows is a third of a phone screen and this
               layout does not have it to spend. These are secondary links on a page whose whole
               point is the one button above; the padded line box still gives each about 34px. */}
          <motion.footer
            initial="hidden"
            animate="visible"
            custom={5}
            variants={fadeUp}
            className="flex flex-wrap items-center justify-center gap-x-2 gap-y-0.5 pt-3 text-[11.5px] font-medium text-[var(--mute)] sm:text-[13px] lg:justify-start"
          >
            <a href={PRIVACY_URL} className="py-1.5 text-[var(--ink)] underline">
              Privacy
            </a>
            <span aria-hidden>·</span>
            <a href={TERMS_URL} className="py-1.5 text-[var(--ink)] underline">
              Terms
            </a>
            <span aria-hidden>·</span>
            <a
              href={`mailto:${CONTACT}`}
              className="py-1.5 text-[var(--ink)] underline"
            >
              {CONTACT}
            </a>
            <span aria-hidden className="hidden sm:inline">
              ·
            </span>
            <span aria-hidden>·</span>
            <span>iPhone &amp; Android</span>
            {/* Der Punkt faellt auf dem Telefon weg, weil die Zeile genau hier umbricht und
                ein fuehrender Trenner am Zeilenanfang wie ein Tippfehler aussieht. */}
            <span aria-hidden className="hidden sm:inline">
              ·
            </span>
            <span>Made by Alain Kessler, Switzerland</span>
          </motion.footer>
        </div>
      </main>
    </>
  );
}

function StoreButton({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      className="inline-flex h-14 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[var(--ink)] px-3 text-[16px] font-bold text-[var(--paper)] shadow-[0_12px_32px_-14px_rgba(17,17,17,0.6)] transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0"
    >
      {children}
      {label}
    </a>
  );
}
