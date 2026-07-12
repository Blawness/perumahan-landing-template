import { Reveal } from "@/components/site/Reveal";
import { SectionHeading, SectionShell } from "@/components/site/SectionShell";
import { content } from "@/config/content.config";

export function ProcessSteps(): React.ReactElement {
  const { process } = content;
  return (
    <SectionShell depth>
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          center
          eyebrow={process.eyebrow}
          title={process.title}
          subtitle={process.subtitle}
        />

        <div className="relative mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {/* connecting line behind the steps (desktop) */}
          <div
            aria-hidden="true"
            className="absolute left-0 right-0 top-9 hidden h-px bg-gradient-to-r from-transparent via-border to-transparent lg:block"
          />
          {process.steps.map((step, i) => (
            <Reveal key={step.title} className="relative" index={i}>
              <div className="group relative rounded-3xl border border-line bg-surface p-7 shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:border-primary hover:shadow-card">
                <span className="step-index">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 font-display text-xl font-700">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {step.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </SectionShell>
  );
}
