import { useEffect, useState, useRef } from "react";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
  animate,
  useInView,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  ArrowDownRight,
  Mail,
  BriefcaseBusiness,
  Smartphone,
  Globe,
  TrendingUp,
  Download,
  Gauge,
  MapPin,
} from "lucide-react";
import { profile as p } from "../../data/profile";
import { achievements } from "../../data/achievements";
import { Resume, Socials } from "../common/UI";
function Count({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null),
    visible = useInView(ref, { once: true }),
    reduce = useReducedMotion();
  useEffect(() => {
    if (!visible || reduce) return;
    const ctrl = animate(0, value, {
      duration: 0.85,
      onUpdate: (n) => {
        if (ref.current) ref.current.textContent = String(Math.round(n));
      },
    });
    return () => ctrl.stop();
  }, [visible, value, reduce]);
  return <span ref={ref}>{value}</span>;
}
function Portrait() {
  const reduced = useReducedMotion(),
    { scrollY } = useScroll(),
    y = useTransform(scrollY, [0, 800], [0, 36]);
  return (
    <motion.figure
      style={{ y: reduced ? 0 : y }}
      className="portrait"
    >
      <div className="orbit" />
      <div className="ring">
        <img
          src="/images/profile/PassportPhoto.jpeg"
          alt={p.name}
        />
      </div>
      {["flutter", "android", "kotlin", "react"].map((slug, i) => (
        <motion.div
          key={slug}
          className={"float tile t" + i}
          animate={reduced ? {} : { y: [0, -9, 0] }}
          transition={{ duration: 4 + i * 0.4, repeat: Infinity }}
        >
          <img src={"/images/technologies/" + slug + ".svg"} alt={slug} />
        </motion.div>
      ))}
      <div className="float kmp">
        <img width="17" src="/images/technologies/kotlin.svg" alt="" />
        Kotlin Multiplatform
      </div>
      <div className="float code">
        <div className="dots">● ● ●</div>
        <code>
          <b>val</b> passion = <em>"Mobile"</em>
          <br />
          <b>fun</b> <span>build</span>() = <em>"Impact"</em>
        </code>
      </div>
    </motion.figure>
  );
}
export default function Hero() {
  const [role, set] = useState(0),
    reduce = useReducedMotion();
  useEffect(() => {
    if (reduce) return;
    const timer = setInterval(() => set((n) => (n + 1) % p.roles.length), 3200);
    return () => clearInterval(timer);
  }, [reduce]);
  return (
    <div id="home">
      <motion.div
        className="wrap hero"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div>
          <div className="badge">
            <i />
            {p.role}
          </div>
          <h1>
            Hi, I'm
            <br />
            <span>{p.name}.</span>
          </h1>
          <div className="role">
            <AnimatePresence mode="wait">
              <motion.span
                key={role}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                transition={{ duration: 0.2 }}
              >
                {p.roles[role]}
              </motion.span>
            </AnimatePresence>
            <b>|</b>
          </div>
          <h3>Building Digital Experiences That Make a Difference.</h3>
          <p>{p.intro}</p>
          <div className="flex gap-3 flex-wrap my-7">
            <a className="btn primary" href="#projects">
              Explore My Work <ArrowDownRight />
            </a>
            <Resume />
            <a className="btn" href="#contact">
              <Mail /> Contact Me
            </a>
          </div>
          <div className="flex items-center gap-5 flex-wrap">
            <Socials />
            <span className="location">
              <MapPin />
              {p.location}
            </span>
          </div>
        </div>
        <Portrait />
      </motion.div>
      <section
        className="wrap glass stats"
        aria-label="Professional achievements"
      >
        {achievements.map(([value, unit, title, company], i) => {
          const Icon = [
            BriefcaseBusiness,
            Smartphone,
            Globe,
            TrendingUp,
            Download,
            Gauge,
          ][i];
          return (
            <div key={title}>
              <div className="metric">
                <Icon />
                <strong>
                  <Count value={value} />
                  {unit}
                </strong>
              </div>
              {title}
              <small>{company}</small>
            </div>
          );
        })}
      </section>
    </div>
  );
}
