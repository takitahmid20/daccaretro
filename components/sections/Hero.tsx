'use client';

export default function Hero() {
  return (
    <section className="min-h-screen relative overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img
          src="/hero-cinematic.jpg"
          alt="Dacca Retro - Cinematic scene"
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-primary/60" />
      </div>

      {/* Main Content Grid */}
      <div className="relative z-10 min-h-screen lg:pl-24">
        <div className="grid grid-cols-12 gap-4 px-6 lg:px-12 py-32 lg:py-0 min-h-screen items-end lg:items-center">
          
          {/* Left Column - Fragmented Text */}
          <div className="col-span-12 lg:col-span-7 xl:col-span-6 space-y-8 lg:space-y-12">
            {/* Chapter Marker */}
            <div className="chapter-marker opacity-0 animate-fade-in stagger-1">
              A Story-Driven Agency
            </div>

            {/* Main Display Text - Fragmented */}
            <div className="space-y-2 lg:space-y-4">
              <div className="overflow-hidden">
                <h1 className="text-display text-display-xl text-cream opacity-0 animate-fade-up stagger-2">
                  WE
                </h1>
              </div>
              <div className="overflow-hidden pl-8 lg:pl-16">
                <h1 className="text-display text-display-xl text-accent opacity-0 animate-fade-up stagger-3">
                  TELL
                </h1>
              </div>
              <div className="overflow-hidden">
                <h1 className="text-display text-display-xl text-cream/90 opacity-0 animate-fade-up stagger-4">
                  STORIES
                </h1>
              </div>
            </div>

            {/* Subtext Fragment */}
            <div className="max-w-md pl-4 opacity-0 animate-fade-in stagger-5">
              <p className="text-sm lg:text-base font-sans text-cream/60 leading-relaxed">
                Not campaigns. Not content. 
                <span className="block mt-2 text-cream/80">
                  We craft narratives that move culture, 
                  shape perception, and leave marks.
                </span>
              </p>
            </div>
          </div>

          {/* Right Column - Editorial Elements */}
          <div className="col-span-12 lg:col-span-5 xl:col-span-6 flex flex-col items-end justify-between h-full py-16 lg:py-32">
            {/* Floating Year */}
            <div className="hidden lg:block opacity-0 animate-slide-in-right stagger-3">
              <div className="font-editorial text-8xl xl:text-9xl text-cream/5">
                24
              </div>
            </div>

            {/* Decorative Text */}
            <div className="hidden lg:flex items-center gap-6 opacity-0 animate-fade-in stagger-4">
              <div className="w-16 h-px bg-cream/20" />
              <span className="text-[10px] font-sans uppercase tracking-[0.4em] text-cream/40">
                Dhaka, Bangladesh
              </span>
            </div>

            {/* Quote Fragment */}
            <div className="text-right space-y-4 opacity-0 animate-slide-in-right stagger-5">
              <blockquote className="font-editorial italic text-xl lg:text-2xl text-cream/70 max-w-xs ml-auto">
                "Every brand has a story waiting to be told."
              </blockquote>
              <div className="text-[10px] font-sans uppercase tracking-[0.3em] text-accent/80">
                — Our Manifesto
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Editorial Bar */}
        <div className="absolute bottom-0 left-0 right-0 lg:left-24">
          <div className="flex items-center justify-between px-6 lg:px-12 py-6 border-t border-cream/10">
            <div className="flex items-center gap-8 opacity-0 animate-fade-in stagger-4">
              <span className="text-[10px] font-sans uppercase tracking-[0.3em] text-cream/40">
                Scroll to explore
              </span>
              <div className="w-12 h-px bg-accent/60" />
            </div>
            
            <div className="hidden md:flex items-center gap-12 opacity-0 animate-fade-in stagger-5">
              <span className="text-[10px] font-sans uppercase tracking-[0.25em] text-cream/30">
                Strategy
              </span>
              <span className="text-accent/60">•</span>
              <span className="text-[10px] font-sans uppercase tracking-[0.25em] text-cream/30">
                Storytelling
              </span>
              <span className="text-accent/60">•</span>
              <span className="text-[10px] font-sans uppercase tracking-[0.25em] text-cream/30">
                Culture
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Corner Element */}
      <div className="absolute top-8 right-8 hidden xl:block opacity-0 animate-fade-in stagger-5">
        <svg width="80" height="80" viewBox="0 0 80 80" fill="none" className="text-cream/10">
          <path d="M0 40H80M40 0V80" stroke="currentColor" strokeWidth="0.5" />
          <circle cx="40" cy="40" r="20" stroke="currentColor" strokeWidth="0.5" />
        </svg>
      </div>
    </section>
  );
}

