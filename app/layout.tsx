import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import './globals.css';
import { SITE_METADATA } from "@/lib/constants";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Analytics } from "@vercel/analytics/react";

import Script from "next/script";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://smartroot.com.br"),
  alternates: { canonical: "./" },
  title: SITE_METADATA.title,
  description: SITE_METADATA.description,
  keywords: [
    "SmartRoot",
    "Automação Predial",
    "Internet das Coisas",
    "IoT",
    "Sistemas Inteligentes",
    "Tecnologia Educacional",
    "Hardware e Software",
    "Telemetria",
    "Controle de Acesso",
    "Engenharia Eletrônica",
  ],
  authors: [{ name: "SmartRoot Tecnologia" }],
  creator: "SmartRoot",
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "https://smartroot.com.br",
    title: SITE_METADATA.title,
    description: SITE_METADATA.description,
    siteName: "SmartRoot",
    images: [
      {
        url: "/images/hero/smartroot-hero-tech.svg",
        width: 1200,
        height: 630,
        alt: "SmartRoot - Tecnologia, Automação e Soluções Inteligentes",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_METADATA.title,
    description: SITE_METADATA.description,
    images: ["/images/hero/smartroot-hero-tech.svg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const ORGANIZATION_ID = "https://smartroot.com.br/#organization";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": ORGANIZATION_ID,
      name: "SmartRoot",
      url: "https://smartroot.com.br/",
      description: SITE_METADATA.description,
      email: "contato@smartroot.com.br",
      telephone: "+55-85-3067-7461",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Rua Monsenhor Bruno, 1153, Sala 1423",
        addressLocality: "Fortaleza",
        addressRegion: "CE",
        addressCountry: "BR",
      },
      sameAs: [
        "https://www.linkedin.com/company/smartrootsh/",
        "https://www.instagram.com/smartroot_sh/",
        "https://www.youtube.com/@smartroot-com-br",
        "https://github.com/smartroot",
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://smartroot.com.br/#website",
      url: "https://smartroot.com.br/",
      name: "SmartRoot",
      inLanguage: "pt-BR",
      publisher: { "@id": ORGANIZATION_ID },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${plusJakartaSans.variable} scroll-smooth`}>
      <body className="min-h-screen flex flex-col font-sans bg-white text-slate-900">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />

        <Header />
        <main className="flex-grow">{children}</main>
        <Footer />
        <Analytics />

        {/* Ferramentas WebMCP (public/webmcp.js) */}
        <Script src="/webmcp.js" strategy="afterInteractive" />

        {/* Zoho Desk Feedback Widget */}
        <Script
          id="zoho-feedback-config"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.zsFeedbackTabPref = {
                display: "popout",
                tabPosition: "Right",
                tabOffset: String(200)
              };
            `,
          }}
        />

        <Script
          id="zoho-feedback-widget"
          src="https://desk.zoho.com/portal/api/feedbackwidget/1483444000000425004?orgId=939818159&displayType=popout"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}