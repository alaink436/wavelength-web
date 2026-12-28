// Basalt - Follow Through, marketing page for the dedicated domain.
//
// One screen. The only thing this page has to accomplish is getting a phone into its store.
//
// The picture is the last frame of the tower film from the app's onboarding (`ob-turm.mp4`,
// Blender source AI-Brain/Projects/Basalt/Content/onboarding/sterne): the tower above the clouds,
// under the stars. On a phone it fills the screen, with the words in the sky and the stores over
// the clouds. From lg it fills the right side and fades into the black on the left, because the
// frame is upright and would lose either the galaxy or the clouds if it were stretched wide.
//
// Fits rather than clips: 100dvh with nothing to scroll on an ordinary screen, but no
// overflow:hidden, so a very low window can still reach the legal links.
//
// ⚠️ Every sentence here has to be covered by the approved store description,
// AI-Brain/Projects/Basalt/ASC-LISTING.md. Shutting apps stays one side remark, never the core.

import type { Viewport } from "next";
import Image from "next/image";

import { APP_STORE_URL, PLAY_STORE_URL } from "@/lib/visitor";

import { StoreGate } from "./StoreGate";

export const viewport: Viewport = { themeColor: "#000000", colorScheme: "dark" };

const APPLE_MARK =
  "M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701";
const PLAY_MARK =
  "M5 2.6v18.8c0 .8.9 1.3 1.6.9l15.2-9.4c.7-.4.7-1.4 0-1.8L6.6 1.7C5.9 1.3 5 1.8 5 2.6Z";
const PRIVACY_URL = "https://getklar.org/basalt/privacy";
const TERMS_URL = "https://getklar.org/basalt/terms";
const CONTACT = "support@getklar.org";

export default function Home() {
  return (
    <>
      <StoreGate />
      <main className="landing relative isolate flex min-h-[100dvh] flex-col bg-black px-5 py-6 text-white sm:px-8 sm:py-8">
        <div className="absolute inset-0 -z-10 overflow-hidden lg:left-[60%]">
          <Image
            src="/basalt/tower-stars.jpg"
            alt="A tower of black stones rising out of the clouds, under the stars and a galaxy"
            fill
            priority
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="object-cover object-[50%_45%] max-lg:[@media(max-height:620px)]:object-[50%_10%] lg:object-[50%_60%]"
          />
          <div className="landing-scrim absolute inset-0" />
        </div>

        <div className="mx-auto flex w-full max-w-[720px] flex-1 flex-col lg:max-w-[1180px]">
          <div className="rise flex items-center justify-center gap-3.5 lg:justify-start">
            <Image
              src="/basalt/icon-v2.png"
              alt="Basalt app icon"
              width={48}
              height={48}
              priority
              className="size-11 rounded-[12px] sm:size-12"
            />
            <div>
              <div className="text-[19px] font-extrabold leading-[1.1] tracking-[-0.02em] sm:text-[21px]">
                basalt
              </div>
              <div className="text-[12.5px] font-medium text-white/70 sm:text-[13px]">
                habit tracker in a widget · iPhone &amp; Android
              </div>
            </div>
          </div>

          <div className="flex flex-1 flex-col items-center justify-between gap-[clamp(100px,28vh,420px)] pt-5 text-center sm:pt-8 lg:max-w-[46%] lg:items-start lg:justify-center lg:gap-8 lg:pt-0 lg:text-left">
            <h1 className="rise max-w-[12ch] text-balance text-[clamp(34px,min(10.4vw,7.4vh),62px)] font-extrabold leading-[1.02] tracking-[-0.038em]">
              consistency is programmable.
            </h1>

            <div className="rise flex w-full flex-col items-center gap-4 lg:items-start">
              {/* Desktop only: on a phone these lines would run straight across the tower. */}
              <p className="hidden max-w-[40ch] lg:block text-balance text-[clamp(15px,min(4.2vw,2.1vh),18px)] font-medium leading-[1.5] text-white/85">
                set what you want to hold, how many times a week, and where it
                counts. then tick it off from the home screen.
              </p>
              <div className="flex w-full max-w-[420px] flex-col gap-2.5 min-[360px]:flex-row">
                <StoreButton href={APP_STORE_URL} label="open in App Store" mark={APPLE_MARK} />
                <StoreButton href={PLAY_STORE_URL} label="open in Google Play" mark={PLAY_MARK} />
              </div>
              <span className="text-[13px] font-medium leading-[1.5] text-white/70 sm:text-[13.5px]">
                free. the app shutting is the paid upgrade.
              </span>
            </div>
          </div>

          <footer className="rise flex flex-wrap items-center justify-center gap-x-2 pt-3 text-[11.5px] font-medium text-white/70 sm:text-[13px] lg:justify-start">
            <a href={PRIVACY_URL} className="py-1.5 text-white underline">
              Privacy
            </a>
            <span aria-hidden>·</span>
            <a href={TERMS_URL} className="py-1.5 text-white underline">
              Terms
            </a>
            <span aria-hidden>·</span>
            <a href={`mailto:${CONTACT}`} className="py-1.5 text-white underline">
              {CONTACT}
            </a>
            <span className="w-full text-center lg:w-auto lg:text-left">Made by Alain Kessler, Switzerland</span>
          </footer>
        </div>
      </main>
    </>
  );
}

function StoreButton({ href, label, mark }: { href: string; label: string; mark: string }) {
  return (
    <a
      href={href}
      className="inline-flex h-13 flex-none items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-white px-2 text-[14.5px] min-[360px]:flex-1 sm:text-[16px] font-bold text-[var(--ink)] transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0"
    >
      <svg aria-hidden viewBox="0 0 24 24" className="size-[18px] flex-none fill-current">
        <path d={mark} />
      </svg>
      {label}
    </a>
  );
}
