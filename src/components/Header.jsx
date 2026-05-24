import { useEffect, useState } from "react";
import Icon from "./Icon";

export default function Header({ name, navigation, resumeUrl }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`site-header${scrolled ? " scrolled" : ""}`}>
      <nav className="nav container" aria-label="Main navigation">
        <a href="#home" className="brand" aria-label={`${name} home`}>
          <span>AH</span>
          {name}
        </a>
        <button
          type="button"
          className="menu-button"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          onClick={() => setOpen((visible) => !visible)}
        >
          <Icon name={open ? "close" : "menu"} />
        </button>
        <div className={`nav-links${open ? " open" : ""}`}>
          {navigation.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setOpen(false)}>
              {item.label}
            </a>
          ))}
          <a className="nav-resume" href={resumeUrl} download>
            Resume
          </a>
        </div>
      </nav>
    </header>
  );
}
