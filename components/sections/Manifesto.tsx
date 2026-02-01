'use client';

export default function Manifesto() {
  return (
    <section className="relative py-32 bg-muted-black overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left - Bold Statement */}
          <div className="space-y-8">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-[2px] bg-retro-orange"></div>
              <span className="text-xs tracking-[0.3em] text-retro-orange font-mono">
                MANIFESTO
              </span>
            </div>

            <h2 className="font-display text-[4rem] lg:text-[5.5rem] leading-[0.9] tracking-tighter text-off-white">
              <span className="block">WE DON'T</span>
              <span className="block text-retro-orange">SELL</span>
              <span className="block">PRODUCTS</span>
            </h2>

            <div className="relative pl-8 border-l-2 border-retro-orange/40">
              <p className="font-sans text-xl lg:text-2xl leading-relaxed text-off-white/90">
                We tell stories that create movements. 
                <span className="block mt-4 text-retro-orange font-medium">
                  Culture is our canvas.
                </span>
                <span className="block mt-4">
                  Emotion is our medium.
                </span>
              </p>
            </div>
          </div>

          {/* Right - Three Principles */}
          <div className="space-y-12">
            {[
              {
                number: '01',
                title: 'AUTHENTICITY',
                description: 'Every brand has a true story. We uncover it, refine it, and let it breathe.',
              },
              {
                number: '02',
                title: 'CULTURAL RESONANCE',
                description: "We don't follow trends. We understand the pulse of culture and create timeless narratives.",
              },
              {
                number: '03',
                title: 'VISUAL POETRY',
                description: "Design is not decoration. It's the language through which your story finds its voice.",
              },
            ].map((principle) => (
              <div key={principle.number} className="group">
                <div className="flex gap-6">
                  <span className="font-display text-4xl text-retro-orange/20 group-hover:text-retro-orange transition-colors duration-500">
                    {principle.number}
                  </span>
                  <div className="flex-1">
                    <h3 className="font-sans text-xl tracking-[0.15em] text-off-white mb-3 group-hover:text-retro-orange transition-colors duration-300">
                      {principle.title}
                    </h3>
                    <p className="font-sans text-base leading-relaxed text-off-white/70">
                      {principle.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Quote */}
        <div className="mt-24 pt-12 border-t border-off-white/10">
          <blockquote className="max-w-4xl mx-auto text-center">
            <p className="font-display text-3xl lg:text-4xl leading-snug text-off-white/80 tracking-tight">
              "In a world of noise, we create signals. 
              <span className="text-retro-orange"> Stories that matter.</span>"
            </p>
            <footer className="mt-6 font-mono text-xs tracking-widest text-off-white/50">
              — DACCA RETRO PHILOSOPHY
            </footer>
          </blockquote>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-20 right-12 w-48 h-48 border border-retro-orange/10 rotate-45"></div>
      <div className="absolute bottom-20 left-12 w-32 h-32 border-2 border-retro-orange/5"></div>
    </section>
  );
}
