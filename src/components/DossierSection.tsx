import { DOSSIER_STATS, PERSONAL_FACTS, TECHNICAL_SKILLS } from '../data/archiveData';

export function DossierSection() {
  return (
    <section id="dossier" className="animate-page-in">
      <div className="mt-0">
        <div className="mb-5 flex items-end justify-between gap-5 max-[900px]:flex-col max-[900px]:items-start">
          <div className="font-display text-[clamp(1.7rem,4vw,2.7rem)] tracking-[0.05em]">
            <small className="mb-[7px] block font-sans text-[0.65rem] uppercase tracking-[0.25em] text-[#6f7d89]">
              02 / dossier
            </small>
            ZYREX Profile
          </div>
          <div className="max-w-[470px] text-right text-[0.78rem] leading-[1.6] text-[#75818c] max-[900px]:text-left">
            The original site&apos;s personal profile details, reorganized as an anime dossier.
          </div>
        </div>

        <div className="grid grid-cols-[1.15fr_0.85fr] gap-[14px] max-[900px]:grid-cols-1">
          <article className="relative flex min-h-[310px] flex-col justify-center overflow-hidden rounded-[16px] border border-[var(--line-soft)] bg-[image:var(--quote-bg)] bg-cover bg-center p-6 transition-[border-color,transform] duration-200 ease-in-out after:pointer-events-none after:absolute after:-right-[45px] after:-bottom-[55px] after:h-[150px] after:w-[150px] after:bg-[radial-gradient(circle,var(--accent-glow-soft),transparent_70%)] hover:-translate-y-[3px] hover:border-[var(--accent-card-border)]">
            <div className="font-jp text-[1rem] tracking-[0.2em] text-[var(--accent-soft)] transition-colors duration-500">
              斬月 · 月牙天衝 · 黒崎一護
            </div>
            <blockquote className="my-[15px] font-display text-[clamp(1.8rem,4vw,3rem)] leading-[1.25]">
              “The only way to find the limit is to break it.”
            </blockquote>
            <cite className="text-[0.72rem] not-italic uppercase tracking-[0.16em] text-[#697680]">
              ZYREX / original personal archive
            </cite>
          </article>

          <div className="grid grid-cols-2 gap-px overflow-hidden rounded-[16px] border border-[var(--line-faint)] bg-[var(--line-faint)] transition-colors duration-500">
            {DOSSIER_STATS.map((stat) => (
              <div
                key={stat.label}
                className="min-h-[145px] bg-[var(--stat-bg)] p-6 transition-colors duration-500 max-[600px]:min-h-[120px] max-[600px]:p-[18px]"
              >
                <b className="mb-2 block font-display text-[1.55rem] text-[var(--accent-bright)] transition-colors duration-500">
                  {stat.value}
                </b>
                <span className="text-[0.72rem] uppercase tracking-[0.12em] text-[#71808b]">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-[70px]">
          <div className="mb-5 flex items-end justify-between gap-5 max-[900px]:flex-col max-[900px]:items-start">
            <div className="font-display text-[clamp(1.7rem,4vw,2.7rem)] tracking-[0.05em]">
              <small className="mb-[7px] block font-sans text-[0.65rem] uppercase tracking-[0.25em] text-[#6f7d89]">
                03 / identity
              </small>
              Personal Data
            </div>
          </div>

          <div className="grid grid-cols-2 gap-[14px] max-[900px]:grid-cols-1">
            <article className="rounded-[16px] border border-[var(--line-soft)] bg-[var(--panel-bg)] p-7 transition-colors duration-500">
              <h3 className="mb-[15px] font-display">About ZYREX</h3>
              <p className="text-[0.86rem] leading-[1.8] text-[#94a1ac]">
                16 y/o bot developer from the matrix. I breathe code, coffee, and cybersecurity.
                Building autonomous systems, encryption tools, and technical projects.
              </p>
              <div className="mt-[18px] grid grid-cols-2 gap-[10px]">
                {PERSONAL_FACTS.map((fact) => (
                  <div
                    key={fact.label}
                    className="rounded-[9px] border border-[var(--line-faint)] bg-[rgba(255,255,255,0.02)] p-3 transition-colors duration-500"
                  >
                    <small className="block text-[0.58rem] uppercase tracking-[0.12em] text-[#667580]">
                      {fact.label}
                    </small>
                    <strong className="mt-[5px] block text-[0.83rem] text-[#dbeaf0]">
                      {fact.value}
                    </strong>
                  </div>
                ))}
              </div>
            </article>

            <article className="rounded-[16px] border border-[var(--line-soft)] bg-[var(--panel-bg)] p-7 transition-colors duration-500">
              <h3 className="mb-[15px] font-display">Technical Skills</h3>
              <div className="flex flex-wrap gap-2">
                {TECHNICAL_SKILLS.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-[7px] border border-[var(--accent-chip-border)] bg-[var(--accent-chip-bg)] px-[11px] py-2 text-[0.7rem] tracking-[0.06em] text-[var(--accent-soft)] transition-colors duration-500"
                  >
                    {skill}
                  </span>
                ))}
              </div>
              <p className="mt-5 text-[0.86rem] leading-[1.8] text-[#94a1ac]">
                The technical focus is kept broad so the site represents ZYREX as a developer rather
                than as a collection of one platform&apos;s projects.
              </p>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
