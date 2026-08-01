import Magnetic from "../ui/Magnetic";
import { SplitReveal } from "../ui/Reveal";
import { CONTACT_EMAIL, CONTACT_GITHUB, CONTACT_LINKEDIN, getProfessionalContactHref, openContactMail } from "../../lib/contact";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer
      id="contact"
      className="relative flex min-h-svh flex-col justify-between overflow-hidden bg-void px-(--gutter) pb-8 pt-[16vh]"
    >
      <div className="grid grid-cols-12 gap-y-12">
        <p className="label col-span-12 md:col-span-3">
          <span className="text-acid">[05]</span>
          <br />
          Contact
        </p>

        <div className="col-span-12 md:col-span-9">
          <SplitReveal
            as="h2"
            text="Let's build something useful."
            className="text-h2 font-display leading-[0.95]"
          />

          <div className="mt-12 flex flex-wrap items-center gap-6">
            <Magnetic strength={0.4}>
              <a
                href={getProfessionalContactHref()}
                onClick={(e) => {
                  e.preventDefault();
                  openContactMail();
                }}
                data-cursor="hover"
                className="group inline-flex items-center gap-4 rounded-full bg-acid px-8 py-5 font-display text-lg font-bold text-void transition-[gap] duration-500 ease-expo hover:gap-6"
              >
                {CONTACT_EMAIL}
                <span className="transition-transform duration-500 ease-expo group-hover:rotate-45">
                  ↗
                </span>
              </a>
            </Magnetic>
            <p className="max-w-[28ch] text-body text-bone-dim">
              <span className="text-acid">●</span> Open to software developer, full-stack, and mobile app opportunities.
            </p>
          </div>
        </div>
      </div>

      {/* link columns */}
      <div className="mt-24 grid grid-cols-2 gap-8 border-t edge pt-10 md:grid-cols-4">
        <div>
          <p className="label mb-4">Contact</p>
          <p className="text-body text-bone-dim">
            Bhopal, India
            <br />
            <a href="tel:+919752108490" data-cursor="hover" className="transition-colors hover:text-acid">
              +91-9752108490
            </a>
          </p>
        </div>
        <div>
          <p className="label mb-4">Elsewhere</p>
          <ul className="space-y-1 text-body text-bone-dim">
            {[
              ["LinkedIn", CONTACT_LINKEDIN],
              ["GitHub", CONTACT_GITHUB],
              ["Email", getProfessionalContactHref()],
            ].map(([l, h]) => (
              <li key={l}>
                <a
                  href={h}
                  target={h.startsWith("http") ? "_blank" : undefined}
                  rel={h.startsWith("http") ? "noreferrer" : undefined}
                  data-cursor="hover"
                  className="transition-colors hover:text-acid"
                >
                  {l}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="label mb-4">Index</p>
          <ul className="space-y-1 text-body text-bone-dim">
            {[
              ["Work", "#work"],
              ["Stack", "#stack"],
              ["About", "#about"],
            ].map(([l, h]) => (
              <li key={h}>
                <a href={h} data-cursor="hover" className="transition-colors hover:text-acid">
                  {l}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="md:text-right">
          <p className="label mb-4">Now</p>
          <p className="text-body text-bone-dim">
            Building practical web and mobile products and shipping features that help real users every day.
          </p>
        </div>
      </div>

      {/* giant wordmark */}
      <div className="pointer-events-none mt-12 select-none">
        <h2 className="text-center font-display text-mega font-extrabold leading-[0.9] tracking-tight text-bone">
          SUMIT<span className="text-acid">°</span>
        </h2>
      </div>

      <div className="flex flex-col items-center justify-between gap-2 border-t edge pt-6 font-mono text-micro uppercase tracking-[0.16em] text-ash md:flex-row">
        <span>© {year} Sumit Gupta</span>
        <span>Flutter &amp; Mobile App Developer</span>
        <span>Bhopal, India</span>
      </div>
    </footer>
  );
}
