import { useEffect, useState, useRef } from "react";
import { flushSync } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  ShoppingBasket,
  Bike,
  Gem,
  HeartPulse,
  ClipboardList,
  Monitor,
  Glasses,
  Target,
  ScanFace,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  X,
  Plus,
} from "lucide-react";
import { projects, filters } from "../../data/projects";
import type { Project } from "../../types/portfolio";
import { Section, Tags } from "../common/UI";

function Mark({ p }: { p: Project }) {
  const Icon = [
    ShoppingBasket,
    Bike,
    Gem,
    HeartPulse,
    ClipboardList,
    Monitor,
    Monitor,
    Glasses,
    Target,
    ScanFace,
    Sparkles,
  ][projects.indexOf(p)];
  return p.logo ? (
    <img width="48" loading="lazy" alt={p.name + " logo"} src={p.logo} />
  ) : (
    <Icon />
  );
}
function Artwork({ p, index }: { p: Project; index: number }) {
  return p.screens[index] ? (
    <img
      loading="lazy"
      src={p.screens[index]}
      alt={p.screenLabels?.[index] ?? p.name + " preview " + (index + 1)}
    />
  ) : (
    <div className="placeholder">
      <Mark p={p} />
      <span>Placeholder {index + 1}</span>
    </div>
  );
}
function Preview({ p }: { p: Project }) {
  return (
    <div
      className={"preview group" + p.group}
      style={{ backgroundColor: p.color }}
    >
      {p.framedArtwork ? (
        <div className="promoPair">
          <Artwork p={p} index={0} />
          <Artwork p={p} index={1} />
        </div>
      ) : p.group === 2 ? (
        <Mark p={p} />
      ) : (
        <>
          <div className={p.group ? "browser" : "phone"}>
            {p.group === 1 && (
              <div className="chromeBar">● ● ●　 {new URL(p.url).host}</div>
            )}
            <Artwork p={p} index={0} />
          </div>
          {p.screens.length !== 1 && (
            <div className="phone">
              <Artwork p={p} index={1} />
            </div>
          )}
        </>
      )}
    </div>
  );
}
function External({ p }: { p: Project }) {
  return p.url ? (
    <a className="btn" href={p.url} target="_blank" rel="noopener noreferrer">
      {!p.group && (
        <img width="17" src="/images/technologies/googleplay.svg" alt="" />
      )}
      {p.group ? "Live Website" : "Google Play"}
      <ArrowUpRight />
    </a>
  ) : null;
}
function Info({ p, full = false }: { p: Project; full?: boolean }) {
  return (
    <>
      <div className="text-sm accent">{[p.category, p.status].join(" · ")}</div>
      <h3 id={full ? "project-title" : undefined}>{p.name}</h3>
      {p.owner && (
        <p className="text-sm">
          {[p.owner, p.duration].filter(Boolean).join(" · ")}
        </p>
      )}
      <p>{p.description}</p>
      {p.features.length > 0 && (
        <ul className="features">
          {p.features.slice(0, full ? undefined : 3).map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
      )}
      <Tags items={p.tags} />
    </>
  );
}
function ProjectModal({ p, close }: { p: Project; close: () => void }) {
  const ref = useRef<HTMLDialogElement>(null),
    [slide, set] = useState(0),
    total = p.screens.length || 2;
  const move = (by: number) => set((n) => (n + by + total) % total);
  useEffect(() => {
    const dialog = ref.current!;
    dialog.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      dialog.close();
      document.body.style.overflow = "";
    };
  }, []);
  return (
    <dialog
      ref={ref}
      aria-labelledby="project-title"
      onCancel={close}
      onClick={(e) => {
        if (e.target === ref.current) close();
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") move(1);
        if (e.key === "ArrowLeft") move(-1);
      }}
    >
      <motion.div
        className="dialogBody"
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
      >
        <button
          className="square close"
          aria-label="Close details"
          onClick={close}
        >
          <X />
        </button>
        <div className="gallery" style={{ backgroundColor: p.color }}>
          {total > 1 && (
            <button
              className="square"
              onClick={() => move(-1)}
              aria-label="Previous image"
            >
              <ChevronLeft />
            </button>
          )}
          <motion.div
            key={slide}
            aria-live="polite"
            initial={{ opacity: 0.3 }}
            animate={{ opacity: 1 }}
          >
            <Artwork p={p} index={slide} />
          </motion.div>
          {total > 1 && (
            <button
              className="square"
              onClick={() => move(1)}
              aria-label="Next image"
            >
              <ChevronRight />
            </button>
          )}
        </div>
        <div className="copy">
          <Info p={p} full />
          <External p={p} />
        </div>
      </motion.div>
    </dialog>
  );
}
export default function Projects() {
  const [filter, set] = useState("All Projects"),
    [selected, select] = useState<Project | null>(null);
  const visible = projects.filter(filters[filter]);
  const trigger = useRef<HTMLButtonElement | null>(null);
  function clear() {
    set("All Projects");
  }
  useEffect(() => {
    // Restore the destination before the browser resolves its anchor position.
    function reveal(event: MouseEvent) {
      if (
        event.target instanceof Element &&
        event.target.closest('a[href="#innovation"]')
      )
        flushSync(clear);
    }
    document.addEventListener("click", reveal);
    return () => document.removeEventListener("click", reveal);
  }, []);
  return (
    <div id="projects">
      <div className="wrap filters flex gap-2 flex-wrap">
        {Object.keys(filters).map((f) => (
          <button key={f} aria-pressed={filter === f} onClick={() => set(f)}>
            {f}
          </button>
        ))}
      </div>
      {[
        "Published Mobile Applications",
        "Beyond Mobile — Web Experiences.",
        "Exploring the Future of Mobile Development.",
      ].map((title, i) => {
        const list = visible.filter((p) => p.group === i);
        return (
          <div key={title} id={i === 2 ? "innovation" : undefined}>
            {list.length > 0 ? (
              <Section
                title={title}
                label={
                  [
                    "Mobile portfolio",
                    "React.js portfolio",
                    "Innovation & personal projects",
                  ][i]
                }
              >
                <div
                  className={
                    i === 0 ? "grid gap-6" : "grid md:grid-cols-2 gap-6"
                  }
                >
                  <AnimatePresence mode="popLayout">
                    {list.map((p) => (
                      <motion.article
                        layout="position"
                        key={p.name}
                        className={"glass project project" + i}
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        whileHover={{ y: -4 }}
                      >
                        <Preview p={p} />
                        <div className="copy">
                          {!i && (
                            <div
                              className="mark"
                              style={{ background: p.color }}
                            >
                              <Mark p={p} />
                            </div>
                          )}
                          <Info p={p} />
                          <div className="flex flex-wrap gap-3 mt-auto">
                            <button
                              className="btn primary"
                              onClick={(e) => {
                                trigger.current = e.currentTarget;
                                select(p);
                              }}
                            >
                              View Details
                              <Plus />
                            </button>
                            <External p={p} />
                          </div>
                        </div>
                      </motion.article>
                    ))}
                  </AnimatePresence>
                </div>
              </Section>
            ) : i === 2 ? (
              <div className="wrap py-6">
                <button className="btn" onClick={clear}>
                  Show all projects and innovation
                </button>
              </div>
            ) : null}
          </div>
        );
      })}
      {selected && (
        <ProjectModal
          p={selected}
          close={() => {
            select(null);
            requestAnimationFrame(() => trigger.current?.focus());
          }}
        />
      )}
    </div>
  );
}
