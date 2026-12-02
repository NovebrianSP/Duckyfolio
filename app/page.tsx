"use client";

import { startTransition, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Rive from "@rive-app/react-canvas";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Moon,
  Sun,
} from "lucide-react";
import type { SimpleIcon } from "simple-icons";
import {
  siBootstrap,
  siCodeigniter,
  siCss,
  siDart,
  siDjango,
  siFlask,
  siFlutter,
  siGit,
  siHtml5,
  siJavascript,
  siKotlin,
  siLaravel,
  siMysql,
  siNextdotjs,
  siPhp,
  siPython,
  siReact,
  siStreamlit,
  siSupabase,
  siTailwindcss,
  siTypescript,
  siVuedotjs,
} from "simple-icons";
import { projects } from "@/data/projects";
import { portfolioCopy } from "@/data/portfolioCopy";
import type { Language } from "@/data/portfolioCopy";
import { useTheme } from "@/components/ThemeProvider";

const LANGUAGE_STORAGE_KEY = "duckyfolio-language";

const techStack: { name: string; icon: SimpleIcon }[] = [
  { name: "Vue.js", icon: siVuedotjs },
  { name: "TypeScript", icon: siTypescript },
  { name: "Supabase", icon: siSupabase },
  { name: "Tailwind CSS", icon: siTailwindcss },
  { name: "Next.js", icon: siNextdotjs },
  { name: "React", icon: siReact },
  { name: "PHP", icon: siPhp },
  { name: "JavaScript", icon: siJavascript },
  { name: "CSS", icon: siCss },
  { name: "HTML5", icon: siHtml5 },
  { name: "MySQL", icon: siMysql },
  { name: "Python", icon: siPython },
  { name: "CodeIgniter", icon: siCodeigniter },
  { name: "Laravel", icon: siLaravel },
  { name: "Bootstrap", icon: siBootstrap },
  { name: "Django", icon: siDjango },
  { name: "Flask", icon: siFlask },
  { name: "Streamlit", icon: siStreamlit },
  { name: "Flutter", icon: siFlutter },
  { name: "Dart", icon: siDart },
  { name: "Kotlin", icon: siKotlin },
  { name: "Git", icon: siGit },
];

function BrandLogo({ icon }: { icon: SimpleIcon }) {
  return (
    <svg
      aria-hidden="true"
      className="h-10 w-10"
      role="img"
      viewBox="0 0 24 24"
    >
      <path d={icon.path} fill={`#${icon.hex}`} />
    </svg>
  );
}

