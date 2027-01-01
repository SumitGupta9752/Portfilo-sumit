import { useRef, type CSSProperties } from "react";
import { useGSAP } from "../../lib/useGSAP";
import { gsap } from "../../lib/smoothScroll";
import { useCoarsePointer, useMediaQuery, usePrefersReducedMotion } from "../../lib/hooks";

type IconKind =
  | "lens"
  | "voice"
  | "study"
  | "collab"
  | "warehouse"
  | "shield"
  | "calendar"
  | "pulse";

type ProjectLink = {
  href: string;
  label: string;
};

type Project = {
  index: string;
  title: string;
  category: string;
  stack: string;
  blurb: string;
  year: string;
  tint: string;
  surface: string;
  icon: IconKind;
  links?: ProjectLink[];
};

const PROJECTS: Project[] = [
  {
    index: "01",
    title: "STARTUPWORLD",
    category: "Flutter Mobile & Web Platform",
    stack: "Flutter · Dart · Provider · REST APIs",
    blurb:
      "Built mobile and web apps for an IT training and internship platform featuring a student task manager, study material access, and an intern rewards system.",
    year: "2025",
    tint: "#ece8df",
    surface:
      "radial-gradient(120% 90% at 20% 15%, #232220 0%, #0e0d0c 55%), linear-gradient(135deg, #171614, #0a0908)",
    icon: "lens",
    links: [{ href: "https://startupworld.in/", label: "Live Site" }],
  },
  {
    index: "02",
    title: "KRISHIKA",
    category: "Agri-Commerce & Admin Platform",
    stack: "Flutter · Firebase · IoT · Cashfree API",
    blurb:
      "Engineered a marketplace for 1,000+ farmers and vendors with crop monitoring, ordering, real-time notifications, and secure payments.",
    year: "2025",
    tint: "#c7c2b8",
    surface:
      "radial-gradient(110% 80% at 80% 10%, #1e1d1a 0%, #0c0b0a 60%), linear-gradient(135deg, #15140f, #0a0908)",
    icon: "voice",
  },
  {
    index: "03",
    title: "MOODMATE AI",
    category: "Emotional Wellness App",
    stack: "Flutter · Speech-to-Text · AI/ML · Firebase",
    blurb:
      "Built a wellness app used by 500+ users for mood tracking and analysis with voice input, sentiment-backed insights, and conversational UX.",
    year: "2025",
    tint: "#a7a299",
    surface:
      "radial-gradient(120% 90% at 70% 30%, #201f1c 0%, #0d0c0b 60%), linear-gradient(135deg, #161512, #0a0908)",
    icon: "study",
  },
  {
    index: "04",
    title: "TEVENT",
    category: "Event Services Marketplace",
    stack: "Flutter · Dart · Riverpod · Firebase · Django REST",
    blurb:
      "Marketplace connecting event hosts, vendors, and planners with role-based onboarding, location discovery, push notifications, Razorpay subscriptions, and English/Hindi localization.",
    year: "2026",
    tint: "#d9e69a",
    surface:
      "radial-gradient(120% 90% at 30% 80%, #1d2016 0%, #0c0b0a 60%), linear-gradient(135deg, #141610, #0a0908)",
    icon: "collab",
    links: [
      { href: "https://www.tevent.in/", label: "Live Site" },
      { href: "https://github.com/SumitGupta9752/Tevent", label: "GitHub" },
    ],
  },
  {
    index: "05",
    title: "STOCKPILOT",
    category: "Warehouse Management System",
    stack: "Next.js · TypeScript · React · PostgreSQL · Zod",
    blurb:
      "End-to-end warehouse system with purchasing, goods receipt, transfers, dispatch, vendor payments, append-only stock ledger, weighted-average costing, JWT RBAC, and barcode scanning.",
    year: "2026",
    tint: "#ece8df",
    surface:
      "radial-gradient(115% 85% at 75% 15%, #22241c 0%, #0d0d0b 58%), linear-gradient(135deg, #161712, #0a0908)",
    icon: "warehouse",
    links: [
      { href: "https://stock-polit-wms.vercel.app/login", label: "Live Demo" },
      { href: "https://github.com/SumitGupta9752/StockPilot-WMS", label: "GitHub" },
    ],
  },
  {
    index: "06",
    title: "AI PRIVACY MESH",
    category: "Data Anonymization Backend · Taank360",
    stack: "Async APIs · Masking · Tokenization · Audit Logging",
    blurb:
      "Built an AI-powered privacy mesh with asynchronous API architecture, sensitive-data detection, masking, tokenization, and full audit logging.",
    year: "2026",
    tint: "#c7c2b8",
    surface:
      "radial-gradient(120% 90% at 25% 20%, #20201f 0%, #0d0c0b 60%), linear-gradient(135deg, #151514, #0a0908)",
    icon: "shield",
    links: [{ href: "https://taank360.in/", label: "Taank360" }],
  },
  {
    index: "07",
    title: "ASSET BOOKING & INVENTORY",
    category: "Reservation Backend · Taank360",
    stack: "REST APIs · Relational DB · Reservation Workflows",
    blurb:
      "Developed an asset booking and inventory management system featuring reservation APIs, availability checks, relational schemas, and transaction-safe workflows.",
    year: "2026",
    tint: "#a7a299",
    surface:
      "radial-gradient(110% 85% at 75% 75%, #1e1d1b 0%, #0c0b0a 60%), linear-gradient(135deg, #151412, #0a0908)",
    icon: "calendar",
    links: [{ href: "https://taank360.in/", label: "Taank360" }],
  },
  {
    index: "08",
    title: "LOG AGGREGATION ENGINE",
    category: "Monitoring & Alerting · Taank360",
    stack: "Log Ingestion · Alerting · Structured Logging",
    blurb:
      "Built a centralized log ingestion and alerting engine with severity classification, repeated-critical-event alerts, and structured application logging.",
    year: "2026",
    tint: "#837e75",
    surface:
      "radial-gradient(120% 90% at 20% 80%, #1b1a18 0%, #0c0b0a 60%), linear-gradient(135deg, #141311, #0a0908)",
    icon: "pulse",
    links: [{ href: "https://taank360.in/", label: "Taank360" }],
  },
];

