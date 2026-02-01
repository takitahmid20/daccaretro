'use client';

import { useState } from 'react';

const navItems = [
  { label: "Manifesto", chapter: "01" },
  { label: "Stories", chapter: "02" },
  { label: "Culture", chapter: "03" },
  { label: "Archive", chapter: "04" },
  { label: "Contact", chapter: "05" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Desktop Vertical Navbar */}
      <nav className="fixed left-0 top-0 h-screen w-24 hidden lg:flex flex-col justify-between py-10 px-6 z-50">
        {/* Logo - Vertical */}
        <div className="opacity-0 animate-fade-in stagger-1">
          <div className="text-vertical font-editorial text-sm tracking-[0.2em] text-cream/90">
            DACCA<span className="text-accent">.</span>RETRO
          </div>
        </div>

        {/* Navigation Items */}
        <div className="flex flex-col items-center gap-8">
          {navItems.map((item, index) => (
            <a
              key={item.label}
              href={`#${item.label.toLowerCase()}`}
              className="group flex flex-col items-center gap-2 opacity-0 animate-fade-in"
              style={{ animationDelay: `${(index + 2) * 0.1}s` }}
            >
              <span className="text-[10px] font-sans text-accent/70 tracking-widest">
                {item.chapter}
              </span>
              <span className="text-vertical text-xs font-sans uppercase tracking-[0.25em] text-cream/60 group-hover:text-cream transition-colors duration-300">
                {item.label}
              </span>
            </a>
          ))}
        </div>

        {/* Year Marker */}
        <div className="opacity-0 animate-fade-in stagger-5">
          <div className="text-vertical text-[10px] font-sans tracking-[0.3em] text-cream/40">
            EST. 2024
          </div>
        </div>
      </nav>

      {/* Mobile Navbar */}
      <nav className="fixed top-0 left-0 right-0 lg:hidden z-50 bg-primary/95 backdrop-blur-sm">
        <div className="flex items-center justify-between p-6">
          <div className="font-editorial text-sm tracking-[0.15em] text-cream">
            DACCA<span className="text-accent">.</span>RETRO
          </div>
          
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="flex flex-col gap-1.5 p-2"
            aria-label="Toggle menu"
          >
            <span className={`block w-6 h-px bg-cream transition-all duration-300 ${isOpen ? "rotate-45 translate-y-1" : ""}`} />
            <span className={`block w-6 h-px bg-cream transition-all duration-300 ${isOpen ? "opacity-0" : ""}`} />
            <span className={`block w-6 h-px bg-cream transition-all duration-300 ${isOpen ? "-rotate-45 -translate-y-1.5" : ""}`} />
          </button>
        </div>

        {/* Mobile Menu */}
        <div className={`overflow-hidden transition-all duration-500 ${isOpen ? "max-h-screen" : "max-h-0"}`}>
          <div className="px-6 pb-8 pt-4 border-t border-cream/10">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={`#${item.label.toLowerCase()}`}
                className="flex items-center gap-4 py-4 border-b border-cream/5"
                onClick={() => setIsOpen(false)}
              >
                <span className="text-[10px] font-sans text-accent tracking-widest">
                  {item.chapter}
                </span>
                <span className="text-lg font-editorial text-cream/80">
                  {item.label}
                </span>
              </a>
            ))}
          </div>
        </div>
      </nav>
    </>
  );
}
