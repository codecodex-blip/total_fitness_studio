"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Trainers", href: "/trainers" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [active, setActive] = useState("Home");
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-brand-black/95 border-b border-brand-border backdrop-blur-sm">
      <div className="container-custom flex items-center justify-between py-1">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 py-2 no-underline">
          <Image
            src="/logo.png"
            alt="Total Fitness Studio Logo"
            width={100}
            height={100}
            priority
            className="w-14 h-14 md:w-18 md:h-18 lg:w-20 lg:h-20"
            style={{ filter: "brightness(0) invert(1)" }}
          />
          <div className="flex flex-col gap-0">
            <div className="font-heading text-3xl md:text-4xl lg:text-5xl font-black text-brand-white uppercase leading-none tracking-widest">
              Total
            </div>
            <div
              className="font-condensed text-xs md:text-sm font-bold text-brand-red uppercase leading-none"
              style={{ letterSpacing: "0.1em" }}
            >
              Fitness Studio
            </div>
          </div>
        </Link>

        {/* Desktop Nav */}
        <ul className="hidden md:flex items-center gap-8 list-none m-0 p-0">
          {navLinks.map((link) => (
            <li key={link.label} className="relative">
              <Link
                href={link.href}
                onClick={() => setActive(link.label)}
                className="font-condensed text-xs uppercase tracking-widest no-underline pb-1 transition-colors duration-200"
                style={{ color: active === link.label ? "var(--color-brand-red)" : "var(--color-brand-white)" }}
              >
                {link.label}
              </Link>
              {active === link.label && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-red" />
              )}
            </li>
          ))}
        </ul>

        {/* CTA + Hamburger */}
        <div className="flex items-center gap-4">
          <Link href="/join" className="btn-primary hidden md:inline-flex" style={{ fontSize: "0.8rem", padding: "12px 24px" }}>
            Join Now
          </Link>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex md:hidden flex-col gap-1.5 bg-transparent border-none cursor-pointer p-1"
            aria-label="Toggle menu"
          >
            <span className="block w-6 h-0.5 bg-brand-white" />
            <span className="block w-6 h-0.5 bg-brand-white" />
            <span className="block w-6 h-0.5 bg-brand-white" />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="bg-brand-dark border-t border-brand-border px-5 py-6 md:hidden">
          <ul className="list-none m-0 p-0 flex flex-col gap-4">
            {navLinks.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  onClick={() => { setActive(link.label); setMenuOpen(false); }}
                  className="font-condensed text-base uppercase tracking-widest no-underline transition-colors duration-200"
                  style={{ color: active === link.label ? "var(--color-brand-red)" : "var(--color-brand-white)" }}
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/join" className="btn-primary mt-2">
                Join Now
              </Link>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
}
