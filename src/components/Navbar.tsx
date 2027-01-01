import { NAV_ITEMS } from '../data/archiveData';
import type { PageId } from '../types/archive';

interface NavbarProps {
  activePage: PageId;
  onSelectPage: (page: PageId) => void;
}

export function Navbar({ activePage, onSelectPage }: NavbarProps) {
  return (
    <nav
      className="mt-6 mb-[38px] flex flex-wrap justify-center gap-[7px] max-[600px]:mt-[18px] max-[600px]:mb-[25px]"
      aria-label="Main navigation"
    >
      {NAV_ITEMS.map((item) => {
        const isActive = item.id === activePage;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onSelectPage(item.id)}
            aria-current={isActive ? 'page' : undefined}
            className={`cursor-pointer rounded-full border px-[18px] py-[10px] text-[0.7rem] uppercase tracking-[0.1em] transition-[background-color,color,border-color,box-shadow] duration-300 max-[600px]:px-3 max-[600px]:py-[9px] max-[600px]:text-[0.62rem] ${
              isActive
                ? 'border-[var(--accent-hover-border)] bg-[var(--accent-hover-bg)] text-[var(--accent-bright)] shadow-[0_0_18px_var(--accent-glow)]'
                : 'border-[var(--nav-border)] bg-[var(--nav-bg)] text-[#9da8b2] hover:border-[var(--accent-hover-border)] hover:bg-[var(--accent-hover-bg)] hover:text-[var(--accent-bright)]'
            }`}
          >
            {item.label}
          </button>
        );
      })}
    </nav>
  );
}
