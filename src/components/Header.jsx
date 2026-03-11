import { useState, useEffect } from "react";

const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#services", label: "Services" },
  { href: "#gallery", label: "Gallery" },
  { href: "#about", label: "About" },
  { href: "#reviews", label: "Reviews" },
  { href: "#booking", label: "Book" },
  { href: "#contact", label: "Contact" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLinkClick = () => setMenuOpen(false);

  return (
    <header className={`header ${scrolled ? "scrolled" : ""}`} id="header">
      <nav className="nav">
        <a href="#home" className="nav-logo">
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRWRFXh_Ld4C15ZXTo9gp9IuDB7JuHCatKnKQ&s"
            alt="Sri Mallikarjuna Flower Decorations Logo"
            className="nav-logo-img"
          />
          <span className="nav-logo-text">
            Sri Mallikarjuna <span>Flower Decorations</span>
          </span>
        </a>
        <ul className={`nav-menu ${menuOpen ? "active" : ""}`} id="navMenu">
          {navLinks.map(({ href, label }) => (
            <li key={href}>
              <a href={href} className="nav-link" onClick={handleLinkClick}>
                {label}
              </a>
            </li>
          ))}
        </ul>
        <button
          className="nav-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <i className={`fas ${menuOpen ? "fa-times" : "fa-bars"}`}></i>
        </button>
      </nav>
    </header>
  );
}
