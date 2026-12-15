import { motion } from "framer-motion";
import {
  ShoppingBag,
  HeartPulse,
  Truck,
  Bike,
  Box,
  Layers,
  Code,
  Database,
  Cloud,
  MapPin,
  ScanFace,
  Wrench,
  Rocket,
  Bot,
  Smartphone,
  GraduationCap,
  ListChecks,
  PanelsTopLeft,
  Bug,
  Gauge,
  RefreshCw,
  Check,
} from "lucide-react";
import { profile as p } from "../../data/profile";
import { experience } from "../../data/experience";
import { skills } from "../../data/skills";
import { education } from "../../data/education";
import { processSteps } from "../../data/processSteps";
import { Section, Tags } from "../common/UI";

export function Background() {
  return (
    <>
      <Section id="about" title="About Me" label="Behind the code">
        <div className="grid md:grid-cols-2 gap-5">
          <div className="glass panel highlight">
            <h3>{p.tagline}</h3>
            {[1, 2, 4, 5].map((i) => (
              <p key={i}>{p.summary[i]}</p>
            ))}
          </div>
          <div className="glass panel">
            <h3>Expertise</h3>
            {p.expertise.map((x) => (
              <div className="item" key={x}>
                <Check />
                {x}
              </div>
            ))}
          </div>
          <div className="md:col-span-2 grid grid-cols-2 md:grid-cols-5 gap-3">
            {p.industries.map((x, i) => {
              const Icon = [ShoppingBag, HeartPulse, Truck, Bike, Box][i];
              return (
                <div className="glass industry" key={x}>
                  <Icon />
                  {x}
                </div>
              );
            })}
          </div>
          <p className="md:col-span-2">
            Currently exploring fintech and AI-powered mobile experiences.
          </p>
        </div>
      </Section>
      <Section id="skills" label="Technology stack" title="Technical Skills">
        <div className="grid md:grid-cols-2 gap-4">
          {skills.map(({ title, tags }, i) => {
            const Icon = [
              Smartphone,
              Code,
              Layers,
              Database,
              Cloud,
              MapPin,
              ScanFace,
              Wrench,
              Rocket,
              Bot,
            ][i];
            return (
              <motion.article
                key={title}
                className="glass panel"
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (i % 2) * 0.1 }}
              >
                <h3 className="flex gap-3 items-center mb-5">
                  <Icon />
                  {title}
                </h3>
                <div className="flex gap-2 flex-wrap">
                  {tags.map((t) => {
                    const slug = t.toLowerCase().replace(/ sdk|\.js| /g, "");
                    return (
                      <span className="tag" key={t}>
                        {[
                          "android",
                          "flutter",
                          "dart",
                          "kotlin",
                          "react",
                          "jetpackcompose",
                          "html5",
                          "sqlite",
                          "googlemaps",
                          "androidstudio",
                          "git",
                          "github",
                          "postman",
                        ].includes(slug) && (
                          <img
                            width="16"
                            alt=""
                            src={"/images/technologies/" + slug + ".svg"}
                          />
                        )}
                        {t}
                      </span>
                    );
                  })}
                </div>
              </motion.article>
            );
          })}
        </div>
      </Section>
      <Section
        id="experience"
        label="Career timeline"
        title="Professional Experience"
      >
        {experience.map((j) => (
          <div className="timeline" key={j.company}>
            <motion.div
              className="connector"
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true }}
            />
            <article className="glass panel">
              <span className="tag mb-3">{j.dates}</span>
              <h3>{j.role}</h3>
              <p>
                {j.company} · {j.location}
              </p>
              <ul className="tasks">
                {j.tasks.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              <Tags items={j.tags} />
            </article>
          </div>
        ))}
      </Section>
    </>
  );
}
export function Process() {
  return (
    <>
      <Section title="Development Process" label="From idea to release">
        <div className="grid md:grid-cols-3 gap-4">
          {processSteps.map((step, i) => {
            const Icon = [
              ListChecks,
              Layers,
              PanelsTopLeft,
              Code,
              Cloud,
              Bug,
              Gauge,
              Rocket,
              RefreshCw,
            ][i];
            return (
              <div className="glass step" key={step}>
                <Icon />
                <span>0{i + 1}</span>
                {step}
                <motion.div
                  className="connector"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.07 }}
                />
              </div>
            );
          })}
        </div>
      </Section>
      <Section title="Education" label="Academic background">
        <div className="glass panel highlight">
          <GraduationCap className="mb-4" />
          <h3>{education.degree}</h3>
          <p>{education.school}</p>
          <Tags items={education.languages.map((l) => "Language · " + l)} />
        </div>
      </Section>
    </>
  );
}
