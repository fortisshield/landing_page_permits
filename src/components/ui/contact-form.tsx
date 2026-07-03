"use client";

import { useState } from "react";
import { User, Mail, Phone, Building2, ArrowRight, ShieldCheck } from "lucide-react";

export function ContactForm() {
  const [hasCnpj, setHasCnpj] = useState<string>("nao");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const nome = formData.get('nome') as string;
    const email = formData.get('email') as string;
    const whatsapp = formData.get('whatsapp') as string;
    const cnpj = hasCnpj === 'sim' ? (formData.get('cnpj') as string) : 'Não possui';

    const message = `Vim do site e queria falar sobre regularização da minha empresa

Abaixo os dados preenchidos no formulário:
*Nome:* ${nome}
*E-mail:* ${email}
*WhatsApp:* ${whatsapp}
*CNPJ:* ${cnpj}`;

    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/5511919679711?text=${encodedMessage}`, '_blank');
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="space-y-4">
        {/* Nome Input */}
        <div className="relative group">
          <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none text-muted-foreground group-focus-within:text-primary transition-colors">
            <User className="h-5 w-5" />
          </div>
          <input 
            type="text" 
            id="nome" 
            name="nome"
            placeholder="Nome Completo" 
            className="w-full h-12 pl-12 pr-4 rounded-xl border border-border bg-muted/30 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:bg-background transition-all" 
            required 
          />
        </div>

        {/* Email Input */}
        <div className="relative group">
          <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none text-muted-foreground group-focus-within:text-primary transition-colors">
            <Mail className="h-5 w-5" />
          </div>
          <input 
            type="email" 
            id="email" 
            name="email"
            placeholder="E-mail Corporativo" 
            className="w-full h-12 pl-12 pr-4 rounded-xl border border-border bg-muted/30 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:bg-background transition-all" 
            required 
          />
        </div>

        {/* WhatsApp Input */}
        <div className="relative group">
          <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none text-muted-foreground group-focus-within:text-primary transition-colors">
            <Phone className="h-5 w-5" />
          </div>
          <input 
            type="tel" 
            id="whatsapp" 
            name="whatsapp"
            placeholder="WhatsApp (com DDD)" 
            className="w-full h-12 pl-12 pr-4 rounded-xl border border-border bg-muted/30 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:bg-background transition-all" 
            required 
          />
        </div>
      </div>
      
      {/* Segmented Control for CNPJ */}
      <div className="pt-2">
        <label className="block text-sm font-semibold mb-3 text-foreground">Sua empresa já possui CNPJ ativo?</label>
        <div className="flex bg-muted/50 p-1.5 rounded-xl">
          <label className={`flex-1 flex items-center justify-center py-2.5 rounded-lg cursor-pointer text-sm font-medium transition-all duration-300 ${hasCnpj === 'sim' ? 'bg-background shadow-sm text-foreground' : 'text-muted-foreground hover:text-foreground'}`}>
            <input 
              type="radio" 
              name="hasCnpj" 
              value="sim" 
              className="sr-only"
              checked={hasCnpj === "sim"} 
              onChange={(e) => setHasCnpj(e.target.value)}
            />
            Sim, já possuo
          </label>
          <label className={`flex-1 flex items-center justify-center py-2.5 rounded-lg cursor-pointer text-sm font-medium transition-all duration-300 ${hasCnpj === 'nao' ? 'bg-background shadow-sm text-foreground' : 'text-muted-foreground hover:text-foreground'}`}>
            <input 
              type="radio" 
              name="hasCnpj" 
              value="nao" 
              className="sr-only"
              checked={hasCnpj === "nao"} 
              onChange={(e) => setHasCnpj(e.target.value)}
            />
            Ainda não
          </label>
        </div>
      </div>

      {/* Condicional CNPJ */}
      {hasCnpj === "sim" && (
        <div className="relative group animate-in fade-in zoom-in-95 duration-300 pt-2">
          <div className="absolute inset-y-0 top-2 left-0 flex items-center pl-4 pointer-events-none text-muted-foreground group-focus-within:text-primary transition-colors">
            <Building2 className="h-5 w-5" />
          </div>
          <input 
            type="text" 
            id="cnpj" 
            name="cnpj"
            placeholder="Digite o seu CNPJ" 
            className="w-full h-12 pl-12 pr-4 rounded-xl border border-border bg-muted/30 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:bg-background transition-all" 
            required 
          />
        </div>
      )}

      {/* Botão e Microcopy */}
      <div className="pt-4">
        <button type="submit" className="group relative w-full h-14 bg-primary text-primary-foreground font-bold text-lg rounded-xl overflow-hidden transition-transform hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-primary/25">
          <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-primary via-primary/80 to-primary opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          <div className="relative flex items-center justify-center gap-2">
            Solicitar Análise Gratuita
            <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
          </div>
        </button>
        <div className="flex items-center justify-center gap-1.5 mt-4 text-xs text-muted-foreground">
          <ShieldCheck className="w-4 h-4 text-green-600" />
          <span>Seus dados estão 100% seguros com a Permits.</span>
        </div>
      </div>
    </form>
  );
}
