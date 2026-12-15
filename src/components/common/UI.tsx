import { motion } from "framer-motion";
import { Mail, Download } from "lucide-react";
import { profile as p } from "../../data/profile";
import type { ReactNode } from "react";

export function Logo() {
  return (
    <a href="#home" className="logo" aria-label="Shivshekhar Patel home">
      SP<span>.</span>
    </a>
  );
}
export function Socials() {
  return (
    <div className="socials flex gap-3">
      {[
        ["GitHub", p.github],
        ["LinkedIn", p.linkedin],
        ["Email", "mailto:" + p.email],
      ].map(([label, url]) => (
        <a
          className="square"
          href={url}
          title={label}
          aria-label={label}
          key={label}
        >
          {label === "Email" ? (
            <Mail />
          ) : (
            <img
              width="19"
              src={"/images/technologies/" + label.toLowerCase() + ".svg"}
              alt=""
            />
          )}
        </a>
      ))}
    </div>
  );
}

export function Resume({ short = false }) {
  return __CV__ ? (
    <a download className="btn" href={__CV__}>
      <Download />
      Download {short ? "CV" : "Resume"}
    </a>
  ) : null;
}
export function Tags({ items }: { items: string[] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((item) => (
        <span className="tag" key={item}>
          {item}
        </span>
      ))}
    </div>
  );
}
export function Section({
  id,
  title,
  label,
  children,
}: {
  id?: string;
  title: string;
  label: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="blockSection wrap">
      <motion.div
        initial={{ y: 15, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
      >
        <div className="eyebrow">{label}</div>
        <h2>{title}</h2>
      </motion.div>
      {children}
    </section>
  );
}
