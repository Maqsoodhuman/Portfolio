import Image from "next/image";
import BrandIcon from "./BrandIcon";
import {
  LIME_MARQUEE,
  TECH_MARQUEE,
  PROJECTS,
  JOBS,
  POSTS,
  MEDIUM_URL,
  FAQS,
} from "@/lib/data";

/* ---------- lime marquee ---------- */
export function LimeMarquee() {
  const items = [...LIME_MARQUEE, ...LIME_MARQUEE];
  return (
    <div
      aria-hidden="true"
      className="overflow-hidden whitespace-nowrap border-y border-[var(--line)] bg-[#c8f542] py-4"
    >
      <div className="anim-mqL font-anton inline-flex gap-14 text-[26px] uppercase tracking-[.03em] text-[#0d0f0c] [animation-duration:22s]">
        {items.map((s, i) => (
          <span key={i}>{s}</span>
        ))}
      </div>
    </div>
  );
}

/* ---------- photo strip ---------- */
const STRIP: Array<{ img: string; pos?: string; cap: string }> = [
  { img: "/images/maqsood-detroit.png", pos: "object-[38%_15%]", cap: "Detroit riverfront, 2025" },
  { img: "/images/maqsood-dl.jpg", pos: "object-[45%_30%]", cap: "Presenting MedRoute, UB, 2026" },
  { img: "/images/maqsood-suscoder-team.jpg", pos: "object-[50%_45%]", cap: "Winning Best AI/ML, UB Hacking, 2026" },
  { img: "/images/maqsood-car.jpg", pos: "object-[45%_45%]", cap: "CAVAS Lab, autonomous vehicle, 2026" },
  { img: "/images/maqsood-redflag.jpg", pos: "object-[50%_40%]", cap: "Demoing Red Flag, Buffalo, 2025" },
  { img: "/images/maqsood-dunes.jpg", pos: "object-[50%_42%]", cap: "Off duty, the dunes, 2025" },
];

