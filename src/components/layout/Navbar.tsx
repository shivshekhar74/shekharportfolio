import { useState, useEffect, useRef } from "react";
import { Sun, Moon, Menu, X, ArrowUpRight, ArrowUp } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { Logo, Resume, Socials } from "../common/UI";
import { navigation } from "../../data/navigation";
import { profile } from "../../data/profile";
import { useTheme } from "../../hooks/useTheme";
function Links({ active, close }: { active?: string; close?: () => void }) {
  return (
    <>
      {navigation.map((n) => (
        <a
          key={n}
          href={"#" + n.toLowerCase()}
          aria-current={active === n ? "location" : undefined}
          onClick={close}
        >
          {n}
        </a>
      ))}
    </>
  );
}
export function Navbar() {
  const [active, set] = useState("Home"),
    [open, show] = useState(false),
    [scrolled, scroll] = useState(false);
  const { light, toggle } = useTheme();
  const menu = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    function update() {
      scroll(window.scrollY > 25);
      set(
        navigation
          .filter(
            (n) =>
              (document.getElementById(n.toLowerCase())?.getBoundingClientRect()
                .top ?? Infinity) < 180,
          )
          .pop() || "Home",
      );
    }
    function escape(e: KeyboardEvent) {
      if (e.key === "Escape" && open) {
        show(false);
        menu.current?.focus();
      }
    }
    update();
    window.addEventListener("scroll", update);
    window.addEventListener("keydown", escape);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("keydown", escape);
    };
  }, [open]);
  return (
    <header className={scrolled ? "scrolled" : ""}>
      <div className="wrap bar flex items-center justify-between">
        <Logo />
        <nav className="desktop">
          <Links active={active} />
        </nav>
        <div className="flex gap-3 items-center">
          <button
            className="square"
            aria-label={"Switch to " + (light ? "dark" : "light") + " theme"}
            onClick={toggle}
          >
            {light ? <Moon /> : <Sun />}
          </button>
          <div className="desktop">
            <Resume short />
            {!__CV__ && (
              <a className="btn primary" href="#contact">
                Let's Talk <ArrowUpRight />
              </a>
            )}
          </div>
          <button
            ref={menu}
            className="square mobile"
            aria-expanded={open}
            aria-label="Menu"
            onClick={() => show(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav
            className="drawer mobile"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
          >
            <Links active={active} close={() => show(false)} />
            <Resume short />
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
export function Footer() {
  return (
    <footer className="wrap">
      <div className="flex gap-5 items-center flex-wrap">
        <Logo />
        <div className="mr-auto">
          {profile.name}
          <p>{profile.role}</p>
        </div>
        <Socials />
        <a className="square" href="#home" aria-label="Back to top">
          <ArrowUp />
        </a>
      </div>
      <nav className="flex flex-wrap gap-5 my-6">
        <Links />
      </nav>
      <p>
        © {new Date().getFullYear()} {profile.name} · Designed with Passion.
        Built with Clean Code.
      </p>
    </footer>
  );
}
