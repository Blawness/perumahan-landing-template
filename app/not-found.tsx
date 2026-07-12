import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";

export default function NotFound(): React.ReactElement {
  return (
    <main className="relative flex min-h-[70vh] items-center justify-center overflow-hidden bg-primary-dark px-5">
      <div className="hero-glow" />
      <div className="relative text-center">
        <p className="font-display text-7xl font-900 text-accent sm:text-8xl">
          404
        </p>
        <h1 className="mt-4 font-display text-2xl font-700 text-white sm:text-3xl">
          Halaman tidak ditemukan
        </h1>
        <p className="mx-auto mt-3 max-w-sm text-white/75">
          Maaf, halaman yang kamu cari mungkin sudah dipindah atau belum
          tersedia.
        </p>
        <Button asChild variant="accent" className="mt-7">
          <Link href="/">
            <Icon name="chevron-left" className="h-4 w-4" />
            Kembali ke Beranda
          </Link>
        </Button>
      </div>
    </main>
  );
}
