import type { Metadata } from "next";
import blocks from "@/lib/privacy.json";

export const metadata: Metadata = {
  title: "Política de Privacidade | SmartRoot",
  description: "Política de Privacidade e Proteção de Dados Pessoais da SmartRoot.",
};

const styles: Record<string, string> = {
  h2: "text-xl font-bold pt-6",
  h3: "text-lg font-semibold pt-2",
  li: "ml-6 list-disc",
  p: "leading-relaxed",
};

export default function PrivacidadePage() {
  return (
    <article className="max-w-3xl mx-auto px-4 pt-32 pb-20 space-y-3">
      <h1 className="text-3xl font-extrabold">Política de Privacidade e Proteção de Dados Pessoais</h1>
      <p className="text-sm text-slate-500">Versão 1.1. Última atualização: novembro de 2026.</p>
      {blocks.map(([tag, text], i) => {
        const Tag = tag as "h2" | "h3" | "li" | "p";
        return <Tag key={i} className={styles[tag]}>{text}</Tag>;
      })}
      <p><a className="text-primary font-semibold hover:underline" href="/pdfs/pppdp.pdf">Baixar em PDF</a></p>
    </article>
  );
}
