import { IDENTITY_CARDS, PROFILE_AVATAR_URL } from '../data/archiveData';
import type { PageId } from '../types/archive';

interface HomeSectionProps {
  onJump: (page: PageId) => void;
  bankaiMode: boolean;
}

export function HomeSection({ onJump, bankaiMode }: HomeSectionProps) {
  return (
    <section id="home" className="animate-page-in">
      <article
        className={`relative grid min-h-[570px] grid-cols-[190px_1fr] items-center gap-[42px] overflow-hidden rounded-[26px] border border-[var(--line)] bg-[image:var(--hero-bg)] px-[clamp(26px,5vw,70px)] py-[58px] shadow-[0_30px_100px_rgba(0,0,0,0.45)] transition-[border-color,box-shadow] duration-500 before:pointer-events-none before:absolute before:inset-[auto_-15%_-60%_20%] before:h-[80%] before:bg-[radial-gradient(ellipse,var(--accent-glow),transparent_68%)] max-[900px]:min-h-0 max-[900px]:grid-cols-1 max-[900px]:text-center max-[600px]:rounded-[18px] max-[600px]:px-[22px] max-[600px]:py-[38px] ${
          bankaiMode ? 'bankai-aura-pulse' : ''
        }`}
      >
        <div
          aria-hidden="true"
          className="hero-mask-desktop pointer-events-none absolute top-0 -right-[5%] z-0 h-full w-[54%] bg-[url('https://bleach-anime.com/assets/img/special/gallery/main_09.jpg')] bg-cover bg-center opacity-[0.23] transition-[filter,opacity] duration-500 [filter:var(--hero-art-filter)] max-[900px]:right-0 max-[900px]:w-full max-[900px]:opacity-[0.13]"
        />

        <div className="relative z-[1] grid place-items-center">
          <div className="h-[166px] w-[166px] rounded-full bg-[image:var(--pfp-ring)] p-[5px] shadow-[0_0_0_1px_rgba(255,255,255,0.12),0_20px_70px_rgba(0,0,0,0.6),0_0_32px_var(--accent-glow)] transition-all duration-500 max-[600px]:h-[132px] max-[600px]:w-[132px]">
            <img
              src={PROFILE_AVATAR_URL}
              alt="ZYREX profile picture"
              className="block h-full w-full rounded-full object-cover"
            />
          </div>
          <div className="mt-[18px] text-center text-[0.68rem] uppercase tracking-[0.2em] text-[#82909c] transition-colors duration-500">
            {bankaiMode ? '虚化 · 卍解' : '黒崎 · ZYREX'}
          </div>
        </div>

        <div className="relative z-[1]">
          <div
            className={`font-jp text-[0.7rem] tracking-[0.32em] transition-colors duration-500 ${
              bankaiMode ? 'text-[#ff7082]' : 'text-[#87a9ba]'
            }`}
          >
            {bankaiMode
              ? '天鎖斬月 / TENSA ZANGETSU · HOLLOWIFIED'
              : '代行死神 / SUBSTITUTE SOUL REAPER'}
          </div>
          <h1 className="mt-[13px] mb-[18px] font-display text-[clamp(3.5rem,9vw,7.4rem)] leading-[0.9] tracking-[0.05em] [text-shadow:0_8px_30px_rgba(0,0,0,0.6)] max-[600px]:text-[3.1rem]">
            ZY
            <span className="text-[var(--accent)] transition-colors duration-500">
              REX
            </span>
          </h1>
          <p className="max-w-[660px] text-[1rem] leading-[1.8] text-[#aeb8c2] max-[900px]:mx-auto">
            A personal anime archive for ZYREX — a student, bot architect, coder and cybersecurity
            enthusiast. The original profile identity is preserved here inside a darker, cleaner
            Bleach-inspired world.
          </p>
          <div className="mt-[27px] flex flex-wrap gap-[10px] max-[900px]:justify-center">
            <button
              type="button"
              onClick={() => onJump('dossier')}
              className="inline-flex cursor-pointer items-center gap-2 rounded-[8px] border border-[var(--btn-primary-bg)] bg-[var(--btn-primary-bg)] px-[18px] py-3 text-[0.78rem] uppercase tracking-[0.08em] text-[var(--btn-primary-text)] transition duration-200 ease-in-out hover:-translate-y-px hover:border-[var(--accent-hover-border)] hover:bg-[var(--accent-hover-bg)] hover:text-[var(--accent-bright)]"
            >
              Enter the archive
            </button>
            <button
              type="button"
              onClick={() => onJump('characters')}
              className="inline-flex cursor-pointer items-center gap-2 rounded-[8px] border border-[var(--line)] bg-[rgba(255,255,255,0.035)] px-[18px] py-3 text-[0.78rem] uppercase tracking-[0.08em] text-[var(--accent-bright)] transition duration-200 ease-in-out hover:-translate-y-px hover:border-[var(--accent-hover-border)] hover:bg-[var(--accent-hover-bg)]"
            >
              Explore characters
            </button>
          </div>
        </div>
      </article>

      <div className="mt-[70px]">
        <div className="mb-5 flex items-end justify-between gap-5 max-[900px]:flex-col max-[900px]:items-start">
          <div className="font-display text-[clamp(1.7rem,4vw,2.7rem)] tracking-[0.05em]">
            <small className="mb-[7px] block font-sans text-[0.65rem] uppercase tracking-[0.25em] text-[#6f7d89]">
              01 / identity
            </small>
            The Soul Reaper File
          </div>
          <div className="max-w-[470px] text-right text-[0.78rem] leading-[1.6] text-[#75818c] max-[900px]:text-left">
            Personal information from the original ZYREX site, rebuilt without platform-specific
            clutter.
          </div>
        </div>

        <div className="grid grid-cols-2 gap-[14px] max-[700px]:grid-cols-1">
          {IDENTITY_CARDS.map((card) => (
            <article
              key={card.id}
              className="relative min-h-[190px] overflow-hidden rounded-[16px] border border-[var(--line-soft)] bg-[image:var(--card-bg)] p-6 transition-[border-color,transform,background] duration-200 ease-in-out after:pointer-events-none after:absolute after:-right-[45px] after:-bottom-[55px] after:h-[150px] after:w-[150px] after:bg-[radial-gradient(circle,var(--accent-glow-soft),transparent_70%)] hover:-translate-y-[3px] hover:border-[var(--accent-card-border)] hover:bg-[image:var(--card-bg-hover)]"
            >
              <div className="mb-5 text-[1.45rem] text-[var(--accent)] transition-colors duration-500">
                {card.icon}
              </div>
              <h3 className="mb-[9px] font-display text-[1.1rem]">{card.title}</h3>
              <p className="text-[0.84rem] leading-[1.7] text-[#8996a2]">{card.description}</p>
              <span className="mt-[18px] inline-block rounded-[5px] border border-[var(--nav-border)] px-[9px] py-[5px] text-[0.62rem] uppercase tracking-[0.12em] text-[#9eacb7]">
                {card.tag}
              </span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