export default function WaterPortfolio() {
  const { isDarkMode, toggleDarkMode } = useTheme();
  const [language, setLanguage] = useState<Language>("en");
  const reduceMotion = useReducedMotion();
  const carouselRef = useRef<HTMLDivElement>(null);
  const carouselFocused = useRef(false);
  const carouselPauseUntil = useRef(0);
  const { scrollYProgress, scrollY } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });
  const sunY = useTransform(scrollY, [0, 900], [0, reduceMotion ? 0 : 240]);
  const farWaterY = useTransform(scrollY, [0, 900], [0, reduceMotion ? 0 : 110]);
  const nearWaterY = useTransform(scrollY, [0, 900], [0, reduceMotion ? 0 : 210]);
  const copy = portfolioCopy[language];
  const pageTone = isDarkMode
    ? "bg-[#061321] text-slate-100"
    : "bg-[#eaf7ff] text-[#102b46]";
  const panelTone = isDarkMode
    ? "border-white/10 bg-white/[0.04]"
    : "border-sky-900/10 bg-white/70";
  const subduedTone = isDarkMode ? "text-slate-300/75" : "text-slate-700";

  useEffect(() => {
    try {
      if (window.localStorage.getItem(LANGUAGE_STORAGE_KEY) === "id") {
        startTransition(() => setLanguage("id"));
      }
    } catch (error) {
      console.error("Unable to load the saved language preference.", error);
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
    document.title =
      language === "en"
        ? "Duckfolio | Novebrian Setya Purwanto's Portfolio"
        : "Duckfolio | Portofolio Novebrian Setya Purwanto";

    try {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
    } catch (error) {
      console.error("Unable to save the selected language.", error);
    }
  }, [language]);

  useEffect(() => {
    if (reduceMotion) return;

    const carousel = carouselRef.current;
    if (!carousel) return;

    let intervalId: number | undefined;
    let carouselIsVisible = false;
    let previousTick = 0;

    const stopCarousel = () => {
      if (intervalId !== undefined) {
        window.clearInterval(intervalId);
        intervalId = undefined;
      }
      previousTick = 0;
    };

    const startCarousel = () => {
      if (
        !carouselIsVisible ||
        document.hidden ||
        intervalId !== undefined
      ) {
        return;
      }

      previousTick = performance.now();
      intervalId = window.setInterval(() => {
        const now = performance.now();
        const elapsed = Math.min(now - previousTick, 250);
        previousTick = now;

        if (carouselFocused.current || now < carouselPauseUntil.current) return;

        const loopWidth = carousel.scrollWidth / 2;
        if (loopWidth > 0) {
          carousel.scrollLeft =
            (carousel.scrollLeft + elapsed * 0.045) % loopWidth;
        }
      }, 1000 / 30);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        carouselIsVisible = entry.isIntersecting;
        if (carouselIsVisible) {
          startCarousel();
        } else {
          stopCarousel();
        }
      },
      { rootMargin: "100px 0px" },
    );
    const handleVisibilityChange = () => {
      if (document.hidden) {
        stopCarousel();
      } else {
        startCarousel();
      }
    };

    observer.observe(carousel);
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      stopCarousel();
      observer.disconnect();
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [reduceMotion]);

  const scrollCarousel = (direction: -1 | 1) => {
    carouselPauseUntil.current = performance.now() + 1800;
    carouselRef.current?.scrollBy({
      left: direction * 280,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  };

  return (
    <main id="top" className={`relative isolate overflow-hidden ${pageTone}`}>
      <div
        className="fixed inset-x-0 top-0 z-[60] h-1 bg-transparent"
        aria-hidden="true"
      >
        <motion.div
          className={`h-full origin-left ${isDarkMode ? "bg-cyan-300" : "bg-blue-600"}`}
          style={{ scaleX: progress }}
        />
      </div>

      <header className="fixed inset-x-0 top-1 z-50 border-b border-white/10 bg-slate-950/65 text-white shadow-lg shadow-slate-950/5 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-4 py-3 sm:px-6 lg:px-8">
          <a
            href="#top"
            className="flex shrink-0 items-center gap-2 font-bold tracking-tight"
          >
            <Image
              src="/ducky.webp"
              alt=""
              width={32}
              height={32}
              className="h-8 w-8 object-contain"
            />
            <span>
              Duckfolio<span className="text-cyan-300">.</span>
            </span>
          </a>
          <nav
            aria-label={copy.nav.label}
            className="order-3 w-full overflow-x-auto sm:order-none sm:w-auto"
          >
            <ul className="flex min-w-max items-center gap-5 text-xs font-medium text-slate-200 sm:gap-6 sm:text-sm">
              <li>
                <a className="transition-colors hover:text-cyan-300" href="#about">
                  {copy.nav.about}
                </a>
              </li>
              <li>
                <a className="transition-colors hover:text-cyan-300" href="#experience">
                  {copy.nav.experience}
                </a>
              </li>
              <li>
                <a className="transition-colors hover:text-cyan-300" href="#skills">
                  {copy.nav.skills}
                </a>
              </li>
              <li>
                <a className="transition-colors hover:text-cyan-300" href="#projects">
                  {copy.nav.projects}
                </a>
              </li>
              <li>
                <a className="transition-colors hover:text-cyan-300" href="#contact">
                  {copy.nav.contact}
                </a>
              </li>
            </ul>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() =>
                setLanguage((current) => (current === "en" ? "id" : "en"))
              }
              aria-label={
                language === "en"
                  ? "Switch language to Indonesian"
                  : "Switch language to English"
              }
              aria-pressed={language === "id"}
              className="flex h-10 items-center gap-1 rounded-full border border-white/20 bg-white/10 px-3 text-xs font-bold transition hover:bg-white/20"
            >
              <span className={language === "en" ? "text-cyan-300" : "text-white/60"}>
                EN
              </span>
              <span className="text-white/40">/</span>
              <span className={language === "id" ? "text-cyan-300" : "text-white/60"}>
                ID
              </span>
            </button>
            <button
              type="button"
              onClick={toggleDarkMode}
              aria-label={
                isDarkMode ? "Enable light theme" : "Enable dark theme"
              }
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-amber-200 transition hover:bg-white/20"
            >
              {isDarkMode ? <Sun size={19} /> : <Moon size={19} />}
            </button>
          </div>
        </div>
      </header>

      <section className="relative flex min-h-[100svh] items-center overflow-hidden px-4 pb-24 pt-36 sm:px-8">
        <div
          className={`absolute inset-0 -z-20 ${isDarkMode ? "bg-[radial-gradient(ellipse_at_50%_20%,#174b69_0%,#0b263e_44%,#061321_78%)]" : "bg-[radial-gradient(ellipse_at_50%_18%,#fff5ce_0%,#aee2ff_43%,#4fa5dc_100%)]"}`}
        />
        <motion.div
          className={`pointer-events-none absolute left-1/2 top-[18%] -z-10 h-40 w-40 -translate-x-1/2 rounded-full blur-[2px] sm:h-56 sm:w-56 ${isDarkMode ? "bg-cyan-200/20 shadow-[0_0_110px_45px_rgba(34,211,238,0.12)]" : "bg-amber-200/80 shadow-[0_0_100px_45px_rgba(253,224,71,0.28)]"}`}
          style={{ y: sunY }}
        />
        <motion.div
          className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[20%] opacity-70 sm:h-[34%]"
          style={{ y: farWaterY }}
          aria-hidden="true"
        >
          <svg
            className="h-full w-full"
            viewBox="0 0 1440 320"
            preserveAspectRatio="none"
          >
            <path
              d="M0 85 C240 20 430 140 720 75 C1010 10 1190 135 1440 55 V320 H0Z"
              fill={isDarkMode ? "#123b5a" : "#3292c7"}
              fillOpacity=".52"
            />
            <path
              d="M0 135 C260 65 410 190 710 125 C1000 60 1200 170 1440 105 V320 H0Z"
              fill={isDarkMode ? "#0c2b45" : "#167db6"}
              fillOpacity=".62"
            />
          </svg>
        </motion.div>
        <motion.div
          className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[14%] sm:h-[24%]"
          style={{ y: nearWaterY }}
          aria-hidden="true"
        >
          <svg
            className="h-full w-full"
            viewBox="0 0 1440 320"
            preserveAspectRatio="none"
          >
            <path
              d="M0 105 C230 170 450 40 720 110 C1000 180 1210 55 1440 120 V320 H0Z"
              fill={isDarkMode ? "#081b2d" : "#086da8"}
              fillOpacity=".72"
            />
          </svg>
        </motion.div>

        <div className="mx-auto grid w-full max-w-7xl items-center gap-12 md:grid-cols-[1.2fr_0.8fr]">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="relative z-10"
          >
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-2 text-sm font-semibold backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-cyan-300 shadow-[0_0_12px_rgba(103,232,249,0.9)]" />
              Junior Web Developer · Indonesia
            </p>
            <h1 className="max-w-4xl text-5xl font-black leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
              {copy.hero.greeting}{" "}
              <span className={isDarkMode ? "text-cyan-300" : "text-blue-800"}>
                Novebrian.
              </span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed opacity-85 sm:text-xl">
              {copy.hero.description}
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-full bg-blue-700 px-6 py-3 font-bold text-white transition hover:-translate-y-0.5 hover:bg-cyan-300"
              >
                {copy.hero.explore} <ArrowDown size={18} />
              </a>
              <a
                href="#about"
                className="rounded-full border border-current/30 bg-white/10 px-6 py-3 font-semibold backdrop-blur transition hover:bg-white/20"
              >
                {copy.hero.about}
              </a>
            </div>
          </motion.div>
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.8 }}
            className="relative mx-auto flex h-64 w-64 items-center justify-center sm:h-80 sm:w-80"
          >
            <div className="absolute inset-4 rounded-full border border-white/30 bg-white/10 shadow-[0_25px_100px_rgba(0,0,0,0.18)] backdrop-blur-sm" />
            <div className="absolute inset-0 rounded-full border border-dashed border-white/40 animate-[spin_70s_linear_infinite]" />
            <motion.div
              animate={
                reduceMotion ? undefined : { y: [0, -13, 0], rotate: [0, 2, 0] }
              }
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="relative h-64 w-64 sm:h-80 sm:w-80"
            >
              <Rive
                src="/mascot/duckfolio_mascot.riv"
                stateMachine="DuckMascotController"
                role="img"
                aria-label={copy.hero.duckAlt}
                className="h-full w-full object-contain drop-shadow-[0_20px_20px_rgba(0,0,0,0.2)]"
              />
            </motion.div>
          </motion.div>
        </div>
        <a
          href="#about"
          aria-label={copy.hero.scrollLabel}
          className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-xs font-medium text-white/75"
        >
          <span>{copy.hero.scroll}</span>
          <ArrowDown size={18} className="animate-bounce" />
        </a>
      </section>

      <div className="relative z-10">
        <section
          id="about"
          className="scroll-mt-28 px-4 py-24 sm:px-8 lg:py-32"
        >
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65 }}
            className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-[0.7fr_1.3fr]"
          >
            <div
              className={`relative mx-auto aspect-square w-56 overflow-hidden rounded-[2rem] border shadow-2xl sm:w-72 ${panelTone}`}
            >
              <Image
                src="/profile.png"
                alt={copy.about.profileAlt}
                fill
                className="object-cover object-[center_top]"
                sizes="(max-width: 640px) 224px, 288px"
              />
              <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-slate-950/65 to-transparent" />
              <span className="absolute bottom-4 left-4 text-sm font-semibold text-white">
                Brian · Novebrian
              </span>
            </div>
            <div>
              <p
                className={`text-sm font-bold uppercase tracking-[0.24em] ${isDarkMode ? "text-cyan-300" : "text-blue-700"}`}
              >
                {copy.about.label}
              </p>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
                {copy.about.title}
              </h2>
              <p className={`mt-6 text-lg leading-relaxed ${subduedTone}`}>
                {copy.about.description}
              </p>
              <div className="mt-7 grid gap-4 sm:grid-cols-2">
                <article className={`rounded-2xl border p-5 ${panelTone}`}>
                  <p
                    className={`text-sm font-semibold ${isDarkMode ? "text-cyan-300" : "text-blue-700"}`}
                  >
                    {copy.about.education}
                  </p>
                  <h3 className="mt-2 font-bold">{copy.about.degree}</h3>
                  <p className={`mt-1 text-sm ${subduedTone}`}>
                    {copy.about.university} · {copy.about.studyDates}
                  </p>
                  <p className={`mt-3 text-sm leading-relaxed ${subduedTone}`}>
                    {copy.about.focus}
                  </p>
                </article>
                <article className={`rounded-2xl border p-5 ${panelTone}`}>
                  <p
                    className={`text-sm font-semibold ${isDarkMode ? "text-cyan-300" : "text-blue-700"}`}
                  >
                    {copy.about.previousEducation}
                  </p>
                  <h3 className="mt-2 font-bold">
                    {copy.about.previousDegree}
                  </h3>
                  <p className={`mt-1 text-sm ${subduedTone}`}>
                    {copy.about.previousSchool} · {copy.about.previousDates}
                  </p>
                </article>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  className="inline-flex items-center gap-1 font-semibold text-cyan-400 hover:underline"
                  href="https://github.com/NovebrianSP"
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub <ArrowUpRight size={16} />
                </a>
                <a
                  className="inline-flex items-center gap-1 font-semibold text-cyan-400 hover:underline"
                  href="https://www.linkedin.com/in/novebrian-setya-purwanto-026717273/"
                  target="_blank"
                  rel="noreferrer"
                >
                  LinkedIn <ArrowUpRight size={16} />
                </a>
              </div>
            </div>
          </motion.div>
        </section>

        <section
          id="experience"
          className={`scroll-mt-28 px-4 py-24 sm:px-8 lg:py-32 ${isDarkMode ? "bg-slate-950/35" : "bg-blue-100/55"}`}
        >
          <div className="mx-auto max-w-6xl">
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-10"
            >
              <p
                className={`text-sm font-bold uppercase tracking-[0.24em] ${isDarkMode ? "text-cyan-300" : "text-blue-700"}`}
              >
                {copy.experience.label}
              </p>
              <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
                {copy.experience.title}
              </h2>
            </motion.div>
            <div className="grid gap-5 lg:grid-cols-2">
              {copy.experience.entries.map((experience, index) => (
                <motion.article
                  key={experience.role}
                  initial={reduceMotion ? false : { opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ delay: index * 0.1, duration: 0.55 }}
                  className={`rounded-3xl border p-6 sm:p-8 ${panelTone}`}
                >
                  <p
                    className={`text-sm font-semibold ${isDarkMode ? "text-cyan-300" : "text-blue-700"}`}
                  >
                    {experience.period}
                  </p>
                  <h3 className="mt-2 text-xl font-bold">{experience.role}</h3>
                  <p className={`mt-1 font-medium ${subduedTone}`}>
                    {experience.organization}
                  </p>
                  <ul
                    className={`mt-5 list-disc space-y-2 pl-5 text-sm leading-relaxed ${subduedTone}`}
                  >
                    {experience.details.map((detail) => (
                      <li key={detail}>{detail}</li>
                    ))}
                  </ul>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section
          id="skills"
          className="scroll-mt-28 px-4 py-24 sm:px-8 lg:py-32"
        >
          <div className="mx-auto max-w-6xl">
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-8 flex flex-wrap items-end justify-between gap-4"
            >
              <div>
                <p
                  className={`text-sm font-bold uppercase tracking-[0.24em] ${isDarkMode ? "text-cyan-300" : "text-blue-700"}`}
                >
                  {copy.skills.label}
                </p>
                <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
                  {copy.skills.title}
                </h2>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => scrollCarousel(1)}
                  aria-label={copy.skills.previous}
                  className={`flex h-11 w-11 items-center justify-center rounded-full border transition hover:bg-white/10 ${panelTone}`}
                >
                  <ArrowLeft size={18} />
                </button>
                <button
                  type="button"
                  onClick={() => scrollCarousel(-1)}
                  aria-label={copy.skills.next}
                  className={`flex h-11 w-11 items-center justify-center rounded-full border transition hover:bg-white/10 ${panelTone}`}
                >
                  <ArrowRight size={18} />
                </button>
              </div>
            </motion.div>
            <div
              ref={carouselRef}
              aria-label={copy.skills.carouselLabel}
              className="no-scrollbar overflow-x-auto py-5"
              onFocusCapture={() => {
                carouselFocused.current = true;
              }}
              onBlurCapture={() => {
                carouselFocused.current = false;
              }}
              role="region"
              tabIndex={0}
            >
              <div className="flex w-max">
                {[0, 1].map((copyIndex) => (
                  <div
                    key={copyIndex}
                    className="flex shrink-0 gap-4 pr-4"
                    aria-hidden={copyIndex === 1}
                  >
                    {techStack.map(({ name, icon }, index) => (
                      <div
                        key={`${copyIndex}-${name}`}
                        className="tech-bubble-float shrink-0"
                        style={{ animationDelay: `${-(index % 5) * 0.7}s` }}
                      >
                        <article
                          className={`tech-bubble flex h-44 w-44 flex-col items-center justify-center gap-3 rounded-full border p-5 text-center ${isDarkMode ? "tech-bubble-dark" : ""}`}
                        >
                          <div className="flex h-16 w-16 items-center justify-center rounded-full border border-white/80 bg-white/70 p-3 shadow-[inset_0_2px_5px_rgba(255,255,255,0.9),0_4px_12px_rgba(14,165,233,0.18)]">
                            <BrandLogo icon={icon} />
                          </div>
                          <h3 className="text-sm font-bold">{name}</h3>
                        </article>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section
          id="projects"
          className={`scroll-mt-28 px-4 py-24 sm:px-8 lg:py-32 ${isDarkMode ? "bg-slate-950/35" : "bg-blue-100/55"}`}
        >
          <div className="mx-auto max-w-7xl">
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-10 flex flex-wrap items-end justify-between gap-4"
            >
              <div>
                <p
                  className={`text-sm font-bold uppercase tracking-[0.24em] ${isDarkMode ? "text-cyan-300" : "text-blue-700"}`}
                >
                  {copy.projects.label}
                </p>
                <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
                  {copy.projects.title}
                </h2>
              </div>
              <p className={`max-w-md ${subduedTone}`}>
                {copy.projects.description}
              </p>
            </motion.div>
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {projects.map((project, index) => {
                const localizedProject = copy.projects.entries[project.id];

                return (
                  <motion.article
                    id={`project-${project.id}`}
                    key={project.id}
                    initial={reduceMotion ? false : { opacity: 0, y: 28 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.12 }}
                    transition={{
                      delay: (index % 3) * 0.08,
                      duration: 0.55,
                    }}
                    whileHover={reduceMotion ? undefined : { y: -5 }}
                    className={`group scroll-mt-28 overflow-hidden rounded-3xl border shadow-xl shadow-black/5 ${panelTone}`}
                  >
                    <div className="relative h-52 overflow-hidden bg-slate-900/20">
                      <Image
                        src={project.image}
                        alt={localizedProject.title}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <span className="absolute right-4 top-4 rounded-full bg-slate-950/70 px-3 py-1 text-xs font-semibold text-white backdrop-blur">
                        {localizedProject.date}
                      </span>
                    </div>
                    <div className="flex min-h-[275px] flex-col p-6">
                      <h3 className="text-xl font-bold leading-snug">
                        {localizedProject.title}
                      </h3>
                      <p
                        className={`mt-3 flex-1 text-sm leading-relaxed ${subduedTone}`}
                      >
                        {localizedProject.description}
                      </p>
                      <ul className="mt-5 flex flex-wrap gap-2">
                        {project.tech.map((tech) => (
                          <li
                            key={tech}
                            className={`rounded-md px-2.5 py-1 text-xs font-semibold ${isDarkMode ? "bg-slate-800 text-cyan-200" : "bg-blue-900/10 text-blue-900"}`}
                          >
                            {tech}
                          </li>
                        ))}
                      </ul>
                      <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 border-t border-current/10 pt-4">
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 text-sm font-bold text-cyan-500 hover:underline"
                        >
                          {copy.projects.source} <ArrowUpRight size={16} />
                        </a>
                        {project.demoUrl && (
                          <a
                            href={project.demoUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 text-sm font-bold text-cyan-500 hover:underline"
                          >
                            {copy.projects.demo} <ArrowUpRight size={16} />
                          </a>
                        )}
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </section>

        <section
          id="contact"
          className="scroll-mt-28 px-4 py-24 sm:px-8 lg:py-32"
        >
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className={`mx-auto max-w-5xl rounded-[2rem] border px-6 py-12 text-center sm:px-12 sm:py-16 ${panelTone}`}
          >
            <p
              className={`text-sm font-bold uppercase tracking-[0.24em] ${isDarkMode ? "text-cyan-300" : "text-blue-700"}`}
            >
              {copy.contact.label}
            </p>
            <h2 className="mt-4 text-3xl font-extrabold sm:text-5xl">
              {copy.contact.title}
            </h2>
            <p className={`mx-auto mt-5 max-w-2xl leading-relaxed ${subduedTone}`}>
              {copy.contact.description}
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <a
                href="https://github.com/NovebrianSP"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-cyan-400 px-6 py-3 font-bold text-slate-950 transition hover:bg-cyan-300"
              >
                {copy.contact.github} <ArrowUpRight size={17} />
              </a>
              <a
                href="https://www.linkedin.com/in/novebrian-setya-purwanto-026717273/"
                target="_blank"
                rel="noreferrer"
                className={`rounded-full border px-6 py-3 font-bold transition hover:bg-white/10 ${isDarkMode ? "border-white/20" : "border-blue-900/20"}`}
              >
                {copy.contact.linkedin}
              </a>
            </div>
          </motion.div>
        </section>
      </div>
    </main>
  );
}
