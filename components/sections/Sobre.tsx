import Image from "next/image";
import { sobre } from "@/content/sobre";
import { Section, Eyebrow } from "@/components/ui";

export default function Sobre() {
  return (
    <Section id="sobre" tone="deep">
      <div className="grid items-center gap-10 md:grid-cols-[1fr_1.4fr]">
        <div className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-2xl border border-gold-400/30 bg-navy-800">
          {sobre.foto ? (
            <Image src={sobre.foto} alt={sobre.nome} fill className="object-cover" sizes="(min-width: 768px) 24rem, 100vw" />
          ) : (
            // PLACEHOLDER: substituir pela foto do Marcelo (ver content/sobre.ts)
            <div className="flex h-full flex-col items-center justify-center gap-6 p-10">
              <Image src="/img/logo-msl.webp" alt="" width={635} height={339} className="w-3/4 opacity-90" />
            </div>
          )}
        </div>
        <div>
          <Eyebrow>{sobre.titulo}</Eyebrow>
          <h2 className="font-serif text-3xl text-white sm:text-4xl">{sobre.nome}</h2>
          <p className="mt-2 text-gold-300">{sobre.credencial}</p>
          <div className="gold-line my-6 max-w-xs" />
          <div className="space-y-4 leading-relaxed text-mist">
            {sobre.paragrafos.map((p) => (
              <p key={p.slice(0, 20)}>{p}</p>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
