"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Check, Volume2, VolumeX, X } from "lucide-react";
import { getLocalizedPath, type Locale } from "@/i18n/locale-paths";
import { NEW_YEAR_PROMOTION_ENABLED } from "./config";
import { detectPromotionLanguage, promotionTranslations } from "./translations";

const SESSION_KEY = "vila-boska-new-year-promotion-shown";
const PRIMARY_IMAGE = "/Slike/Reklama-Nova-Godina/Naslovna-zimska.jpeg";
const SECONDARY_IMAGE = "/Slike/Reklama-Nova-Godina/Prostor-za-proslavu.jpeg";
const AUDIO_FILE = "/audio/jingle-bells.mp3";

export function NewYearPromotionPopup({ locale }: { locale: Locale }) {
  const router = useRouter();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [closing, setClosing] = useState(false);
  const [language, setLanguage] = useState<"sr" | "en" | "hu" | "ru">("sr");
  const [muted, setMuted] = useState(false);
  const [soundFailed, setSoundFailed] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const previousOverflowRef = useRef("");
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const dialogRef = useRef<HTMLElement | null>(null);
  const initializedRef = useRef(false);
  const copy = promotionTranslations[language];

  const stopAudio = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.pause();
    audio.removeAttribute("src");
    audio.load();
    audioRef.current = null;
  }, []);

  const closePopup = useCallback(() => {
    if (closing) return;
    setClosing(true);
    stopAudio();
    closeTimerRef.current = setTimeout(() => {
      setOpen(false);
      setClosing(false);
      document.body.style.overflow = previousOverflowRef.current;
      previousFocusRef.current?.focus();
    }, 220);
  }, [closing, stopAudio]);

  useEffect(() => {
    if (!NEW_YEAR_PROMOTION_ENABLED) return;
    if (initializedRef.current) return;
    initializedRef.current = true;
    if (sessionStorage.getItem(SESSION_KEY) === "true") return;

    setLanguage(detectPromotionLanguage());
    previousFocusRef.current = document.activeElement as HTMLElement;
    previousOverflowRef.current = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    sessionStorage.setItem(SESSION_KEY, "true");
    setOpen(true);

    return () => {
      document.body.style.overflow = previousOverflowRef.current;
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
      stopAudio();
    };
  }, [stopAudio]);

  useEffect(() => {
    if (!open) return;

    closeButtonRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closePopup();
      if (event.key === "Tab" && dialogRef.current) {
        const focusable = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(
            'button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        ).filter((element) => !element.hasAttribute("hidden"));
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, closePopup]);

  useEffect(() => {
    if (!open) return;
    const audio = new Audio(AUDIO_FILE);
    audio.loop = true;
    audio.preload = "auto";
    audio.volume = 0.22;
    audioRef.current = audio;

    const onError = () => setSoundFailed(true);
    audio.addEventListener("error", onError);
    audio.play().then(() => setSoundFailed(false)).catch(() => setSoundFailed(true));

    return () => {
      audio.removeEventListener("error", onError);
      audio.pause();
      audio.removeAttribute("src");
      audio.load();
    };
  }, [open]);

  useEffect(() => {
    if (audioRef.current) audioRef.current.muted = muted;
  }, [muted]);

  const activateSound = () => {
    if (!audioRef.current) {
      const audio = new Audio(AUDIO_FILE);
      audio.loop = true;
      audio.preload = "auto";
      audio.volume = 0.22;
      audioRef.current = audio;
    }
    audioRef.current.muted = muted;
    audioRef.current.play().then(() => setSoundFailed(false)).catch(() => setSoundFailed(true));
  };

  const navigateAccommodation = () => {
    stopAudio();
    setOpen(false);
    setClosing(false);
    document.body.style.overflow = previousOverflowRef.current;
    router.push(getLocalizedPath(locale, "accommodation"));
  };

  const navigateContact = () => {
    stopAudio();
    setOpen(false);
    setClosing(false);
    document.body.style.overflow = previousOverflowRef.current;
    const homePath = getLocalizedPath(locale, "home");
    if (pathname === homePath || pathname === `${homePath}/`) {
      requestAnimationFrame(() => {
        document.getElementById("contact")?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    } else {
      router.push(`${homePath}#contact`);
    }
  };

  if (!NEW_YEAR_PROMOTION_ENABLED || !open) return null;

  return (
    <div
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-[#06101f]/80 p-2 backdrop-blur-md sm:p-5 ${closing ? "ny-fade-out" : "ny-fade-in"}`}
      role="presentation"
    >
      <section
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label={copy.dialogLabel}
        className="ny-popup relative max-h-[calc(100vh-1rem)] w-full max-w-[1180px] overflow-y-auto rounded-[24px] border border-[#d7b56d]/40 bg-[#081827] text-[#fffaf0] shadow-[0_30px_100px_rgba(0,0,0,0.65)] sm:max-h-[calc(100vh-2.5rem)] sm:rounded-[30px]"
      >
        <button
          ref={closeButtonRef}
          type="button"
          onClick={closePopup}
          aria-label={copy.close}
          className="absolute right-3 top-3 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-[#f8df9a]/50 bg-[#081827]/85 text-[#f8df9a] backdrop-blur transition hover:bg-[#d7b56d] hover:text-[#081827] focus:outline-none focus:ring-2 focus:ring-[#f8df9a] sm:right-5 sm:top-5"
        >
          <X size={20} aria-hidden="true" />
        </button>

        <div className="ny-snow" aria-hidden="true">
          {[
            [7, 8, 4, 14], [16, 5, 7, 19], [24, 11, 4, 16], [33, 3, 6, 21],
            [41, 9, 3, 13], [49, 6, 8, 18], [58, 12, 5, 20], [67, 4, 4, 15],
            [76, 7, 7, 22], [84, 10, 3, 17], [92, 5, 6, 20], [12, 20, 5, 24],
            [28, 18, 3, 17], [36, 23, 6, 25], [53, 20, 4, 21], [62, 16, 7, 27],
            [72, 24, 3, 19], [88, 19, 5, 23], [96, 23, 4, 26], [21, 29, 7, 28],
            [45, 27, 4, 20], [55, 31, 5, 29], [69, 28, 6, 24], [81, 32, 3, 18],
          ].map(([left, delay, size, duration], index) => (
            <i
              key={index}
              style={{
                left: `${left}%`,
                animationDelay: `${delay * -0.35}s`,
                width: `${size}px`,
                height: `${size}px`,
                animationDuration: `${duration}s`,
              }}
            />
          ))}
        </div>

        <div className="grid min-h-0 md:grid-cols-[1.02fr_0.98fr]">
          <div className="relative min-h-[260px] overflow-hidden md:min-h-[620px]">
            <img
              src={PRIMARY_IMAGE}
              alt={copy.primaryImageAlt}
              fetchPriority="high"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(6,16,31,0.05),rgba(6,16,31,0.22))]" />
            <div className="absolute bottom-4 left-4 rounded-full border border-[#f8df9a]/45 bg-[#081827]/70 px-4 py-2 text-xs uppercase tracking-[0.18em] text-[#f8df9a] backdrop-blur sm:bottom-6 sm:left-6">
              Vila Boska
            </div>
          </div>

          <div className="relative flex flex-col px-5 py-7 sm:px-8 sm:py-9 md:px-9 md:py-10">
            <div className="mb-5 flex items-start justify-between gap-4">
              <p className="text-xs font-semibold uppercase tracking-[0.32em] text-[#d7b56d]">Vila Boska</p>
              {soundFailed ? (
                <button type="button" onClick={activateSound} className="flex min-h-10 items-center gap-2 rounded-full border border-[#d7b56d]/50 px-3 text-xs text-[#f8df9a] focus:outline-none focus:ring-2 focus:ring-[#f8df9a]">
                  <Volume2 size={15} aria-hidden="true" />
                  {copy.activateSound}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setMuted((value) => !value)}
                  aria-label={muted ? copy.unmute : copy.mute}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#d7b56d]/50 text-[#f8df9a] transition hover:bg-[#d7b56d]/15 focus:outline-none focus:ring-2 focus:ring-[#f8df9a]"
                >
                  {muted ? <VolumeX size={17} aria-hidden="true" /> : <Volume2 size={17} aria-hidden="true" />}
                </button>
              )}
            </div>

            <h2 className="max-w-xl font-serif text-[1.75rem] leading-[1.08] text-[#fffaf0] sm:text-4xl md:text-[2.65rem]">
              {copy.heading}
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-6 text-[#d8d8d2] sm:text-base sm:leading-7">
              {copy.description}
            </p>

            <ul className="mt-5 space-y-2.5 text-sm text-[#f5eddd] sm:mt-6" aria-label={copy.heading}>
              {[copy.minimumStay, copy.festiveAmbience, copy.welcomeDrink].map((benefit) => (
                <li key={benefit} className="flex items-center gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[#d7b56d]/70 text-[#d7b56d]">
                    <Check size={13} strokeWidth={2.5} aria-hidden="true" />
                  </span>
                  {benefit}
                </li>
              ))}
            </ul>

            <div className="mt-5 grid grid-cols-1 gap-3 sm:mt-6 sm:grid-cols-2 md:grid-cols-1 xl:grid-cols-2">
              <img
                src={SECONDARY_IMAGE}
                alt={copy.secondaryImageAlt}
                loading="lazy"
                decoding="async"
                className="h-28 w-full rounded-2xl object-cover sm:h-32 md:h-28"
              />
              <div className="flex flex-col justify-center rounded-2xl border border-[#d7b56d]/20 bg-[#10283a] px-4 py-3">
                <p className="text-sm font-semibold text-[#f8df9a]">{copy.celebrationCaption}</p>
              </div>
            </div>

            <div className="mt-5 grid gap-3 sm:mt-6">
              <button type="button" onClick={navigateAccommodation} className="group rounded-2xl border border-[#f1d58b] bg-[#d7b56d] px-5 py-4 text-center text-[#081827] shadow-[0_10px_30px_rgba(215,181,109,0.18)] transition hover:bg-[#efd48f] focus:outline-none focus:ring-2 focus:ring-[#fff4c7]">
                <span className="block text-xs font-bold tracking-[0.12em]">{copy.primary}</span>
                <span className="mt-1 block text-xs opacity-75">{copy.primarySubtitle}</span>
              </button>
              <button type="button" onClick={navigateContact} className="rounded-2xl border border-[#d7b56d]/50 bg-transparent px-5 py-4 text-center text-[#fffaf0] transition hover:bg-[#d7b56d]/10 focus:outline-none focus:ring-2 focus:ring-[#f8df9a]">
                <span className="block text-xs font-bold tracking-[0.12em]">{copy.secondary}</span>
                <span className="mt-1 block text-xs text-[#d8d8d2]">{copy.secondarySubtitle}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        @keyframes nyFadeIn { from { opacity: 0 } to { opacity: 1 } }
        @keyframes nyFadeOut { from { opacity: 1 } to { opacity: 0 } }
        @keyframes nySnowFall {
          0% { transform: translate3d(0, -30px, 0); opacity: 0 }
          12% { opacity: .55 }
          100% { transform: translate3d(28px, 72vh, 0); opacity: .12 }
        }
        .ny-fade-in { animation: nyFadeIn 260ms ease-out both }
        .ny-fade-out { animation: nyFadeOut 220ms ease-in both }
        .ny-popup { animation: nyFadeIn 360ms ease-out both }
        .ny-snow { position: absolute; inset: 0; z-index: 15; overflow: hidden; pointer-events: none }
        .ny-snow i {
          position: absolute; top: -20px; display: block; border-radius: 999px;
          background: rgba(255,255,255,.75); filter: blur(.2px);
          box-shadow: 0 0 8px rgba(255,255,255,.35);
          animation-name: nySnowFall; animation-timing-function: linear; animation-iteration-count: infinite;
        }
        @media (max-width: 767px) {
          .ny-popup { max-height: calc(100vh - 1rem) }
        }
        @media (prefers-reduced-motion: reduce) {
          .ny-fade-in, .ny-fade-out, .ny-popup { animation: none }
          .ny-snow { display: none }
        }
      `}</style>
    </div>
  );
}
