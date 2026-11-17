import { placeholdersPendentes } from "@/content/site";

/** Faixa amarela que só aparece em `npm run dev`, lembrando o que ainda falta preencher. */
export default function AvisoPlaceholders() {
  if (process.env.NODE_ENV !== "development" || placeholdersPendentes.length === 0) return null;
  return (
    <details className="bg-yellow-300 px-5 py-2 text-sm text-black">
      <summary className="cursor-pointer font-semibold">
        Modo dev: {placeholdersPendentes.length} placeholder(s) para preencher antes de publicar (clique para ver)
      </summary>
      <ul className="mt-2 list-disc pl-6">
        {placeholdersPendentes.map((p) => (
          <li key={p}>{p}</li>
        ))}
      </ul>
    </details>
  );
}
