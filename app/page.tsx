import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import History from "@/components/sections/History";
import Solutions from "@/components/sections/Solutions";
import Products from "@/components/sections/Products";
import Technology from "@/components/sections/Technology";
import Differentials from "@/components/sections/Differentials";
import Clients from "@/components/sections/Clients";
import Testimonials from "@/components/sections/Testimonials";
import CTA from "@/components/sections/CTA";
import Contact from "@/components/sections/Contact";

const SITE = "https://smartroot.com.br";
const provider = { "@id": `${SITE}/#organization` };

const software = [
  ["SmartMoodle", "Sincronização de dados entre ERP acadêmico e Moodle."],
  ["Selection and Payment", "Plugin Moodle para seleções públicas e pagamento de bolsas."],
  ["SmartMeter", "Plataforma de telemetria e medição com IoT."],
];

const services = [
  ["SmartNonStop", "Arquitetura de alta disponibilidade para Moodle, aplicações web e APIs."],
  ["Projeto de circuitos impressos (PCB)", "Do esquemático aos arquivos Gerber."],
  ["Firmware e sistemas embarcados", "Firmware sob medida para dispositivos IoT."],
  ["Aplicações web e plataformas SaaS", "Desenvolvimento de plataformas, sistemas e APIs REST."],
  ["Protótipos e fabricação de lotes", "Prototipagem e produção sob encomenda."],
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    ...software.map(([name, description]) => ({
      "@type": "SoftwareApplication",
      name,
      description,
      applicationCategory: "BusinessApplication",
      url: `${SITE}/#produtos`,
      provider,
    })),
    ...services.map(([name, description]) => ({
      "@type": "Service",
      name,
      description,
      url: `${SITE}/#produtos`,
      provider,
    })),
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Hero />
      <About />
      <History />
      <Solutions />
      <Products />
      <Technology />
      <Differentials />
      <Clients />
      <Testimonials />
      <CTA />
      <Contact />
    </>
  );
}
