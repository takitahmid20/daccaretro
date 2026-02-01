export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-deep-maroon border-t border-retro-orange/20 py-16">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex flex-col">
              <span className="font-display text-5xl leading-none tracking-tighter text-retro-orange">
                DACCA
              </span>
              <span className="font-display text-2xl leading-none tracking-[0.3em] text-off-white mt-2">
                RETRO
              </span>
            </div>
            <p className="font-sans text-sm leading-relaxed text-off-white/70 max-w-sm">
              A story-driven marketing agency crafting visual narratives 
              that speak to the heart of culture.
            </p>
            <div className="flex items-center gap-4">
              <div className="w-8 h-8 border border-off-white/30 hover:border-retro-orange transition-colors cursor-pointer flex items-center justify-center">
                <span className="text-xs text-off-white">IN</span>
              </div>
              <div className="w-8 h-8 border border-off-white/30 hover:border-retro-orange transition-colors cursor-pointer flex items-center justify-center">
                <span className="text-xs text-off-white">BE</span>
              </div>
              <div className="w-8 h-8 border border-off-white/30 hover:border-retro-orange transition-colors cursor-pointer flex items-center justify-center">
                <span className="text-xs text-off-white">IG</span>
              </div>
            </div>
          </div>

          {/* Navigation Columns */}
          <div className="lg:col-span-7 grid grid-cols-2 md:grid-cols-3 gap-8">
            <div>
              <h4 className="font-sans text-xs tracking-[0.2em] text-retro-orange mb-4">
                EXPLORE
              </h4>
              <ul className="space-y-3">
                {['Work', 'Studio', 'Stories', 'Contact'].map((item) => (
                  <li key={item}>
                    <a
                      href={`/${item.toLowerCase()}`}
                      className="font-sans text-sm text-off-white/70 hover:text-retro-orange transition-colors"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-sans text-xs tracking-[0.2em] text-retro-orange mb-4">
                SERVICES
              </h4>
              <ul className="space-y-3">
                {['Brand Strategy', 'Visual Identity', 'Content Creation', 'Cultural Marketing'].map((item) => (
                  <li key={item}>
                    <span className="font-sans text-sm text-off-white/70">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-sans text-xs tracking-[0.2em] text-retro-orange mb-4">
                CONNECT
              </h4>
              <ul className="space-y-3">
                <li>
                  <a
                    href="mailto:hello@daccaretro.com"
                    className="font-sans text-sm text-off-white/70 hover:text-retro-orange transition-colors"
                  >
                    hello@daccaretro.com
                  </a>
                </li>
                <li>
                  <span className="font-sans text-sm text-off-white/70">
                    Dhaka, Bangladesh
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-off-white/10 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <p className="font-mono text-xs tracking-wider text-off-white/50">
            © {currentYear} DACCA RETRO. ALL RIGHTS RESERVED.
          </p>
          <div className="flex items-center gap-6">
            <a
              href="/privacy"
              className="font-mono text-xs tracking-wider text-off-white/50 hover:text-retro-orange transition-colors"
            >
              PRIVACY
            </a>
            <a
              href="/terms"
              className="font-mono text-xs tracking-wider text-off-white/50 hover:text-retro-orange transition-colors"
            >
              TERMS
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