export default function Work() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const coarse = useCoarsePointer();
  const narrow = useMediaQuery("(max-width: 767px)");
  const reduced = usePrefersReducedMotion();
  // single source of truth: stack vertically (no pin) on small screens, touch
  // devices, or when reduced motion is requested — pin/scrub otherwise.
  const stacked = coarse || narrow || reduced;

  useGSAP(() => {
    if (stacked) return;
    const trackEl = track.current!;
    const getScroll = () => trackEl.scrollWidth - window.innerWidth;

    const tween = gsap.to(trackEl, {
      x: () => -getScroll(),
      ease: "none",
      scrollTrigger: {
        trigger: section.current,
        start: "top top",
        end: () => `+=${getScroll()}`,
        pin: true,
        scrub: 1, // inertia / smoothing on the horizontal track
        invalidateOnRefresh: true,
        anticipatePin: 1,
      },
    });

    // progress bar
    const bar = section.current!.querySelector("[data-work-bar]") as HTMLElement;
    gsap.to(bar, {
      scaleX: 1,
      ease: "none",
      scrollTrigger: {
        trigger: section.current,
        start: "top top",
        end: () => `+=${getScroll()}`,
        scrub: true,
      },
    });

    return () => {
      tween.kill();
    };
  }, [stacked]);

  return (
    <section id="work" ref={section} className="relative overflow-hidden bg-ink">
      {/* header — in flow on mobile, overlays the pinned track on desktop */}
      <div className="pointer-events-none z-20 flex items-start justify-between px-(--gutter) pt-28 pb-2 md:absolute md:inset-x-0 md:top-0 md:pb-0 md:pt-28">
        <p className="label">
          <span className="text-acid">[02]</span>
          <br />
          Selected work
        </p>
        {!stacked && (
          <p className="label hidden text-right md:block">
            Drag · Scroll
            <br />
            {PROJECTS.length} projects
          </p>
        )}
      </div>

      {/* track — horizontal (pinned) on desktop, vertical stack otherwise */}
      <div
        ref={track}
        className={
          stacked
            ? "flex flex-col gap-14 px-(--gutter) pb-24 pt-2"
            : "flex h-[100svh] items-center gap-[6vw] px-(--gutter) will-change-transform"
        }
        style={stacked ? undefined : { width: "max-content" }}
      >
        {/* intro plate */}
        <div
          className={`flex shrink-0 flex-col justify-end ${stacked ? "w-full" : "h-[70vh] w-[60vw]"}`}
        >
          <h2 className="text-h2 font-display leading-[0.9]">
            Things I&rsquo;ve
            <br />
            <span className="font-serif font-normal italic text-acid">shipped</span>.
          </h2>
          <p className="mt-6 max-w-[36ch] text-body text-bone-dim">
            Selected builds across full-stack web apps, mobile platforms, backend systems, and AI-powered tools.
          </p>
        </div>

        {PROJECTS.map((p) => (
          <Card key={p.index} project={p} stacked={stacked} />
        ))}

        {/* end plate */}
        <div
          className={`flex shrink-0 flex-col justify-center ${stacked ? "w-full py-6" : "h-[70vh] w-[42vw]"}`}
        >
          <p className="label mb-4">More on request</p>
          <a
            href="#contact"
            data-cursor="view"
            data-cursor-label="Say hi"
            className="text-h3 font-display leading-none transition-colors hover:text-acid"
          >
            Let&rsquo;s<br />talk →
          </a>
        </div>
      </div>

      {/* scrub progress (horizontal mode only) */}
      {!stacked && (
        <div className="absolute inset-x-(--gutter) bottom-8 z-20 hidden h-px bg-bone/15 md:block">
          <div data-work-bar className="h-full w-full origin-left scale-x-0 bg-acid" />
        </div>
      )}
    </section>
  );
}

