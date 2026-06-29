import { Stethoscope, Factory, FileText, CheckCircle2, ShieldCheck, FileCheck, Building2, Utensils, Zap } from "lucide-react";
import Link from "next/link";

export function BentoNichos() {
  return (
    <div className="flex w-full items-center justify-center">
      <div className="grid w-full max-w-5xl grid-cols-12 gap-4 p-4">
        
        {/* Row 1: Large Horizontal Card - Clínicas */}
        <div className="col-span-12 flex h-auto min-h-[152px] flex-col sm:flex-row bg-background rounded-[2rem] border border-border overflow-hidden shadow-sm hover:shadow-md transition-shadow group">
          <div className="relative h-[180px] w-full shrink-0 overflow-hidden sm:h-auto sm:w-[280px]">
            <img
              alt="Clínicas e Saúde"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              loading="lazy"
              src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=2053&auto=format&fit=crop"
            />
          </div>
          <div className="flex flex-1 flex-col p-6 md:p-8 gap-3">
            <div className="gap-1 flex-1">
              <div className="flex items-center gap-2 text-accent mb-2">
                <Stethoscope className="w-5 h-5" />
                <span className="text-xs font-bold uppercase tracking-wider">Saúde e Clínicas</span>
              </div>
              <h3 className="pr-8 text-xl md:text-2xl font-bold text-foreground">Como abrir e legalizar uma Clínica Médica</h3>
              <p className="text-muted-foreground text-sm mt-2 max-w-md">
                Licença VISA prioritária, liberação junto ao CRM/CRO e adequação aos padrões da Vigilância Sanitária sem estresse.
              </p>
            </div>
            <div className="mt-auto flex w-full flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between pt-4 border-t border-border/50">
              <div className="flex flex-col">
                <span className="text-sm font-bold text-foreground flex items-center gap-1"><CheckCircle2 className="w-4 h-4 text-green-500" /> Aprovação Rápida</span>
                <span className="text-xs text-muted-foreground">Especialistas em regulação médica.</span>
              </div>
              <a href="https://wa.me/5511919679711" target="_blank" rel="noopener noreferrer" className="inline-flex h-10 items-center justify-center rounded-lg bg-primary px-5 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90 w-full sm:w-auto">
                Falar com Especialista
              </a>
            </div>
          </div>
        </div>

        {/* Row 2 */}
        <div className="col-span-12 grid grid-cols-12 gap-4">
          
          {/* Left Column */}
          <div className="col-span-12 grid grid-cols-12 gap-4 lg:col-span-6">
            
            {/* Top Card - Indústria */}
            <div className="col-span-12 bg-background rounded-[2rem] border border-border p-6 shadow-sm hover:shadow-md transition-shadow relative">
              <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
                <div className="bg-primary/10 p-4 rounded-2xl h-fit shrink-0">
                  <Factory className="text-primary size-8" />
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-xs font-bold text-accent uppercase tracking-wider">Indústria e Logística</span>
                  <h3 className="text-lg font-bold text-foreground">
                    Documentos e Licenciamento Ambiental (LP, LI, LO)
                  </h3>
                  <p className="text-sm text-muted-foreground mt-1 leading-relaxed">
                    Atuação junto à CETESB e IBAMA. Deixe a burocracia industrial conosco e mantenha sua linha de produção a todo vapor.
                  </p>
                </div>
              </div>
            </div>
            
            {/* Bottom cards */}
            <div className="col-span-12 grid grid-cols-12 gap-4">
              {/* Left Card - Alvará */}
              <div className="col-span-12 gap-2 sm:col-span-6 bg-background rounded-[2rem] border border-border p-6 shadow-sm hover:shadow-md transition-shadow">
                <div className="bg-accent/10 w-12 h-12 rounded-xl flex items-center justify-center mb-4">
                   <FileText className="text-accent h-6 w-6" />
                </div>
                <div className="mt-1">
                  <p className="text-base font-bold text-foreground leading-tight">Alvará de Func.</p>
                  <p className="text-xs text-muted-foreground mt-1">Renovação garantida.</p>
                </div>
                <div className="flex items-center gap-2 mt-4 pt-4 border-t border-border/50">
                  <ShieldCheck className="text-green-500 h-4 w-4" />
                  <p className="text-xs font-medium text-foreground">100% Seguro</p>
                </div>
              </div>
              
              {/* Right Card - AVCB */}
              <div className="col-span-12 gap-2 sm:col-span-6 bg-background rounded-[2rem] border border-border p-6 shadow-sm hover:shadow-md transition-shadow">
                <div className="bg-red-500/10 w-12 h-12 rounded-xl flex items-center justify-center mb-4">
                   <Zap className="text-red-500 h-6 w-6" />
                </div>
                <div className="mt-1">
                  <p className="text-base font-bold text-foreground leading-tight">AVCB Bombeiros</p>
                  <p className="text-xs text-muted-foreground mt-1">Vistorias técnicas.</p>
                </div>
                <div className="flex items-center gap-2 mt-4 pt-4 border-t border-border/50">
                  <CheckCircle2 className="text-green-500 h-4 w-4" />
                  <p className="text-xs font-medium text-foreground">Aprovação ágil</p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Right Column - Bares e Restaurantes */}
          <div className="col-span-12 min-h-[300px] relative overflow-hidden rounded-[2rem] lg:col-span-6 group shadow-sm hover:shadow-md transition-shadow">
            {/* Background image */}
            <div className="absolute inset-0 bg-black/40 z-10 transition-colors group-hover:bg-black/50"></div>
            <img
              alt="Bares e Restaurantes"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              src="https://images.unsplash.com/photo-1514933651103-005eec06c04b?q=80&w=1934&auto=format&fit=crop"
            />

            <div className="relative z-20 p-6 md:p-8 flex flex-col h-full justify-between text-white">
              <div className="flex items-center gap-2 text-accent mb-2">
                <Utensils className="w-5 h-5" />
                <span className="text-xs font-bold uppercase tracking-wider">Bares & Restaurantes</span>
              </div>
              
              <div className="mt-auto">
                <h3 className="text-2xl font-bold mb-2">
                  Legalização de Bares e Restaurantes na Vigilância Sanitária
                </h3>
                <p className="text-sm text-white/80 mb-6 max-w-sm leading-relaxed">
                  Cuidamos das vistorias da ANVISA, licença de sons/ruídos e prefeitura para você focar no cardápio.
                </p>
                <a href="https://wa.me/5511919679711" target="_blank" rel="noopener noreferrer" className="inline-flex h-10 items-center justify-center rounded-lg bg-white text-black px-6 text-sm font-bold shadow hover:bg-white/90 transition-colors w-full sm:w-auto">
                  Legalizar meu restaurante
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Row 3 */}
        <div className="col-span-12 grid grid-cols-12 gap-4">
          
          {/* Left Column: Image Card - Startups */}
          <div className="relative col-span-12 h-[250px] sm:h-[300px] md:col-span-8 rounded-[2rem] overflow-hidden group shadow-sm hover:shadow-md transition-shadow">
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent z-10"></div>
            <img
              alt="Startups e Tech"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070&auto=format&fit=crop"
            />

            <div className="relative z-20 p-6 md:p-8 flex flex-col h-full justify-end text-white">
              <div className="flex items-center gap-2 text-accent mb-2">
                <Building2 className="w-5 h-5" />
                <span className="text-xs font-bold uppercase tracking-wider">Startups & Tech</span>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <h3 className="text-2xl md:text-3xl font-bold mb-2">Contabilidade Especializada para Abertura de Startups</h3>
                  <p className="text-sm md:text-base text-white/80 max-w-md">
                    Proteção societária, escolha do melhor regime tributário e CNPJ rápido para você começar a faturar.
                  </p>
                </div>
                <a href="https://wa.me/5511919679711" target="_blank" rel="noopener noreferrer" className="inline-flex h-11 shrink-0 items-center justify-center rounded-lg bg-accent text-accent-foreground px-8 text-sm font-bold shadow hover:bg-accent/90 transition-colors w-full sm:w-auto">
                  Abrir minha empresa
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Cards Stack - Mais Pedidos */}
          <div className="col-span-12 flex flex-col gap-2 md:col-span-4 md:justify-between bg-background rounded-[2rem] border border-border p-4 shadow-sm">
            <h4 className="font-bold text-foreground px-3 pt-2 mb-1">Mais Serviços de Regularização</h4>
            
            <div className="flex flex-col gap-2 h-full justify-center">
              {/* 1 */}
              <div className="flex flex-row items-center gap-4 p-3 hover:bg-muted/50 rounded-xl transition-colors cursor-pointer group">
                <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:text-primary-foreground transition-colors text-primary">
                  <FileCheck className="w-5 h-5" />
                </div>
                <div className="flex flex-1 flex-col justify-center gap-0.5">
                  <h5 className="text-sm font-bold text-foreground">Alteração Contratual</h5>
                  <p className="text-xs text-muted-foreground">Entrada de sócios, endereços.</p>
                </div>
              </div>
              
              {/* 2 */}
              <div className="flex flex-row items-center gap-4 p-3 hover:bg-muted/50 rounded-xl transition-colors cursor-pointer group">
                <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:text-primary-foreground transition-colors text-primary">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div className="flex flex-1 flex-col justify-center gap-0.5">
                  <h5 className="text-sm font-bold text-foreground">Registro de Marca</h5>
                  <p className="text-xs text-muted-foreground">Proteção INPI total.</p>
                </div>
              </div>
              
              {/* 3 */}
              <div className="flex flex-row items-center gap-4 p-3 hover:bg-muted/50 rounded-xl transition-colors cursor-pointer group">
                <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:text-primary-foreground transition-colors text-primary">
                  <FileText className="w-5 h-5" />
                </div>
                <div className="flex flex-1 flex-col justify-center gap-0.5">
                  <h5 className="text-sm font-bold text-foreground">Certidões Negativas</h5>
                  <p className="text-xs text-muted-foreground">Pacote completo licitações.</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
