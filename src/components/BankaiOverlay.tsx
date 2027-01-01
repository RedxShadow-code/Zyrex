interface BankaiOverlayProps {
  phase: 'idle' | 'unleash' | 'seal';
  sequenceKey: number;
}

export function BankaiOverlay({ phase, sequenceKey }: BankaiOverlayProps) {
  if (phase === 'idle') return null;

  if (phase === 'seal') {
    return (
      <div
        key={`seal-${sequenceKey}`}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[9990] flex items-center justify-center overflow-hidden animate-seal-fade bg-[radial-gradient(circle_at_center,rgba(101,199,255,0.22),rgba(4,6,9,0.55)_65%,transparent)]"
      >
        <div className="font-jp text-[clamp(2rem,5vw,3.6rem)] font-bold tracking-[0.5em] text-[#dff6ff] [text-shadow:0_0_24px_rgba(101,199,255,0.65)]">
          封印
        </div>
      </div>
    );
  }

  return (
    <div
      key={`unleash-${sequenceKey}`}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9990] flex items-center justify-center overflow-hidden animate-bankai-flash"
    >
      {/* Expanding crimson shockwave ring */}
      <div className="absolute h-[28vmin] w-[28vmin] rounded-full border-2 border-[#ff2442] shadow-[0_0_60px_rgba(255,30,56,0.9),inset_0_0_40px_rgba(255,30,56,0.5)] animate-bankai-ring" />

      {/* Diagonal Getsuga Tenshou slash beam */}
      <div className="absolute h-[6px] w-[160vw] -rotate-[18deg] bg-[linear-gradient(90deg,transparent_0%,#850819_18%,#ff2442_46%,#fff0f2_50%,#ff2442_54%,#850819_82%,transparent_100%)] shadow-[0_0_40px_14px_rgba(255,28,56,0.65)] animate-bankai-slash" />

      {/* Secondary sharp dark-crimson cross slash */}
      <div className="absolute h-[2px] w-[140vw] rotate-[11deg] bg-[linear-gradient(90deg,transparent_0%,#ff1e38_42%,#ffffff_50%,#ff1e38_58%,transparent_100%)] shadow-[0_0_24px_6px_rgba(255,24,52,0.5)] animate-bankai-slash-secondary" />

      {/* Dramatic kanji stamp */}
      <div className="relative z-10 text-center animate-bankai-stamp">
        <div className="font-jp text-[clamp(3.6rem,11vw,7.5rem)] font-black leading-none tracking-[0.28em] text-[#fff2f4] [text-shadow:0_0_32px_rgba(255,26,56,0.95),0_0_80px_rgba(180,0,28,0.85)]">
          卍解
        </div>
        <div className="mt-3 font-display text-[clamp(0.85rem,2.4vw,1.35rem)] font-bold uppercase tracking-[0.55em] text-[#ff4d63]">
          TENSA ZANGETSU
        </div>
      </div>
    </div>
  );
}
