"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "Qual é o passo a passo para legalização de empresa Simples Nacional?",
    answer: "O processo envolve a elaboração do contrato social, registro na Junta Comercial (JUCESP), obtenção do CNPJ na Receita Federal, Inscrição Estadual/Municipal e o Alvará de Funcionamento. Nossa equipe cuida de todas as etapas burocráticas para que sua empresa nasça 100% regularizada no Simples Nacional em poucos dias."
  },
  {
    question: "Quais os documentos necessários para abertura de empresa limitada (LTDA)?",
    answer: "Para abrir uma Sociedade Limitada (LTDA) ou Unipessoal (SLU), você precisará de: RG e CPF ou CNH, comprovante de residência atualizado, certidão de casamento (se aplicável), e o carnê do IPTU do local onde será a sede da empresa. A documentação pode ser enviada de forma 100% digital."
  },
  {
    question: "Como abrir uma empresa prestadora de serviços rapidamente?",
    answer: "Aberturas para prestadores de serviços geralmente são mais rápidas, podendo ocorrer em até 48 horas dependendo da prefeitura. Nós realizamos a consulta de viabilidade prévia do local e definimos os CNAEs corretos para garantir a menor carga tributária possível na sua prestação de serviços."
  },
  {
    question: "Vocês oferecem contabilidade especializada para legalização de clínicas médicas e e-commerces?",
    answer: "Sim! Somos especialistas na legalização de nichos complexos. Para clínicas médicas, cuidamos do registro no CRM, Vigilância Sanitária e CNES. Para e-commerces e startups, estruturamos a operação para emissão ágil de notas fiscais em múltiplos estados e regimes de tributação adequados."
  }
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const schemaJSON = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map(faq => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  };

  return (
    <section className="py-24 bg-background text-foreground" id="faq">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaJSON) }}
      />
      <div className="container max-w-4xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 tracking-tight">Dúvidas Frequentes</h2>
          <p className="text-lg text-muted-foreground">Tudo o que você precisa saber sobre abertura e legalização de empresas.</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className={`border border-border rounded-2xl overflow-hidden transition-all duration-300 ${openIndex === index ? 'bg-muted/30 shadow-md border-primary/30' : 'bg-background hover:bg-muted/10'}`}
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full flex items-center justify-between p-6 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <h3 className="font-semibold text-lg pr-8">{faq.question}</h3>
                <ChevronDown 
                  className={`w-6 h-6 text-primary flex-shrink-0 transition-transform duration-300 ${openIndex === index ? 'rotate-180' : ''}`} 
                />
              </button>
              <div 
                className={`overflow-hidden transition-all duration-300 ease-in-out ${openIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}
              >
                <div className="p-6 pt-0 text-muted-foreground leading-relaxed">
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
