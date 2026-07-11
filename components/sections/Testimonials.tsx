import { Reveal } from "@/components/site/Reveal";
import { Icon } from "@/components/ui/icon";
import { content } from "@/config/content.config";

export function Testimonials(): React.ReactElement {
  const { testimonials } = content;
  return (
    <section id="testimoni" className="bg-surface py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal className="text-center">
          <p className="eyebrow-num center">
            <span className="idx">06</span> {testimonials.eyebrow}
          </p>
          <h2 className="section-title">{testimonials.title}</h2>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {testimonials.items.map((t, i) => (
            <Reveal key={t.name} className="testimonial" index={i}>
              <div className="flex gap-0.5 text-accent">
                {Array.from({ length: 5 }).map((_, s) => (
                  <Icon key={s} name="star" className="h-4 w-4 fill-current" />
                ))}
              </div>
              <blockquote className="mt-4 text-[15px] leading-relaxed text-ink/90">
                “{t.quote}”
              </blockquote>
              <figcaption className="mt-5 flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-primary/10 font-700 text-primary">
                  {t.initials}
                </span>
                <div>
                  <p className="font-700">{t.name}</p>
                  <p className="text-xs text-muted">{t.role}</p>
                </div>
              </figcaption>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-16">
          <p className="text-center text-xs font-600 uppercase tracking-widest text-muted">
            {testimonials.trackRecordTitle}
          </p>
          <div className="mt-6 grid grid-cols-2 items-center gap-4 rounded-2xl border border-line bg-cream/60 p-6 sm:grid-cols-4">
            {testimonials.trackRecords.map((name) => (
              <div key={name} className="track-record">
                {name}
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal className="mt-8">
          <p className="text-center text-xs font-600 uppercase tracking-widest text-muted">
            {testimonials.bankPartnersTitle}
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-5 opacity-80">
            {testimonials.bankPartners.map((bank) => (
              <span key={bank} className="bank-logo">
                {bank}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
