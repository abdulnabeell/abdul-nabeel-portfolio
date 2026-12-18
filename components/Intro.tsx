/** One-time page entrance: an ink panel lifts away on load. Pure CSS, so it never blocks content. */
export default function Intro() {
  return (
    <div aria-hidden className="intro-curtain pointer-events-none fixed inset-0 z-[90] bg-ink">
      <style>{`
        .intro-curtain { animation: intro-lift 1s cubic-bezier(0.76,0,0.24,1) 0.15s forwards; }
        @keyframes intro-lift { to { transform: translateY(-100%); } }
        @media (prefers-reduced-motion: reduce) { .intro-curtain { display: none; } }
      `}</style>
    </div>
  );
}