function Card({ project, stacked }: { project: Project; stacked: boolean }) {
  return (
    <article
      data-cursor="view"
      data-cursor-label="View"
      className={`group relative shrink-0 overflow-hidden rounded-[2px] ${
        stacked ? "min-h-[56vh] w-full" : "h-[70vh] w-[clamp(320px,46vw,640px)]"
      }`}
      style={{ background: project.surface }}
    >
      {/* accent edge that grows on hover */}
      <span
        className="absolute left-0 top-0 z-10 h-1 w-0 transition-all duration-700 ease-expo group-hover:w-full"
        style={{ background: project.tint }}
      />

      <div className="relative flex h-full flex-col justify-between p-8 md:p-10">
        <div className="flex items-start justify-between font-mono text-label uppercase tracking-[0.16em] text-bone-dim">
          <span style={{ color: project.tint }}>{project.index}</span>
          <span>{project.year}</span>
        </div>

        <div data-card-meta className="pt-8">
          <ProjectIcon
            kind={project.icon}
            className="mb-4 h-8 w-8 transition-transform duration-700 ease-expo group-hover:-translate-y-1"
            style={{ color: project.tint }}
          />
          <p className="label mb-3">{project.category}</p>
          <h3 className="font-display text-[clamp(1.5rem,3.4vw,3.25rem)] leading-[0.95] wrap-break-word transition-transform duration-700 ease-expo group-hover:-translate-y-1">
            {project.title}
          </h3>
          <p className="mt-4 max-w-[44ch] text-body leading-snug text-bone-dim opacity-100 transition-all duration-700 ease-expo md:opacity-0 md:group-hover:opacity-100">
            {project.blurb}
          </p>
          <p className="mt-4 font-mono text-micro uppercase tracking-[0.16em]" style={{ color: project.tint }}>
            {project.stack}
          </p>
          {project.links && project.links.length > 0 && (
            <div className="relative z-10 mt-4 flex flex-wrap items-center gap-3">
              {project.links.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  data-cursor="hover"
                  className="inline-flex items-center gap-1 rounded-full border border-bone/20 px-3 py-1 font-mono text-micro uppercase tracking-[0.16em] transition-colors hover:border-acid hover:text-acid"
                  style={{ color: project.tint }}
                >
                  {item.label} ↗
                </a>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* hover wash */}
      <span
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100"
        style={{
          background: `radial-gradient(80% 60% at 50% 100%, ${project.tint}14, transparent 70%)`,
        }}
      />
    </article>
  );
}

// one small line-icon per project, matching what it actually does rather than
// a generic badge — kept in the same thin-stroke language as the rest of the
// site's iconography (mic/speaker/send in Assistant.tsx).
function ProjectIcon({
  kind,
  className,
  style,
}: {
  kind: IconKind;
  className?: string;
  style?: CSSProperties;
}) {
  const shared = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.4,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };
  return (
    <svg className={className} style={style} {...shared}>
      {kind === "lens" && (
        <>
          <circle cx="10.2" cy="10.2" r="6.7" />
          <path d="M15.2 15.2 21 21" />
        </>
      )}
      {kind === "voice" && (
        <>
          <path d="M3 12h.01" />
          <path d="M7.5 8.5v7" />
          <path d="M12 4.5v15" />
          <path d="M16.5 8.5v7" />
          <path d="M21 12h.01" />
        </>
      )}
      {kind === "study" && (
        <path d="M2.5 4.5h6a3.5 3.5 0 0 1 3.5 3.5v13a2.5 2.5 0 0 0-2.5-2.5h-7zM21.5 4.5h-6A3.5 3.5 0 0 0 12 8v13a2.5 2.5 0 0 1 2.5-2.5h7z" />
      )}
      {kind === "collab" && (
        <>
          {/* two cursor arrows, clearly offset — reads as "live, multiple
              collaborators" rather than a single pointer */}
          <path
            d="M3 3l7.07 16.97 2.51-7.39L21 12 3 3z"
            transform="translate(-2,-2) scale(0.55)"
            fill="currentColor"
            stroke="#0f0e0c"
            strokeWidth={1}
            opacity={0.4}
          />
          <path
            d="M3 3l7.07 16.97 2.51-7.39L21 12 3 3z"
            transform="translate(7,7) scale(0.55)"
            fill="currentColor"
            stroke="#0f0e0c"
            strokeWidth={1}
          />
        </>
      )}
      {kind === "warehouse" && (
        <>
          <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
          <path d="m3.3 7 8.7 5 8.7-5" />
          <path d="M12 22V12" />
        </>
      )}
      {kind === "shield" && (
        <>
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          <path d="m9 12 2 2 4-4" />
        </>
      )}
      {kind === "calendar" && (
        <>
          <rect x="3" y="4" width="18" height="18" rx="2" />
          <path d="M16 2v4M8 2v4M3 10h18" />
        </>
      )}
      {kind === "pulse" && <path d="M3 12h4l2.5-6 4.5 12 2.5-6H21" />}
    </svg>
  );
}
