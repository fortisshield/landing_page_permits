"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "Quais licenças e alvarás minha empresa precisa para funcionar regularmente?",
    answer: "As licenças variam de acordo com o segmento e o município onde a empresa está instalada. Em geral, todo estabelecimento precisa do Alvará de Funcionamento da Prefeitura e, dependendo da atividade, da Licença Sanitária (VISA), do Cadastro CNES (para estabelecimentos de saúde) e de outras autorizações específicas. Nossa equipe analisa a sua situação e mapeia exatamente o que é necessário para o seu segmento."
  },
  {
    question: "Quanto tempo leva para obter ou regularizar um alvará?",
    answer: "O prazo varia conforme o órgão competente e a complexidade da atividade. Processos mais simples podem ser concluídos em poucos dias; licenças setoriais, como as da Vigilância Sanitária, podem levar semanas. Conduzimos cada etapa da forma mais ágil possível, acompanhando o processo do protocolo até a emissão."
  },
  {
    question: "O que é o CNES e quando minha clínica ou consultório precisa desse cadastro?",
    answer: "O CNES (Cadastro Nacional de Estabelecimentos de Saúde) é obrigatório para clínicas, consultórios, laboratórios e demais estabelecimentos de saúde que prestam atendimento, inclusive os que não atendem pelo SUS. Realizamos o cadastro, atualização, alteração e encerramento junto ao Ministério da Saúde, garantindo que o estabelecimento esteja em plena conformidade."
  },
  {
    question: "O que acontece se meu alvará vencer ou eu operar sem a licença correta?",
    answer: "Operar com alvará vencido ou sem as licenças exigidas expõe seu negócio a multas, autuações e até interdição pelo órgão fiscalizador. Com o nosso serviço de Manutenção Legal, monitoramos todos os vencimentos e cuidamos das renovações com antecedência, para que você nunca seja pego de surpresa."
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
          <p className="text-lg text-muted-foreground">Tudo o que você precisa saber sobre licenças, alvarás e regularizações empresariais.</p>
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
