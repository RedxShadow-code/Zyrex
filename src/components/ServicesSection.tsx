import { SERVICES } from '../data/archiveData';

export function ServicesSection() {
  return (
    <section id="services" className="animate-page-in">
      <div className="mt-0">
        <div className="mb-5 flex items-end justify-between gap-5 max-[900px]:flex-col max-[900px]:items-start">
          <div className="font-display text-[clamp(1.7rem,4vw,2.7rem)] tracking-[0.05em]">
            <small className="mb-[7px] block font-sans text-[0.65rem] uppercase tracking-[0.25em] text-[#6f7d89]">
              05 / services
            </small>
            Bankai-Level Craft
          </div>
          <div className="max-w-[470px] text-right text-[0.78rem] leading-[1.6] text-[#75818c] max-[900px]:text-left">
            Technical services retained from the original site&apos;s service section, with
            platform-specific material removed.
          </div>
        </div>

        <div className="grid grid-cols-2 gap-[14px] max-[600px]:grid-cols-1">
          {SERVICES.map((service) => (
            <article
              key={service.id}
              className="rounded-[16px] border border-[var(--line-soft)] bg-[image:var(--service-bg)] p-7 transition duration-200 ease-in-out hover:-translate-y-[3px] hover:border-[var(--accent-card-border)]"
            >
              <div className="mb-4 text-[1.7rem] text-[var(--accent)] transition-colors duration-500">
                {service.icon}
              </div>
              <h3 className="mb-2 font-display">{service.title}</h3>
              <p className="text-[0.84rem] leading-[1.7] text-[#8996a2]">{service.description}</p>
              <span
                className={`mt-[15px] inline-block rounded-[5px] border px-[9px] py-[5px] text-[0.6rem] uppercase tracking-[0.12em] ${
                  service.status === 'soon'
                    ? 'border-[rgba(231,197,141,0.2)] bg-[rgba(231,197,141,0.05)] text-[#e7c58d]'
                    : 'border-[rgba(126,231,176,0.2)] bg-[rgba(126,231,176,0.05)] text-[#9fe5bb]'
                }`}
              >
                {service.statusLabel}
              </span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
