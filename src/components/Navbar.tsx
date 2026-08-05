import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import logo from "../assets/logo-cutout.png";

const links = [
  { href: "#beranda", label: "Beranda" },
  { href: "#tentang", label: "Tentang" },
  { href: "#menu", label: "Menu" },
  { href: "#keunggulan", label: "Keunggulan" },
  { href: "#testimoni", label: "Testimoni" },
  { href: "#kontak", label: "Kontak" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "bg-ink/90 backdrop-blur-md border-b border-gold-soft py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-10">
        <a href="#beranda" className="flex items-center gap-2.5 group">
          <img src={logo} alt="Doctor Beans" className="h-10 w-10" />
          <span className="font-display text-xl tracking-wide text-cream">
            Doctor <span className="text-gold-gradient">Beans</span>
          </span>
        </a>

        <nav className="hidden lg:flex items-center gap-9">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm tracking-wide text-cream-dim transition-colors hover:text-gold"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <a
          href="#kontak"
          className="hidden lg:inline-flex items-center rounded-full bg-gold-gradient px-6 py-2.5 text-sm font-semibold text-ink shadow-lg shadow-gold-dark/20 transition-transform hover:scale-105"
        >
          Pesan Sekarang
        </a>

        <button
          className="lg:hidden text-gold"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden mx-6 mt-4 rounded-2xl border border-gold-soft bg-ink-soft px-6 py-6">
          <nav className="flex flex-col gap-5">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-base text-cream-dim hover:text-gold"
              >
                {l.label}
              </a>
            ))}
            <a
              href="#kontak"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex justify-center rounded-full bg-gold-gradient px-6 py-2.5 text-sm font-semibold text-ink"
            >
              Pesan Sekarang
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
