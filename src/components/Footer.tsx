import logo from "../assets/logo-cutout.png";

const IconInstagram = () => (
  <svg viewBox="0 0 24 24" width={16} height={16} fill="none" stroke="currentColor" strokeWidth={1.8}>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
  </svg>
);

const IconFacebook = () => (
  <svg viewBox="0 0 24 24" width={16} height={16} fill="none" stroke="currentColor" strokeWidth={1.8}>
    <path d="M15 8h2V4h-2a4 4 0 0 0-4 4v2H9v4h2v8h4v-8h2.5l.5-4H15V8a1 1 0 0 1 1-1" />
  </svg>
);

const IconX = () => (
  <svg viewBox="0 0 24 24" width={16} height={16} fill="none" stroke="currentColor" strokeWidth={1.8}>
    <path d="M4 4l16 16M20 4L4 20" />
  </svg>
);

const socials = [
  { icon: IconInstagram, href: "#" },
  { icon: IconFacebook, href: "#" },
  { icon: IconX, href: "#" },
];

const quickLinks = [
  { href: "#beranda", label: "Beranda" },
  { href: "#tentang", label: "Tentang" },
  { href: "#menu", label: "Menu" },
  { href: "#kontak", label: "Kontak" },
];

export default function Footer() {
  return (
    <footer className="border-t border-gold-soft bg-ink py-14">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-3">
          <div>
            <a href="#beranda" className="flex items-center gap-2.5">
              <img src={logo} alt="Doctor Beans" className="h-10 w-10" />
              <span className="font-display text-xl text-cream">
                Doctor <span className="text-gold-gradient">Beans</span>
              </span>
            </a>
            <p className="mt-4 max-w-xs text-sm text-cream-dim">
              Menyembuhkan hari Anda, satu cangkir kopi sekaligus.
            </p>
          </div>

          <div>
            <h4 className="font-display text-sm uppercase tracking-wide text-gold">
              Tautan Cepat
            </h4>
            <ul className="mt-4 space-y-3">
              {quickLinks.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-sm text-cream-dim hover:text-gold"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm uppercase tracking-wide text-gold">
              Ikuti Kami
            </h4>
            <div className="mt-4 flex gap-3">
              {socials.map(({ icon: Icon, href }, i) => (
                <a
                  key={i}
                  href={href}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-gold-soft text-gold transition-colors hover:bg-gold-gradient hover:text-ink"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-gold-soft pt-6 text-center text-xs text-cream-dim">
          © {new Date().getFullYear()} Doctor Beans. Seluruh hak cipta dilindungi.
        </div>
      </div>
    </footer>
  );
}
