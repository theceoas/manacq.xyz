"use client"

interface LogoMarkProps {
  className?: string
}

export function LogoMark({ className = "" }: LogoMarkProps) {
  return (
    <svg
      className={className}
      width="140"
      height="140"
      viewBox="0 0 140 140"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="MANACQ AI logomark"
    >
      {/* Left parallelogram */}
      <path d="M18 74 L58 50 L58 90 L18 114 Z" fill="white" />
      {/* Center connector (small diamond/triangle) */}
      <path d="M66 70 L82 60 L82 80 Z" fill="white" />
      {/* Right parallelogram */}
      <path d="M90 46 L130 22 L130 100 L90 124 Z" fill="white" />
      {/* Optional sharp cap triangle to echo the reference */}
      <path d="M130 22 L130 46 L114 56 L114 32 Z" fill="white" />
    </svg>
  )
} 