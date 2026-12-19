"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Menu, X } from "lucide-react";
import { nav } from "@/lib/data";

export default function Navbar() {
  const [s, setS] = useState(false),
    [o, setO] = useState(false);
  const { scrollYProgress } = useScroll();
  const sx = useSpring(scrollYProgress, { stiffness: 120, damping: 25 });
  useEffect(() => {
    const f = () => setS(window.scrollY > 40);
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  const solid = s || o;
  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${solid ? "bg-white/90 text-navy shadow-sm backdrop-blur-xl" : "text-white"}`}
    >
      <motion.div
        style={{ scaleX: sx }}
        className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-gradient-to-r from-teal to-gold"
      />
      <div className="mx-auto flex h-[72px] max-w-6xl items-center justify-between px-6">
        <Link href="/" className="rounded-xl bg-white px-2.5 py-1 shadow-md">
          <img src="/new logo saillon final .jpeg" alt="Saillon Pharma" className="h-10 w-auto" />
        </Link>
        <div className="hidden gap-7 text-sm font-medium lg:flex">
          {nav.map(([l, h]) => (
            <Link
              key={l}
              href={h}
              className="opacity-85 transition hover:opacity-100"
            >
              {l}
            </Link>
          ))}
        </div>
        <div className="flex items-center gap-4 text-sm font-medium">
          <Link href="#" className="hidden sm:block">
            Login
          </Link>
          <Link href="#" className="hidden sm:block">
            Sign Up
          </Link>
          <Link
            href="/#partner"
            className="rounded-full bg-gold px-4 py-2 font-semibold text-navy transition hover:-translate-y-0.5"
          >
            Join as Vendor
          </Link>
          <button
            className="lg:hidden"
            onClick={() => setO(!o)}
            aria-label="Menu"
          >
            {o ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      {o && (
        <div className="flex flex-col gap-4 px-6 pb-6 lg:hidden">
          {nav.map(([l, h]) => (
            <Link key={l} href={h} onClick={() => setO(false)}>
              {l}
            </Link>
          ))}
        </div>
      )}
    </motion.nav>
  );
}
