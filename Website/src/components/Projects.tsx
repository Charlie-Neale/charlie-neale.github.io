"use client";

import { motion } from "framer-motion";
import { useFlash } from "./FlashProvider";
import projectsData from "../../content/projects.json";

type Project = {
  title: string;
  description: string;
  tech: string[];
  link: string;
  linkLabel?: string;               // defaults to "View repo"
  image: string;
  role?: string;                    // e.g. "Solo project"
  demo?: string;                    // adds a LIVE DEMO button
  imageFit?: "cover" | "contain";   // "contain" shows logos/thumbnails whole
};

const projects = projectsData as Project[];

const TECH_ROTATIONS: Record<string, number> = {
  Python: -3,
  Pandas: -1,
  TypeScript: 3,
  React: -2,
  "Next.js": 1,
  Tailwind: -3,
  JavaScript: 2,
};

const PANEL_CLIP = 'polygon(5% 0, 100% 0, 95% 100%, 0 100%)';
const BUTTON_CLIP = 'polygon(10% 0, 100% 0, 90% 100%, 0 100%)';

// ── Action button: accent parallelogram with a black (or accent) face ─────────
function ActionLink({ href, label, solid }: { href: string; label: string; solid?: boolean }) {
  const { triggerFlash } = useFlash();
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={triggerFlash}
      whileHover={{ x: -3, scale: 1.04 }}
      whileTap={{ scale: 0.95 }}
      className="inline-block"
      style={{ background: 'var(--red)', clipPath: BUTTON_CLIP, padding: '3px' }}
    >
      <span
        className="block"
        style={{
          background: solid ? 'var(--red)' : '#000',
          color: solid ? 'var(--on-red)' : '#FFF',
          clipPath: BUTTON_CLIP,
          padding: '8px 34px',
          fontFamily: 'var(--font-oswald)',
          fontWeight: 700,
          fontSize: '15px',
          letterSpacing: '3px',
          textTransform: 'uppercase',
          whiteSpace: 'nowrap',
        }}
      >
        {label}
      </span>
    </motion.a>
  );
}

// ── One full-width panel. Image and text swap sides on every other project. ───
function ProjectPanel({ project, index }: { project: Project; index: number }) {
  const flipped = index % 2 === 1;
  // Slanted inner edge of the image, facing the text (md and up)
  const imageClip = flipped
    ? 'md:[clip-path:polygon(9%_0,100%_0,100%_100%,0_100%)]'
    : 'md:[clip-path:polygon(0_0,100%_0,91%_100%,0_100%)]';

  return (
    <motion.article
      initial={{ opacity: 0, x: flipped ? 120 : -120 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.12, type: "spring", stiffness: 120, damping: 16 }}
      className="group relative"
    >
      {/* White cut-paper offset — kicks further out on hover */}
      <div
        aria-hidden
        className="absolute inset-0 translate-x-[6px] translate-y-[6px] group-hover:translate-x-[11px] group-hover:translate-y-[11px] transition-transform duration-150"
        style={{ background: '#FFF', clipPath: PANEL_CLIP }}
      />

      {/* Accent edge, then the black face inset inside it */}
      <div className="relative p-1" style={{ background: 'var(--red)', clipPath: PANEL_CLIP }}>
        <div
          className={`flex flex-col ${flipped ? 'md:flex-row-reverse' : 'md:flex-row'} md:min-h-[340px]`}
          style={{ background: '#000', clipPath: PANEL_CLIP }}
        >
          {/* Image: accent wedge behind, picture cut slightly narrower */}
          <div className={`relative shrink-0 h-48 sm:h-64 md:h-auto md:w-[46%] bg-[var(--red)] ${imageClip}`}>
            <div
              className={`absolute inset-0 bottom-1 md:bottom-0 overflow-hidden bg-black ${imageClip} ${
                flipped ? 'md:left-[6px]' : 'md:right-[6px]'
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={project.image}
                alt=""
                className={`absolute inset-0 w-full h-full ${
                  project.imageFit === "contain" ? 'object-contain px-[10%] py-6' : 'object-cover'
                }`}
              />
            </div>
          </div>

          {/* Text */}
          <div className={`flex flex-col justify-center items-start gap-4 flex-1 min-w-0 py-7 px-[9%] md:py-9 ${
            flipped ? 'md:pl-[8%] md:pr-[4%]' : 'md:pl-[3%] md:pr-[8%]'
          }`}>
            <div className="flex items-center gap-4">
              <span
                aria-hidden
                style={{
                  fontFamily: 'var(--font-bangers)',
                  fontSize: '46px',
                  lineHeight: 1,
                  color: 'var(--red)',
                  transform: 'rotate(-6deg)',
                  display: 'inline-block',
                }}
              >
                {String(index + 1).padStart(2, '0')}
              </span>
              {project.role && (
                <span style={{ fontFamily: 'var(--font-marker)', fontSize: '15px', color: '#FFF' }}>
                  {project.role}
                </span>
              )}
            </div>

            <h2
              className="text-[24px] md:text-[30px]"
              style={{
                fontFamily: 'var(--font-oswald)',
                fontWeight: 700,
                lineHeight: 1.2,
                color: '#FFF',
                textTransform: 'uppercase',
                letterSpacing: '1px',
                textShadow: '2px 2px 0px var(--red)',
              }}
            >
              {project.title}
            </h2>

            <p style={{ fontFamily: 'var(--font-rajdhani)', fontWeight: 500, fontSize: '18px', lineHeight: 1.45, color: '#FFF' }}>
              {project.description}
            </p>

            <div className="flex flex-wrap gap-2">
              {project.tech.map((tech, i) => (
                <span
                  key={tech}
                  style={{
                    border: '2px solid var(--red)',
                    transform: `rotate(${TECH_ROTATIONS[tech] ?? (i % 2 ? 1 : -1) * ((i % 3) + 1)}deg)`,
                    padding: '3px 9px',
                    fontFamily: 'var(--font-oswald)',
                    fontWeight: 700,
                    fontSize: '12px',
                    letterSpacing: '1.5px',
                    textTransform: 'uppercase',
                    color: '#FFF',
                  }}
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap gap-3 mt-1">
              {project.demo && <ActionLink href={project.demo} label="Live demo" solid />}
              <ActionLink href={project.link} label={project.linkLabel ?? "View repo"} />
            </div>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  return (
    <div className="w-full max-w-6xl mx-auto px-5 sm:px-10 relative z-10 mt-4 pb-6 flex flex-col gap-10 md:gap-12">
      {projects.map((project, i) => (
        <ProjectPanel key={project.title} project={project} index={i} />
      ))}
    </div>
  );
}
