import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import "./globals.css";
import logoPermits from '@/app/png permits.png';

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: "Permits | Abertura e Legalização de Empresas sem Burocracia",
  description: "Escritório especializado em legalização de empresas, abertura de CNPJ, alvarás de funcionamento e gestão societária. Comece seu negócio com segurança.",
  keywords: ["legalização de empresas", "abertura de CNPJ", "alvará de funcionamento", "abrir empresa simples nacional", "contabilidade para abertura de empresa"],
};

const schemaJSON = {
  "@context": "https://schema.org",
  "@type": "AccountingService",
  "name": "Permits",
  "description": "Escritório especializado em abertura de empresas, legalização, alvarás de funcionamento e gestão societária.",
  "telephone": "+5511919679711",
  "address": {
    "@type": "PostalAddress",
    "addressCountry": "BR"
  },
  "areaServed": "BR"
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${dmSans.variable} font-sans antialiased scroll-smooth`}
    >
      <head>
        <link rel="icon" href={logoPermits.src} type="image/png" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaJSON) }}
        />
      </head>
      <body className="min-h-screen flex flex-col bg-background text-foreground selection:bg-primary/20">
        {children}
      </body>
    </html>
  );
}
