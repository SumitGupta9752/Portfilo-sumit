import { useRef, useState } from "react";
import { useGSAP } from "../../lib/useGSAP";
import { gsap } from "../../lib/smoothScroll";
import { Reveal } from "../ui/Reveal";

// Portrait lives in /public so it can be swapped without a rebuild.
// If it's missing, the monogram fallback below shows instead.
const portraitJpg = "/portrait.jpg";
const portraitWebp = "/portrait.webp";

const STATS = [
  { value: 8, suffix: ".74", label: "B.Tech GPA" },
  { value: 1500, suffix: "+", label: "Users served" },
  { value: 95, suffix: "%", label: "Task app test coverage" },
  { value: 40, suffix: "%", label: "Productivity lift" },
];

const TIMELINE = [
  {
    range: "2025 — Present",
    role: "Software Developer Intern",
    org: "Naman Digital Pvt. Ltd. · Bhopal",
    note: "Built a full-stack desktop task management app in Python/Tkinter with CRUD, reminders, testing, and productivity-focused features.",
  },
  {
    range: "2022 — 2026",
    role: "B.Tech Computer Science Student",
    org: "Sanjeev Agarwal Global Educational University · Bhopal",
    note: "Studying software engineering, databases, cloud computing, and algorithms while building hands-on full-stack and mobile projects.",
  },
  {
    range: "2024 — 2025",
    role: "Independent Product Builder",
    org: "Flutter & Full-Stack Projects",
    note: "Delivered apps for education, wellness, and agri-commerce using Flutter, Firebase, APIs, and modern UI patterns.",
  },
];

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useGSAP(
    () => {
      const obj = { v: 0 };
      gsap.to(obj, {
        v: value,
        duration: 2,
        ease: "power3.out",
        scrollTrigger: { trigger: ref.current, start: "top 90%" },
        onUpdate: () => {
          if (ref.current) ref.current.textContent = String(Math.round(obj.v));
        },
      });
    },
    [],
    // reduced motion: show the final number immediately
    () => {
      if (ref.current) ref.current.textContent = String(value);
    },
  );
  return (
    <span className="tabular-nums">
      <span ref={ref}>0</span>
      {suffix}
    </span>
  );
}

export default function About() {
  const [imgOk, setImgOk] = useState(true);

  return (
    <section id="about" className="relative bg-coal px-(--gutter) py-[14vh] md:py-[20vh]">
      <div className="grid grid-cols-12 gap-x-6 gap-y-14">
        {/* portrait — sticky, offset left, asymmetric */}
        <div className="col-span-12 md:col-span-5">
          <div className="md:sticky md:top-28">
            <p className="label mb-8">
              <span className="text-acid">[04]</span>
              <br />
              About
            </p>

            <figure
              data-cursor="hover"
              className="group relative aspect-4/5 w-full max-w-104 overflow-hidden rounded-[3px] bg-[radial-gradient(120%_90%_at_30%_20%,#35322e,#0e0d0b)]"
            >
              {/* monogram fallback (shows if the portrait is missing) */}
              <span className="absolute inset-0 flex items-center justify-center font-display text-mega leading-none text-bone/10">
                SG
              </span>

              {imgOk && (
                <picture>
                  <source srcSet={portraitWebp} type="image/webp" />
                  <img
                    src={portraitJpg}
                    alt="Sumit Gupta"
                    width={880}
                    height={1100}
                    loading="lazy"
                    decoding="async"
                    onError={() => setImgOk(false)}
                    className="absolute inset-0 h-full w-full object-cover grayscale transition-all duration-700 ease-expo group-hover:scale-[1.03] group-hover:grayscale-0"
                  />
                </picture>
              )}

              {/* acid duotone wash + grain seat */}
              <span className="pointer-events-none absolute inset-0 bg-acid opacity-0 mix-blend-color transition-opacity duration-700 group-hover:opacity-25" />
              <span className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgba(10,9,8,0.7),transparent_55%)]" />

              <figcaption className="absolute inset-x-0 bottom-0 flex items-center justify-between p-5 font-mono text-micro uppercase tracking-[0.16em] text-bone\">
                <span>Sumit Gupta</span>
                <span className="text-acid\">India</span>\n              </figcaption>
            </figure>
          </div>
        </div>

        {/* bio + experience timeline, pushed right */}
        <div className="col-span-12 md:col-span-6 md:col-start-7">
          <SplitHeading />

          <Reveal as="p" className="mt-8 max-w-[52ch] text-lead font-light leading-[1.45] text-bone-dim\">
            Computer Science student and developer with strong full-stack experience in Python, Django,
            React, Node.js, and Flutter. I enjoy building responsive, scalable products that combine
            clean UI, reliable APIs, and practical problem-solving.
          </Reveal>

          {/* experience timeline */}
          <ul className="mt-16 border-t edge">
            {TIMELINE.map((t) => (
              <li
                key={t.range}
                className="group grid grid-cols-12 gap-x-4 gap-y-1 border-b edge py-6 transition-colors"
              >
                <span className="col-span-12 font-mono text-micro uppercase tracking-[0.16em] text-ash md:col-span-3">
                  {t.range}
                </span>
                <div className="col-span-12 md:col-span-9">
                  <p className="font-display text-h3 leading-none text-bone transition-colors duration-500 group-hover:text-acid">
                    {t.role}
                  </p>
                  <p className="mt-2 text-body text-bone-dim">{t.org}</p>
                  <p className="mt-1 max-w-[48ch] text-body text-ash">{t.note}</p>
                </div>
              </li>
            ))}
          </ul>

          <p className="mt-8 max-w-[52ch] text-body text-ash">
            Sanjeev Agarwal Global Educational University · B.Tech Computer Science &amp; Engineering · GPA 8.74 · Coursework in data structures, algorithms, databases, software engineering, and cloud computing.
          </p>
          <p className="mt-4 max-w-[52ch] text-body text-ash">
            Certifications: Expert in Django Python (SkillUp) · AI Builder Lab Certificate (Google for Developers).
          </p>
        </div>
      </div>

      {/* stat band — breaks the column rhythm */}
      <div className="mt-24 grid grid-cols-2 gap-px border edge bg-bone/6 md:mt-32 md:grid-cols-4">
        {STATS.map((s) => (
          <div key={s.label} className="bg-coal p-7 md:p-9">
            <p className="font-display text-h2 leading-none text-bone">
              <Counter value={s.value} suffix={s.suffix} />
            </p>
            <p className="label mt-4">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function SplitHeading() {
  return (
    <h2 className="text-h2 font-display leading-[0.92]">
      Developer
      <br />
      <span className="font-serif font-normal italic text-acid">who ships</span>.
    </h2>
  );
}
