interface FooterProps {
  bankaiMode: boolean;
  onToggleBankai: () => void;
}

export function Footer({ bankaiMode, onToggleBankai }: FooterProps) {
  return (
    <footer className="mt-20 flex flex-wrap items-center justify-between gap-[18px] border-t border-[var(--line)] pt-[22px] text-[0.7rem] uppercase tracking-[0.12em] text-[#687580] transition-colors duration-500">
      <span>
        <strong className="text-[#b9c9d3]">ZYREX</strong> ·{' '}
        {bankaiMode ? 'Tensa Zangetsu Archive' : 'Soul Reaper Archive'}
      </span>
      <button
        type="button"
        onClick={onToggleBankai}
        title={bankaiMode ? 'Return to Shikai state' : 'Type "bankai" or click here'}
        className={`cursor-pointer bg-transparent uppercase tracking-[0.12em] transition-colors duration-300 ${
          bankaiMode ? 'text-[#ff4d63] hover:text-[#ff8596]' : 'text-[#687580] hover:text-[var(--accent)]'
        }`}
      >
        {bankaiMode ? '卍解 Active · 2026' : 'BLEACH-inspired personal site · 2026'}
      </button>
    </footer>
  );
}
