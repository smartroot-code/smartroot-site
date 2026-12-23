import type { Metadata } from "next";
import { SITE_METADATA } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Contato | SmartRoot",
  description: "E-mail, telefone, WhatsApp, endereço e horário de atendimento da SmartRoot.",
};

export default function ContatoPage() {
  const phone = SITE_METADATA.contactPhone.replace(/\D/g, "");
  const link = "text-primary font-semibold hover:underline";
  return (
    <div className="max-w-3xl mx-auto px-4 pt-32 pb-20 space-y-4">
      <h1 className="text-3xl font-extrabold">Contato</h1>
      <p>E-mail: <a className={link} href={`mailto:${SITE_METADATA.contactEmail}`}>{SITE_METADATA.contactEmail}</a></p>
      <p>Telefone: <a className={link} href={`tel:+55${phone}`}>{SITE_METADATA.contactPhone}</a></p>
      <p><a className={link} href={`https://wa.me/55${phone}`} target="_blank" rel="noopener noreferrer">Conversar no WhatsApp</a></p>
      <p>Endereço: {SITE_METADATA.contactAddress}</p>
      <p>Horário: {SITE_METADATA.workingHours}</p>
    </div>
  );
}
