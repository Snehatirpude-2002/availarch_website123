"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Projects", href: "/project"},
    { name: "Services", href: "/services" },
    { name: "Testimonials", href: "/reviews" }  ];

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <nav
      className={`fixed inset-x-0 top-0 z-50 w-full px-6 py-4 transition-all duration-500 md:px-12 ${
        scrolled || menuOpen
          ? "border-b border-white/10 bg-black/50 backdrop-blur-lg"
          : "border-b border-white/10 bg-white/5 backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-2" aria-label="AvailArch">
          <Image
            src="/images/Logo.jpg"
            alt="AvailArch Logo"
            width={38}
            height={38}
            priority
            className="h-9 w-9 object-contain"
          />
          <span className="font-heading text-3xl font-semibold tracking-tight text-white">
            AvailArch<span className="text-white/70"></span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-9 md:flex">
          {links.map((link) => {
            const active = isActive(link.href);

            return (
              <Link
                key={link.name}
                href={link.href}
                className={`group relative py-1 text-sm transition-all duration-300 active:scale-95 ${
                  active ? "text-white" : "text-white/80 hover:text-white"
                }`}
              >
                {link.name}

                {/* Hover underline (draws left to right) */}
                {!active && (
                  <span className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-white/70 transition-transform duration-300 group-hover:scale-x-100" />
                )}

                {/* Active underline (slides between links) */}
                {active && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute -bottom-0.5 left-0 h-px w-full bg-white"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                  />
                )}
              </Link>
            );
          })}
        </div>

        {/* Consultation Button (fill-on-hover) */}
        <Link
          href="/contact"
          className="group relative hidden overflow-hidden border border-white/80 px-5 py-2.5 text-sm text-white transition-transform duration-300 active:scale-95 md:block"
        >
          <span className="absolute inset-0 -translate-x-full bg-white transition-transform duration-500 ease-out group-hover:translate-x-0" />
          <span className="relative z-10 transition-colors duration-500 group-hover:text-ink">
            Book Consultation
          </span>
        </Link>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="text-2xl text-white md:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile Navigation (animated) */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="absolute left-0 top-full flex w-full flex-col gap-5 border-t border-white/10 bg-black/70 px-6 py-7 backdrop-blur-lg md:hidden"
          >
            {links.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className={`text-base transition-all active:scale-95 ${
                  isActive(link.href)
                    ? "border-l-2 border-white pl-3 text-white"
                    : "text-white/80 hover:text-white"
                }`}
              >
                {link.name}
              </Link>
            ))}

            <Link
              href="/contact"
              onClick={() => setMenuOpen(false)}
              className="border border-white/80 px-5 py-3 text-center text-white transition-colors active:bg-white active:text-ink"
            >
              Book Consultation
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}