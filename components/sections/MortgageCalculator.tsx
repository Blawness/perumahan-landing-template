"use client";

import * as React from "react";
import { Reveal } from "@/components/site/Reveal";
import { Button } from "@/components/ui/button";
import { content } from "@/config/content.config";
import { computeKpr, formatRp, formatShort } from "@/lib/kpr";
import { buildKprMessage, buildWhatsAppLink } from "@/lib/whatsapp";

export function MortgageCalculator(): React.ReactElement {
  const { kpr } = content;
  const annualRate = kpr.ratePercent / 100;

  const [harga, setHarga] = React.useState<number>(kpr.defaultHarga);
  const [dp, setDp] = React.useState<number>(kpr.defaultDpPercent);
  const [tenor, setTenor] = React.useState<number>(kpr.defaultTenor);

  const result = React.useMemo(
    () => computeKpr({ harga, dpPercent: dp, tenorYears: tenor, annualRate }),
    [harga, dp, tenor, annualRate],
  );

  const fillPct = ((dp - kpr.dpMin) / (kpr.dpMax - kpr.dpMin)) * 100;

  const waHref = buildWhatsAppLink(
    content.contact.whatsappNumber,
    buildKprMessage({
      projectShortName: content.project.shortName,
      harga: formatRp(harga),
      dpPercent: dp,
      dpAmount: formatRp(result.dpAmount),
      tenorYears: tenor,
      cicilan: formatRp(result.monthly),
    }),
  );

  return (
    <section id="kpr" className="py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <Reveal className="overflow-hidden rounded-3xl border border-line bg-surface shadow-card">
          <div className="grid lg:grid-cols-2">
            <div className="p-7 sm:p-10">
              <p className="eyebrow-num">
                <span className="idx">03</span> {kpr.eyebrow}
              </p>
              <h2 className="section-title text-left">{kpr.title}</h2>
              <p className="mt-3 text-sm text-muted">{kpr.note}</p>

              <div className="mt-7">
                <label className="field-label" htmlFor="kpr-harga">
                  Harga Unit (Rp)
                </label>
                <input
                  id="kpr-harga"
                  type="number"
                  value={harga}
                  min={100000000}
                  step={10000000}
                  onChange={(e) => setHarga(Number(e.target.value))}
                  className="field-input flex-1"
                />
                <div className="mt-2 flex flex-wrap gap-2">
                  {kpr.hargaPresets.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setHarga(opt)}
                      className={harga === opt ? "chip-active" : "chip"}
                    >
                      {formatShort(opt)}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-6">
                <div className="flex items-center justify-between">
                  <label className="field-label" htmlFor="kpr-dp">
                    Uang Muka (DP)
                  </label>
                  <span className="text-sm font-800 text-primary">{dp}%</span>
                </div>
                <input
                  id="kpr-dp"
                  type="range"
                  min={kpr.dpMin}
                  max={kpr.dpMax}
                  step={1}
                  value={dp}
                  onChange={(e) => setDp(Number(e.target.value))}
                  className="kpr-range mt-3 w-full"
                  style={{ ["--fill" as string]: `${fillPct}%` }}
                />
                <div className="mt-1 flex justify-between text-xs text-muted">
                  <span>{kpr.dpMin}%</span>
                  <span>{kpr.dpMax}%</span>
                </div>
                <p className="mt-2 text-sm text-muted">
                  DP:{" "}
                  <span className="font-700 text-ink">
                    {formatRp(result.dpAmount)}
                  </span>
                </p>
              </div>

              <div className="mt-6">
                <p className="field-label">Tenor (Tahun)</p>
                <div className="grid grid-cols-4 gap-2">
                  {kpr.tenorOptions.map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setTenor(t)}
                      className={tenor === t ? "tenor-active" : "tenor"}
                    >
                      {t} thn
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="relative bg-primary p-7 text-white sm:p-10 lg:flex lg:flex-col lg:justify-center">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(201,111,74,0.35),transparent_50%)]" />
              <div className="relative">
                <p className="text-sm font-600 uppercase tracking-widest text-white/70">
                  Estimasi Cicilan / Bulan
                </p>
                <p className="mt-2 font-display text-4xl font-900 sm:text-5xl">
                  {formatRp(result.monthly)}
                </p>
                <p className="text-sm text-white/70">
                  Selama {tenor} tahun · bunga {kpr.ratePercent}% / tahun
                </p>

                <div className="mt-7 space-y-3 text-sm">
                  <div className="flex items-center justify-between border-b border-white/15 pb-3">
                    <span className="text-white/70">Harga unit</span>
                    <span className="font-700">{formatRp(harga)}</span>
                  </div>
                  <div className="flex items-center justify-between border-b border-white/15 pb-3">
                    <span className="text-white/70">DP ({dp}%)</span>
                    <span className="font-700">
                      {formatRp(result.dpAmount)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between border-b border-white/15 pb-3">
                    <span className="text-white/70">Pokok pinjaman</span>
                    <span className="font-700">
                      {formatRp(result.principal)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-white/70">
                      Total bayar (DP + cicilan)
                    </span>
                    <span className="font-700">
                      {formatRp(result.totalBayar)}
                    </span>
                  </div>
                </div>

                <div className="mt-5">
                  <div className="kpr-split">
                    <div className="bg-accent" style={{ width: `${dp}%` }} />
                    <div
                      className="bg-white/70"
                      style={{ width: `${100 - dp}%` }}
                    />
                  </div>
                  <div className="mt-2 flex justify-between text-xs text-white/70">
                    <span>DP {dp}%</span>
                    <span>Pinjaman {100 - dp}%</span>
                  </div>
                </div>

                <Button
                  asChild
                  variant="accent"
                  className="mt-7 w-full justify-center"
                >
                  <a href={waHref} target="_blank" rel="noopener">
                    Ajukan via WhatsApp
                  </a>
                </Button>
                <p className="mt-3 text-center text-xs text-white/60">
                  {kpr.disclaimer}
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
