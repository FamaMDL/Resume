"use client";

import { useState } from "react";
import { CloseIcon, MenuIcon } from "./icons";

const navigation = [
  { label: "Experience", href: "#experience" },
  { label: "Education", href: "#education" },
  { label: "Skills", href: "#skills" },
  { label: "Certificates", href: "#certificates" },
];

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const closeMenu = () => setIsOpen(false);

  return <header className="sticky top-0 z-50 border-b border-line bg-canvas/95 backdrop-blur supports-[backdrop-filter]:bg-canvas/80">
    <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8" aria-label="Main navigation">
      <a href="#top" className="text-sm font-semibold tracking-tight text-primary" onClick={closeMenu}>AJ<span className="text-muted">.</span></a>
      <div className="hidden items-center gap-7 md:flex">
        {navigation.map((item) => <a key={item.href} className="nav-link" href={item.href}>{item.label}</a>)}
      </div>
      <a href="#contact" className="hidden rounded-full bg-primary px-4 py-2 text-xs font-semibold text-canvas transition-colors hover:bg-white md:block">Get in touch</a>
      <button className="grid h-10 w-10 place-items-center rounded-full border border-line text-primary md:hidden" type="button" aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"} aria-expanded={isOpen} onClick={() => setIsOpen((open) => !open)}>
        {isOpen ? <CloseIcon className="h-4 w-4" /> : <MenuIcon className="h-4 w-4" />}
      </button>
    </nav>
    {isOpen && <div className="border-t border-line bg-canvas px-5 py-4 md:hidden">{navigation.map((item) => <a key={item.href} className="block rounded-lg px-3 py-3 text-sm text-muted transition-colors hover:bg-surface hover:text-primary" href={item.href} onClick={closeMenu}>{item.label}</a>)}<a className="mt-2 block rounded-lg bg-primary px-3 py-3 text-sm font-medium text-canvas" href="#contact" onClick={closeMenu}>Get in touch</a></div>}
  </header>;
}
