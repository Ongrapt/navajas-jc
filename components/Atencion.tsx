import Link from "next/link";
import { Footer } from "./Footer";

export function Atencion({ titulo, children }: { titulo: string; children: React.ReactNode }) {
  return (
    <>
      <main className="mx-auto max-w-2xl px-5 py-16">
        <Link href="/" className="text-sm text-brass">← Navajas Javier Calleros</Link>
        <h1 className="my-8 font-display text-3xl uppercase text-bone">{titulo}</h1>
        <div className="space-y-5 leading-relaxed text-bone-dim [&_a]:text-brass [&_a]:underline">
          {children}
        </div>
      </main>
      <Footer />
    </>
  );
}
