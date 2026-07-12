"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import * as React from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Reveal } from "@/components/site/Reveal";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Icon } from "@/components/ui/icon";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { content } from "@/config/content.config";
import { formatShort } from "@/lib/kpr";
import { buildLeadMessage, buildWhatsAppLink } from "@/lib/whatsapp";

const leadSchema = z.object({
  nama: z.string().trim().min(1, "Nama wajib diisi."),
  hp: z.string().refine((v) => v.replace(/[^0-9]/g, "").length >= 9, {
    message: "No. HP tidak valid (min. 9 digit).",
  }),
  tipe: z.string().min(1, "Pilih tipe unit."),
});

type LeadFormValues = z.infer<typeof leadSchema>;

export function CtaForm(): React.ReactElement {
  const { cta, units } = content;

  const tipeOptions = [
    ...units.items.map(
      (u) =>
        `${u.name} (${formatShort(Number(u.priceFrom.replace(/\D/g, "")))})`,
    ),
    "Belum pasti / Mau konsultasi",
  ];

  const form = useForm<LeadFormValues>({
    resolver: zodResolver(leadSchema),
    defaultValues: { nama: "", hp: "", tipe: "" },
    mode: "onSubmit",
  });

  const [sent, setSent] = React.useState(false);

  /**
   * Until this island hydrates, the submit button is live markup with no
   * React handler attached: a tap lands as a native form submit that reloads
   * the page and drops what the visitor typed. Hold the button disabled until
   * the handler is actually there — on a slow connection this is the
   * difference between a dead tap and a lead.
   */
  const [ready, setReady] = React.useState(false);
  React.useEffect(() => setReady(true), []);

  function onSubmit(values: LeadFormValues) {
    const link = buildWhatsAppLink(
      content.contact.whatsappNumber,
      buildLeadMessage({
        projectShortName: content.project.shortName,
        projectName: content.project.name,
        nama: values.nama,
        hp: values.hp,
        tipe: values.tipe,
      }),
    );
    setSent(true);
    // Open synchronously inside the submit (user-gesture) handler so popup
    // blockers don't suppress it; fall back to navigation if blocked.
    const win = window.open(link, "_blank", "noopener");
    if (!win) window.location.href = link;
    window.setTimeout(() => setSent(false), 2500);
  }

  const chatHref = buildWhatsAppLink(
    content.contact.whatsappNumber,
    `Halo ${content.project.shortName}, saya mau jadwalkan survey langsung.`,
  );

  return (
    <section id="kontak" className="relative overflow-hidden py-20 lg:py-28">
      <div className="absolute inset-0 -z-10 bg-primary-dark" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_85%_15%,rgba(201,111,74,0.30),transparent_45%)]" />

      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <p className="eyebrow-num">
              <span className="idx">07</span> {cta.eyebrow}
            </p>
            <h2 className="font-display text-3xl font-900 leading-tight text-white sm:text-4xl">
              {cta.title.split(". ")[0]}.
              <br />
              {cta.title.split(". ")[1]}
            </h2>
            <p className="mt-4 max-w-md text-white/80">{cta.description}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button asChild variant="accent">
                <a href={chatHref} target="_blank" rel="noopener">
                  <Icon name="message-circle" className="h-5 w-5" />
                  {cta.chatCtaLabel}
                </a>
              </Button>
              <div className="flex items-center gap-2 text-white/80">
                <Icon name="phone-call" className="h-4 w-4 text-accent" />
                <span className="text-sm">{content.contact.phoneDisplay}</span>
              </div>
            </div>
          </Reveal>

          <Reveal
            className="rounded-3xl bg-surface p-7 shadow-card sm:p-9"
            index={1}
          >
            <h3 className="font-display text-xl font-700">
              Dapatkan Info Eksklusif
            </h3>
            <p className="mt-1 text-sm text-muted">
              Tanpa spam. Hanya info unit & promo resmi.
            </p>

            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="mt-6 space-y-4"
              >
                <FormField
                  control={form.control}
                  name="nama"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Nama Lengkap</FormLabel>
                      <FormControl>
                        <Input placeholder="cth. Budi Santoso" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="hp"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>No. HP / WhatsApp</FormLabel>
                      <FormControl>
                        <Input placeholder="cth. 081234567890" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="tipe"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Minat Tipe Unit</FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        value={field.value}
                      >
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Pilih tipe unit…" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {tipeOptions.map((opt) => (
                            <SelectItem key={opt} value={opt}>
                              {opt}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  className="w-full justify-center"
                  disabled={!ready}
                >
                  <Icon name="send" className="h-5 w-5" />
                  Kirim via WhatsApp
                </Button>

                {sent ? (
                  <p className="rounded-xl bg-primary/10 px-4 py-3 text-center text-sm font-600 text-primary">
                    Terima kasih! Mengalihkan ke WhatsApp…
                  </p>
                ) : null}
              </form>
            </Form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
