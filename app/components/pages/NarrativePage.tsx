"use client"

export function NarrativePage() {
  return (
    <div className="relative w-full h-screen flex items-center justify-center pointer-events-none">
      <div className="max-w-4xl mx-auto text-center px-4">
        <div className="opacity-100 translate-y-0">
          <h2 
            className="text-2xl md:text-4xl lg:text-5xl font-normal mb-8 leading-[1.1]"
            style={{ fontFamily: "var(--font-space-grotesk)" }}
          >
            <span className="block silver-text" data-text="We put AI">We put AI</span>
            <span className="block silver-text" data-text="at the center of">at the center of</span>
            <span className="block text-brand-300">everything</span>
            <span className="block silver-text" data-text="we do.">we do.</span>
          </h2>
          
          <p 
            className="text-lg md:text-xl text-white/70 leading-relaxed max-w-3xl mx-auto font-normal silver-text"
            data-text="Your trusted partner in becoming an AI-first company."
            style={{ fontFamily: "var(--font-space-grotesk)" }}
          >
            Your trusted partner in becoming an<br />
            AI-first company.
          </p>
        </div>
      </div>
    </div>
  )
} 