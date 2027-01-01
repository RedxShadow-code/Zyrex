import { type KeyboardEvent, useState } from 'react';
import { CHARACTERS } from '../data/archiveData';

export function CharactersSection() {
  const [openCharacterId, setOpenCharacterId] = useState<string | null>(null);

  const toggleCharacter = (id: string) => {
    setOpenCharacterId((prev) => (prev === id ? null : id));
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>, id: string) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      toggleCharacter(id);
    }
  };

  return (
    <section id="characters" className="animate-page-in">
      <div className="mt-0">
        <div className="mb-5 flex items-end justify-between gap-5 max-[900px]:flex-col max-[900px]:items-start">
          <div className="font-display text-[clamp(1.7rem,4vw,2.7rem)] tracking-[0.05em]">
            <small className="mb-[7px] block font-sans text-[0.65rem] uppercase tracking-[0.25em] text-[#6f7d89]">
              04 / gallery
            </small>
            Bleach Characters
          </div>
          <div className="max-w-[470px] text-right text-[0.78rem] leading-[1.6] text-[#75818c] max-[900px]:text-left">
            A visual tribute section using imagery from the official BLEACH anime gallery.
          </div>
        </div>

        <div className="grid grid-cols-4 gap-[14px] max-[900px]:grid-cols-2 max-[600px]:grid-cols-1">
          {CHARACTERS.map((character) => {
            const isOpen = openCharacterId === character.id;
            return (
              <article
                key={character.id}
                tabIndex={0}
                role="button"
                aria-expanded={isOpen}
                aria-label={`Show trait of ${character.name}`}
                onClick={() => toggleCharacter(character.id)}
                onKeyDown={(event) => handleKeyDown(event, character.id)}
                className={`group relative flex min-h-[310px] cursor-pointer items-end overflow-hidden rounded-[16px] border bg-[#080a0e] p-0 outline-none transition-colors duration-300 [contain:layout_paint] [transform:translateZ(0)] focus-visible:border-[var(--accent)] ${
                  isOpen
                    ? 'border-[var(--accent-hover-border)]'
                    : 'border-[var(--line-soft)]'
                }`}
              >
                <div
                  className={`absolute inset-0 bg-cover bg-center opacity-55 will-change-[transform,opacity] [filter:var(--char-filter)] [transition:transform_0.35s_ease,opacity_0.25s_ease,filter_0.5s_ease] group-hover:scale-[1.035] group-hover:opacity-[0.72] ${character.imageClass}`}
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_25%,rgba(3,5,8,0.96)_88%)]" />
                <div className="relative z-[2] p-[22px]">
                  <h3 className="font-display text-[1.12rem]">{character.name}</h3>
                  <p className="mt-[5px] text-[0.72rem] text-[#87939e]">{character.subtitle}</p>
                </div>

                <div
                  className={`pointer-events-none absolute inset-0 z-[4] flex flex-col justify-center border-t-2 border-t-[var(--accent)] bg-[image:var(--trait-bg)] p-[26px] transition-[opacity,transform] duration-[280ms] ease-in-out will-change-[opacity,transform] [backface-visibility:hidden] ${
                    isOpen ? 'translate-y-0 opacity-100' : 'translate-y-[14px] opacity-0'
                  }`}
                >
                  <span className="mb-[10px] text-[0.62rem] uppercase tracking-[0.2em] text-[var(--accent)] transition-colors duration-500">
                    {character.traitLabel}
                  </span>
                  <h4 className="mb-[10px] font-display text-[1.05rem] text-[var(--accent-bright)]">
                    {character.traitTitle}
                  </h4>
                  <p className="m-0 text-[0.8rem] leading-[1.7] text-[#a7b5c0]">
                    {character.traitDescription}
                  </p>
                </div>

                <span
                  className={`absolute top-[14px] right-[14px] z-[3] rounded-full border border-[var(--line)] bg-[rgba(4,7,11,0.6)] px-[9px] py-[5px] text-[0.58rem] uppercase tracking-[0.14em] text-[#9eb4c2] transition-opacity duration-200 ${
                    isOpen ? 'opacity-0' : 'opacity-100'
                  }`}
                >
                  Click to reveal trait
                </span>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