export function PhotoStrip() {
  return (
    <section aria-label="Moments from the field" data-theme="light" className="overflow-hidden py-20 sm:py-24 lg:py-[130px]">
      <div id="strip" className="flex w-max gap-4 px-5 will-change-transform sm:gap-[22px] sm:px-8 lg:px-10">
        {STRIP.map((c, i) => (
          <figure key={c.cap} className={`m-0 w-[300px] flex-none sm:w-[340px] ${i % 2 === 1 ? "mt-[46px]" : ""}`}>
            <div className="relative h-[380px] overflow-hidden rounded-md bg-[var(--s1)] sm:h-[430px]">
              <Image src={c.img} alt={c.cap} fill sizes="(max-width: 640px) 300px, 340px" className={`object-cover ${c.pos ?? ""}`} />
            </div>
            <figcaption className="font-jet mt-3 text-xs font-medium uppercase tracking-[.12em] text-[var(--faint)]">
              {c.cap}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

/* ---------- in prod / in research ---------- */
export function Split() {
  return (
    <div id="work" data-theme="dark" className="grid grid-cols-1 border-y border-[var(--line)] lg:grid-cols-2">
      <a
        href="#projects"
        data-rv
        className="group block border-b border-[var(--line)] p-6 py-14 hover:bg-[var(--hoverbg)] focus-visible:[outline:2px_solid_var(--accent)] focus-visible:[outline-offset:-3px] sm:p-10 sm:py-16 lg:border-b-0 lg:border-r lg:py-20"
      >
        <h2 className="font-anton text-[clamp(60px,7vw,120px)] uppercase leading-[.92]">
          In
          <br />
          <span className="txt-outline-accent">Prod</span>
        </h2>
        <p className="mt-[26px] max-w-[380px] text-base leading-[1.6] text-[var(--muted)] [text-wrap:pretty]">
          Platforms serving <strong className="font-bold text-[var(--fg)]">500K+ customers</strong>: event-driven AWS,
          GenAI assistants on Bedrock, pipelines that survive storm season.
        </p>
        <div className="font-jet mt-[26px] text-xs font-medium tracking-[.14em] text-[var(--accent)]">
          /PRODUCTION{" "}
          <span
            aria-hidden="true"
            className="inline-block group-hover:[transform:translateX(6px)]"
            style={{ transition: "transform .3s ease" }}
          >
            →
          </span>
        </div>
      </a>
      <a
        href="#writing"
        data-rv
        className="group block p-6 py-14 hover:bg-[var(--hoverbg)] focus-visible:[outline:2px_solid_var(--accent)] focus-visible:[outline-offset:-3px] sm:p-10 sm:py-16 lg:py-20"
      >
        <h2 className="font-anton text-[clamp(60px,7vw,120px)] uppercase leading-[.92]">
          In
          <br />
          <span className="txt-outline-accent">Research</span>
        </h2>
        <p className="mt-[26px] max-w-[380px] text-base leading-[1.6] text-[var(--muted)] [text-wrap:pretty]">
          Published in <strong className="font-bold text-[var(--fg)]">molecular property prediction</strong>; active
          work in clinical sensing and digital-twin autonomous vehicles.
        </p>
        <div className="font-jet mt-[26px] text-xs font-medium tracking-[.14em] text-[var(--accent)]">
          /RESEARCH{" "}
          <span
            aria-hidden="true"
            className="inline-block group-hover:[transform:translateX(6px)]"
            style={{ transition: "transform .3s ease" }}
          >
            →
          </span>
        </div>
      </a>
    </div>
  );
}

/* ---------- stats ---------- */
const STATS = [
  ["4+", "Years in production"],
  ["100+", "APIs & pipelines shipped"],
  ["3×", "Edge latency reduction"],
  ["4.0", "GPA · MS CS, AI/ML"],
] as const;

export function Stats() {
  return (
    <div className="grid grid-cols-2 border-b border-[var(--line)] lg:grid-cols-4">
      {STATS.map(([n, l], i) => (
        <div
          key={l}
          data-rv
          className={`border-[var(--line)] p-6 py-7 sm:p-8 sm:py-9 lg:p-10 lg:py-11 ${i % 2 === 0 ? "border-r" : ""} ${i === 1 ? "lg:border-r" : ""} ${i >= 2 ? "border-t lg:border-t-0" : ""}`}
        >
          <div className="font-anton text-[clamp(46px,11vw,74px)] leading-none text-[var(--accent)]">{n}</div>
          <div className="font-jet mt-2 text-[10px] font-medium uppercase tracking-[.14em] text-[var(--faint)] sm:text-[11px]">
            {l}
          </div>
        </div>
      ))}
    </div>
  );
}

/* ---------- projects ---------- */
export function Projects() {
  return (
    <>
      <div id="projects" data-theme="light" className="mx-auto max-w-[1250px] px-5 pb-10 pt-24 sm:px-8 lg:px-10 lg:pt-[120px]">
        <div data-rv className="flex flex-wrap items-end justify-between gap-8">
          <h2 className="font-anton text-[clamp(54px,6vw,100px)] uppercase leading-[.92]">
            Projects
            <br />
            <span className="txt-outline">Hall of Fame</span>
          </h2>
          <p className="max-w-[300px] text-sm leading-[1.6] text-[var(--faint)] [text-wrap:pretty]">
            Systems built end-to-end, from prompt engineering to fault-tolerant deploys.
          </p>
        </div>
      </div>
      <div className="mx-auto grid max-w-[1250px] grid-cols-1 gap-4 px-5 pb-24 pt-[30px] sm:grid-cols-2 sm:gap-[22px] sm:px-8 lg:grid-cols-3 lg:px-10 lg:pb-[120px]">
        {PROJECTS.map((p, i) => {
          const card = (
            <div
              className="rounded-lg group-hover:[transform:translateY(-8px)] group-hover:[box-shadow:0_22px_44px_-18px_rgba(0,0,0,.4)]"
              style={{ transition: "transform .4s cubic-bezier(.19,1,.22,1), box-shadow .4s ease" }}
            >
              <div className="overflow-hidden rounded-lg border border-[var(--line)] group-hover:border-[var(--accent)]">
                {p.img ? (
                  <div className="relative h-[200px] border-b border-[var(--line)]">
                    <Image
                      src={p.img}
                      alt={`${p.name} project photo`}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px"
                      className={`object-cover ${p.imgPos ?? ""} transition-transform duration-700 group-hover:scale-[1.04]`}
                    />
                  </div>
                ) : (
                  <div className="ph-stripes relative flex h-[200px] items-end justify-between overflow-hidden border-b border-[var(--line)] px-[22px] pb-4">
                    <span aria-hidden="true" className="font-anton txt-outline select-none text-[110px] leading-[.8]">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="font-jet mb-1 text-[10px] font-medium uppercase tracking-[.14em] text-[var(--muted)]">
                      {p.year}
                    </span>
                  </div>
                )}
                <div className="px-[26px] pb-7 pt-6">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="font-anton text-[26px] uppercase text-[var(--fg)] group-hover:text-[var(--accent)]">
                      {p.name}
                    </h3>
                    <span className="font-jet shrink-0 text-xs font-medium text-[var(--accent)]">
                      {p.link ? `${p.year} ↗` : p.year}
                    </span>
                  </div>
                  <p className="mt-2.5 text-sm leading-[1.55] text-[var(--muted)] [text-wrap:pretty]">{p.desc}</p>
                  <div className="font-jet mt-3.5 text-[11px] font-medium uppercase tracking-[.08em] text-[var(--faint)]">
                    {p.tags}
                  </div>
                </div>
              </div>
            </div>
          );
          return p.link ? (
            <div key={p.name} data-rv className="group relative">
              <a
                href={p.link}
                target="_blank"
                rel="noopener noreferrer"
                className="block rounded-lg focus-visible:[outline:2px_solid_var(--accent)] focus-visible:[outline-offset:4px]"
              >
                {card}
              </a>
              {p.award && (
                <a
                  href={p.award.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-jet absolute left-3 top-3 rounded-full bg-[#c8f542] px-3 py-1.5 text-[11px] font-medium text-[#0d0f0c] hover:underline focus-visible:[outline:2px_solid_#0d0f0c] group-hover:[transform:translateY(-8px)]"
                  style={{ transition: "transform .4s cubic-bezier(.19,1,.22,1)" }}
                >
                  {p.award.label} ↗
                </a>
              )}
            </div>
          ) : (
            <div key={p.name} data-rv className="group rounded-lg">
              {card}
            </div>
          );
        })}
      </div>
    </>
  );
}

/* ---------- tech marquee with real logos ---------- */
export function TechMarquee() {
  const items = [...TECH_MARQUEE, ...TECH_MARQUEE];
  return (
    <div
      aria-hidden="true"
      className="overflow-hidden whitespace-nowrap border-y border-[var(--line)] py-3.5"
    >
      <div className="anim-mqR font-jet inline-flex items-center gap-11 text-[15px] font-medium uppercase tracking-[.1em] text-[var(--dim)] [animation-duration:30s]">
        {items.map(([icon, label], i) => (
          <span key={i} className="inline-flex items-center gap-3">
            {icon && <BrandIcon name={icon} className="h-[19px] w-[19px] fill-[var(--dim)]" />}
            {label}
            <span className="ml-8">·</span>
          </span>
        ))}
      </div>
    </div>
  );
}

/* ---------- career timeline ---------- */
const CHIPS = [
  "AWS Certified Solutions Architect",
  "Databricks Spark Developer",
  "Best AI/ML, UB Hacking ’26",
  "Shooting Star Award, LTIMindtree ’24",
  "arXiv 2602.22405 · MolFM-Lite",
];

export function Timeline() {
  return (
    <section id="stack" data-theme="dark" className="mx-auto max-w-[1250px] px-5 py-20 sm:px-8 lg:px-10 lg:py-[120px]">
      <h2 data-rv className="font-anton mb-10 text-[clamp(54px,6vw,100px)] uppercase leading-[.92] lg:mb-[60px]">
        Career
        <br />
        <span className="txt-outline">Timeline</span>
      </h2>
      {JOBS.map((j) => (
        <div
          key={j.org}
          data-rv
          className="group grid grid-cols-1 items-baseline gap-2.5 border-t border-[var(--line)] py-[34px] lg:grid-cols-[200px_1fr_3fr] lg:gap-9"
        >
          <span className="font-jet text-[13px] font-medium tracking-[.08em] text-[var(--accent)]">{j.when}</span>
          <div className="group-hover:[transform:translateX(4px)]" style={{ transition: "transform .3s ease" }}>
            <h3 className="text-[22px] font-bold text-[var(--fg)] group-hover:text-[var(--accent)]">{j.org}</h3>
            <div className="font-jet mt-1.5 text-[13px] text-[var(--faint)]">{j.role}</div>
          </div>
          <p className="m-0 text-[15px] leading-[1.65] text-[var(--muted)] [text-wrap:pretty]">{j.blurb}</p>
        </div>
      ))}
      <div data-rv className="mt-14 flex flex-wrap gap-3.5">
        {CHIPS.map((c) => (
          <span
            key={c}
            className="font-jet rounded-full border border-[var(--chip)] px-[18px] py-2.5 text-xs font-medium tracking-[.06em] text-[var(--muted)] hover:border-[var(--accent)] hover:text-[var(--fg)]"
          >
            {c}
          </span>
        ))}
      </div>
    </section>
  );
}

/* ---------- field notes / writing (Medium) ---------- */
export function Writing() {
  return (
    <section id="writing" className="mx-auto max-w-[1250px] border-t border-[var(--line)] px-5 py-20 sm:px-8 lg:px-10 lg:py-[120px]">
      <div data-rv className="mb-10 flex flex-wrap items-end justify-between gap-6 sm:gap-8 lg:mb-[50px]">
        <h2 className="font-anton text-[clamp(54px,6vw,100px)] uppercase leading-[.92]">
          Field
          <br />
          <span className="txt-outline">Notes</span>
        </h2>
        <a
          href={MEDIUM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-2.5 self-center rounded-full border border-[var(--chip)] px-6 py-3 text-sm font-semibold text-[var(--fg)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] focus-visible:[outline:2px_solid_var(--accent)] focus-visible:[outline-offset:3px]"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true" className="h-[18px] w-[18px] fill-current">
            <path d="M13.54 12a6.8 6.8 0 0 1-6.77 6.82A6.8 6.8 0 0 1 0 12a6.8 6.8 0 0 1 6.77-6.82A6.8 6.8 0 0 1 13.54 12zm7.42 0c0 3.54-1.51 6.42-3.38 6.42s-3.39-2.88-3.39-6.42 1.52-6.42 3.39-6.42S20.96 8.46 20.96 12zM24 12c0 3.17-.53 5.75-1.19 5.75-.66 0-1.19-2.58-1.19-5.75s.53-5.75 1.19-5.75C23.47 6.25 24 8.83 24 12z" />
          </svg>
          Follow on Medium
          <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">↗</span>
        </a>
      </div>
      {POSTS.map((w, i) => (
        <a
          key={w.title}
          href={w.url ?? MEDIUM_URL}
          target="_blank"
          rel="noopener noreferrer"
          data-rv
          className="group grid grid-cols-[auto_1fr] items-baseline gap-x-4 gap-y-2 border-t border-[var(--line)] py-6 focus-visible:[outline:2px_solid_var(--accent)] focus-visible:[outline-offset:-3px] sm:grid-cols-[auto_1fr_auto] sm:gap-[30px] sm:py-7"
        >
          <span className="font-jet text-sm font-medium tabular-nums text-[var(--faint)] group-hover:text-[var(--accent)]">
            {String(i + 1).padStart(2, "0")}
          </span>
          <h3 className="col-start-2 min-w-0 text-[clamp(20px,2.6vw,34px)] font-semibold tracking-[-.01em] text-[var(--fg)] [text-wrap:balance] group-hover:text-[var(--accent)]">
            {w.title}
          </h3>
          <span className="font-jet col-start-2 flex shrink-0 flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium tracking-[.1em] text-[var(--faint)] sm:col-start-3 sm:flex-nowrap sm:whitespace-nowrap">
            <span>{w.meta}</span>
            <span aria-hidden="true" className="text-[var(--dim)]">·</span>
            <span>{w.read}</span>
            <span aria-hidden="true" className="inline-block text-[var(--accent)] opacity-0 [transform:translateX(-6px)] transition-[transform,opacity] duration-300 group-hover:translate-x-0 group-hover:opacity-100">→</span>
          </span>
        </a>
      ))}
    </section>
  );
}

/* ---------- faq ---------- */
export function Faq() {
  return (
    <section id="faq" className="mx-auto max-w-[1250px] border-t border-[var(--line)] px-5 py-20 sm:px-8 lg:px-10 lg:py-[120px]">
      <h2 data-rv className="font-anton mb-10 text-[clamp(54px,6vw,100px)] uppercase leading-[.92] lg:mb-[60px]">
        Quick
        <br />
        <span className="txt-outline">Answers</span>
      </h2>
      {FAQS.map(({ q, a }) => (
        <div
          key={q}
          data-rv
          className="grid grid-cols-1 items-baseline gap-2.5 border-t border-[var(--line)] py-[34px] lg:grid-cols-[2fr_3fr] lg:gap-9"
        >
          <h3 className="text-[22px] font-bold text-[var(--fg)] [text-wrap:balance]">{q}</h3>
          <p className="m-0 text-[15px] leading-[1.65] text-[var(--muted)] [text-wrap:pretty]">{a}</p>
        </div>
      ))}
    </section>
  );
}

/* ---------- contact ---------- */
export function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden border-t border-[var(--line)] px-5 pb-12 pt-24 text-center sm:px-8 lg:px-10 lg:pb-[60px] lg:pt-[140px]">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_100%,rgba(200,245,66,.09),transparent_65%)]" />
      <div data-rv className="font-jet relative text-[13px] font-medium uppercase tracking-[.16em] text-[var(--accent)]">
        Open to full-time roles · freelance · talks
      </div>
      <h2 data-rv className="font-anton relative mt-6 text-[clamp(64px,13vw,220px)] uppercase leading-[.9]">
        Let&rsquo;s
        <br />
        <span className="txt-outline-accent2">Build</span>
      </h2>
      <div data-rv className="relative mt-9 flex flex-wrap justify-center gap-3 sm:mt-11 sm:gap-4">
        <a
          href="mailto:maqsoodhuman@gmail.com"
          className="rounded-full bg-[var(--accent)] px-[34px] py-4 text-[15px] font-semibold text-[#0d0f0c] hover:[transform:scale(1.05)] focus-visible:[outline:2px_solid_var(--accent)] focus-visible:[outline-offset:3px]"
          style={{ transition: "transform .2s ease" }}
        >
          maqsoodhuman@gmail.com
        </a>
        <a
          href="https://linkedin.com/in/maqsoodhuman"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn profile (opens in a new tab)"
          className="group rounded-full border border-[var(--chip)] px-[34px] py-4 text-[15px] font-semibold text-[var(--fg)] hover:border-[var(--accent)] focus-visible:[outline:2px_solid_var(--accent)] focus-visible:[outline-offset:3px]"
        >
          LinkedIn{" "}
          <span
            aria-hidden="true"
            className="inline-block group-hover:[transform:translate(3px,-3px)]"
            style={{ transition: "transform .3s ease" }}
          >
            ↗
          </span>
        </a>
        <a
          href="https://github.com/Maqsoodhuman"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub profile (opens in a new tab)"
          className="group rounded-full border border-[var(--chip)] px-[34px] py-4 text-[15px] font-semibold text-[var(--fg)] hover:border-[var(--accent)] focus-visible:[outline:2px_solid_var(--accent)] focus-visible:[outline-offset:3px]"
        >
          GitHub{" "}
          <span
            aria-hidden="true"
            className="inline-block group-hover:[transform:translate(3px,-3px)]"
            style={{ transition: "transform .3s ease" }}
          >
            ↗
          </span>
        </a>
      </div>
      <div data-rv className="font-jet relative mt-20 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 border-t border-[var(--line)] pt-[22px] text-center text-[11px] font-medium uppercase tracking-[.12em] text-[var(--dim)] sm:justify-between sm:gap-3 sm:text-left lg:mt-[120px]">
        <span>© 2026 Mohammed Maqsood Ahmed</span>
        <span>Always bringing the fight.</span>
        <span>Buffalo, NY · 42.88°N 78.87°W</span>
      </div>
    </section>
  );
}
