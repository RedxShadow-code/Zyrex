import { useRef } from 'react';

interface TopbarProps {
  bankaiMode: boolean;
  onToggleBankai: () => void;
}

export function Topbar({ bankaiMode, onToggleBankai }: TopbarProps) {
  const clickTimestampsRef = useRef<number[]>([]);

  const handleBrandClick = () => {
    const now = Date.now();
    const recent = clickTimestampsRef.current.filter((t) => now - t < 900);
    recent.push(now);
    clickTimestampsRef.current = recent;

    if (recent.length >= 3) {
      clickTimestampsRef.current = [];
      onToggleBankai();
    }
  };

  return (
    <header className="flex items-center justify-between gap-[18px] border-b border-[var(--line)] pt-3 pb-[22px] transition-colors duration-500 max-[600px]:pb-4">
      <button
        type="button"
        onClick={handleBrandClick}
        title="ZYREX"
        className="cursor-pointer select-none bg-transparent text-left font-display text-[1.15rem] font-extrabold tracking-[0.18em] transition-transform active:scale-[0.98]"
      >
        Z
        <span className="text-[var(--accent)] transition-colors duration-500">Y</span>
        REX / {bankaiMode ? 'HOLLOW ARCHIVE' : 'BLEACH ARCHIVE'}
      </button>

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 text-[0.72rem] uppercase tracking-[0.15em] text-[#9aa7b2] transition-colors duration-500 max-[600px]:hidden">
          <i
            className={`h-[7px] w-[7px] rounded-full bg-[var(--status-color)] shadow-[var(--status-glow)] transition-all duration-500 ${
              bankaiMode ? 'animate-pulse' : ''
            }`}
          />
          <span className={bankaiMode ? 'text-[#ff8596]' : ''}>
            {bankaiMode ? 'hollow reiatsu unleashed' : 'spiritual pressure stable'}
          </span>
        </div>

        {/* Subtle secret seal trigger */}
        <button
          type="button"
          onClick={onToggleBankai}
          aria-pressed={bankaiMode}
          aria-label={bankaiMode ? 'Seal Bankai Mode' : 'Unleash secret Bankai Mode'}
          title={bankaiMode ? 'Seal Tensa Zangetsu' : '???'}
          className={`group relative flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border font-jp text-[0.72rem] transition-all duration-300 ${
            bankaiMode
              ? 'border-[rgba(255,36,66,0.75)] bg-[rgba(255,24,52,0.18)] text-[#ffeff1] shadow-[0_0_18px_rgba(255,28,56,0.55)] hover:bg-[rgba(255,24,52,0.3)]'
              : 'border-[var(--line)] bg-transparent text-[#6f8290]/65 opacity-60 hover:border-[rgba(255,36,66,0.55)] hover:bg-[rgba(255,24,52,0.08)] hover:text-[#ff4d63] hover:opacity-100 hover:shadow-[0_0_14px_rgba(255,28,56,0.32)]'
          }`}
        >
          卍
        </button>
      </div>
    </header>
  );
}
