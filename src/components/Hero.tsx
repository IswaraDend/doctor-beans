import { motion } from "framer-motion";
import { ArrowRight, Star } from "lucide-react";
import logo from "../assets/logo-cutout.png";

export default function Hero() {
  return (
    <section
      id="beranda"
      className="relative flex min-h-screen items-center overflow-hidden bg-ink pt-28"
    >
      <div className="absolute inset-0 bg-noise opacity-40" />
      <div className="absolute -top-40 right-[-10%] h-[32rem] w-[32rem] rounded-full bg-gold/10 blur-[120px]" />
      <div className="absolute bottom-[-10%] left-[-10%] h-[24rem] w-[24rem] rounded-full bg-gold-dark/10 blur-[100px]" />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 px-6 lg:grid-cols-2 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-gold-soft px-4 py-1.5 text-xs tracking-[0.2em] text-gold uppercase">
            <Star size={13} className="fill-gold text-gold" />
            Sejak 2015 &middot; Kopi Pilihan
          </div>

          <h1 className="font-display text-5xl leading-[1.1] text-cream sm:text-6xl lg:text-[3.5rem]">
            Racikan Kopi,
            <br />
            <span className="text-gold-gradient">Resep Kebahagiaan.</span>
          </h1>

          <p className="mt-6 max-w-lg text-base leading-relaxed text-cream-dim">
            Doctor Beans menghadirkan biji kopi arabika &amp; robusta pilihan
            dari dataran tinggi Nusantara, diracik dengan presisi dalam
            suasana yang mewah dan menenangkan.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#menu"
              className="group inline-flex items-center gap-2 rounded-full bg-gold-gradient px-8 py-3.5 text-sm font-semibold text-ink shadow-xl shadow-gold-dark/25 transition-transform hover:scale-105"
            >
              Lihat Menu
              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-1"
              />
            </a>
            <a
              href="#tentang"
              className="inline-flex items-center gap-2 rounded-full border border-gold-soft px-8 py-3.5 text-sm font-semibold text-cream transition-colors hover:border-gold hover:text-gold"
            >
              Kisah Kami
            </a>
          </div>

          <div className="mt-14 grid grid-cols-3 gap-6 border-t border-gold-soft pt-8">
            {[
              ["10+", "Tahun Pengalaman"],
              ["25K+", "Pelanggan Puas"],
              ["4.9", "Rating Ulasan"],
            ].map(([num, label]) => (
              <div key={label}>
                <p className="font-display text-2xl text-gold sm:text-3xl">
                  {num}
                </p>
                <p className="mt-1 text-xs text-cream-dim">{label}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.15 }}
          className="relative mx-auto flex aspect-square w-full max-w-md items-center justify-center"
        >
          <div className="absolute inset-0 rounded-full border border-gold-soft" />
          <div className="absolute inset-8 rounded-full border border-gold/20" />
          <motion.div
            animate={{ y: [0, -14, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="relative flex h-64 w-64 items-center justify-center rounded-full shadow-2xl shadow-gold-dark/40 sm:h-80 sm:w-80"
          >
            <img
              src={logo}
              alt="Doctor Beans"
              className="h-full w-full drop-shadow-[0_0_45px_rgba(212,175,55,0.35)]"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
