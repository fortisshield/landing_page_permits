import { CheckCircle2, ArrowRight, ShieldCheck, Clock, FileText, ChevronRight, CheckCircle, Building2, Stethoscope, Factory, Utensils, Mail, Users, Briefcase, MapPin, Link as LinkIcon } from "lucide-react";
import logoPermits from '@/app/png permits.png';
import Link from "next/link";
import HeroSection from '@/components/ui/hero-section-9';
import { Footer7 } from '@/components/ui/footer-7';
import { BentoNichos } from '@/components/ui/bento-nichos';
import { ContactForm } from '@/components/ui/contact-form';
import { WhatsappButton } from '@/components/ui/whatsapp-button';
import { FaqSection } from '@/components/ui/faq-section';

export default function Home() {
  const heroData = {
    title: (
      <>
        Regularize sua empresa.<br />
        <span className="text-primary">Licenças e alvarás do jeito certo.</span>
      </>
    ),
    subtitle: 'Assessoria completa para obtenção, renovação e regularização de licenças, alvarás, registros e cadastros obrigatórios em todo o território nacional.',
    actions: [
      {
        text: 'Regularize sua empresa agora',
        href: 'https://wa.me/5511919679711',
        variant: 'default' as const,
      },
      {
        text: 'Entenda como funciona',
        href: '#como-funciona',
        variant: 'outline' as const,
      },
    ],
    stats: [
      {
        value: '+2.000',
        label: 'Empresas Regularizadas',
        icon: <Building2 className="h-5 w-5 text-muted-foreground" />,
      },
      {
        value: '+5 anos',
        label: 'de Experiência',
        icon: <Briefcase className="h-5 w-5 text-muted-foreground" />,
      },
      {
        value: 'Zero',
        label: 'Burocracia',
        icon: <ShieldCheck className="h-5 w-5 text-muted-foreground" />,
      },
    ],
    images: [
      'https://images.unsplash.com/photo-1556761175-4b46a572b786?q=80&w=2074&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=2070&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=2071&auto=format&fit=crop',
    ],
  };

  return (
    <>
      {/* HEADER */}
      <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-3">
            <img src={logoPermits.src} alt="Permits" className="h-10 w-auto object-contain" />
            <span className="text-xl font-bold tracking-widest uppercase text-accent">Permits</span>
          </div>
          <nav className="hidden md:flex gap-8">
            <Link href="#nichos" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">Serviços</Link>
            <Link href="#sobre-nos" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">Sobre Nós</Link>
            <Link href="#mrr" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">Manutenção Legal</Link>
          </nav>
          <a href="https://wa.me/5511919679711" target="_blank" rel="noopener noreferrer" className="bg-primary text-primary-foreground hover:bg-primary/90 px-5 py-2.5 rounded-md font-medium transition-colors text-sm shadow-sm">
            Fale Conosco
          </a>
        </div>
      </header>

      {/* HERO SECTION - ANIMATED */}
      <HeroSection 
        title={heroData.title}
        subtitle={heroData.subtitle}
        actions={heroData.actions}
        stats={heroData.stats}
        images={heroData.images}
      />

      {/* PROBLEM AGITATION (RISK) */}
      <section className="py-24 bg-primary text-primary-foreground">
        <div className="container text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Não deixe sua empresa à mercê das penalidades!</h2>
          <p className="text-lg md:text-xl text-primary-foreground/80 max-w-3xl mx-auto mb-16">
            Operar irregularmente expõe seu negócio a multas pesadas, interdição e perda de capital. O risco legal é silencioso, mas letal para o crescimento.
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            
            {/* Card 1 */}
            <div className="flex flex-col bg-primary-foreground/5 border border-primary-foreground/20 shadow-lg hover:shadow-xl transition-shadow rounded-2xl overflow-hidden group backdrop-blur-sm">
              <div className="w-full h-48 overflow-hidden bg-primary-foreground/10">
                <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=800&auto=format&fit=crop" alt="Segurança Jurídica" />
              </div>
              <div className="p-6 flex flex-col flex-1">
                <h3 className="font-bold text-xl text-primary-foreground mb-3 flex items-center gap-2">
                  <ShieldCheck className="w-6 h-6 text-accent" />
                  Segurança Jurídica
                </h3>
                <p className="text-primary-foreground/80 text-sm leading-relaxed mb-6">
                  Proteção total contra multas, autuações e fiscalização surpresa. Mantenha sua empresa 100% em conformidade e durma tranquilo.
                </p>
                <div className="mt-auto pt-4 border-t border-primary-foreground/10">
                  <p className="text-xs font-bold text-accent uppercase tracking-wider">
                    Impacto: Risco Legal Zero
                  </p>
                </div>
              </div>
            </div>

            {/* Card 2 */}
            <div className="flex flex-col bg-primary-foreground/5 border border-primary-foreground/20 shadow-lg hover:shadow-xl transition-shadow rounded-2xl overflow-hidden group backdrop-blur-sm">
              <div className="w-full h-48 overflow-hidden bg-primary-foreground/10">
                <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" src="https://images.unsplash.com/photo-1499750310107-5fef28a66643?q=80&w=800&auto=format&fit=crop" alt="Economia de Tempo" />
              </div>
              <div className="p-6 flex flex-col flex-1">
                <h3 className="font-bold text-xl text-primary-foreground mb-3 flex items-center gap-2">
                  <Clock className="w-6 h-6 text-accent" />
                  Economia de Tempo
                </h3>
                <p className="text-primary-foreground/80 text-sm leading-relaxed mb-6">
                  Cuidamos da burocracia para que você possa focar no seu negócio. Transformamos processos burocráticos em soluções ágeis para que você tenha mais tempo para expandir seus resultados.
                </p>
                <div className="mt-auto pt-4 border-t border-primary-foreground/10">
                  <p className="text-xs font-bold text-accent uppercase tracking-wider">
                    Impacto: Foco nas Vendas
                  </p>
                </div>
              </div>
            </div>

            {/* Card 3 */}
            <div className="flex flex-col bg-primary-foreground/5 border border-primary-foreground/20 shadow-lg hover:shadow-xl transition-shadow rounded-2xl overflow-hidden group backdrop-blur-sm">
              <div className="w-full h-48 overflow-hidden bg-primary-foreground/10">
                <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" src="https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=800&auto=format&fit=crop" alt="Burocracia Zero" />
              </div>
              <div className="p-6 flex flex-col flex-1">
                <h3 className="font-bold text-xl text-primary-foreground mb-3 flex items-center gap-2">
                  <FileText className="w-6 h-6 text-accent" />
                  Burocracia Zero
                </h3>
                <p className="text-primary-foreground/80 text-sm leading-relaxed mb-6">
                  Tranquilidade total. Nós lidamos diretamente com prefeituras, Vigilância Sanitária, Conselhos de Medicina e órgãos reguladores por você.
                </p>
                <div className="mt-auto pt-4 border-t border-primary-foreground/10">
                  <p className="text-xs font-bold text-accent uppercase tracking-wider">
                    Impacto: Paz Mental
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SERVICES & NICHES SECTION */}
      <section className="py-24 bg-background" id="nichos">
        <div className="container">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-foreground">Soluções exatas para a realidade do seu setor</h2>
            <p className="text-lg text-muted-foreground">
              Cada setor tem suas complexidades. Nós entregamos a solução sob medida para que você nunca pare de faturar por falta de alvará.
            </p>
          </div>
          
          <BentoNichos />
        </div>
      </section>

      {/* SOBRE NÓS - STORYTELLING */}
      <section className="py-24 bg-muted/30" id="sobre-nos">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-16">
            {/* Esquerda: Headlines */}
            <div>
              <span className="inline-block text-sm font-semibold uppercase tracking-widest text-accent mb-4">
                Nossa História
              </span>
              <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6 leading-tight">
                Você não deveria perder seu negócio por causa de papelada.
              </h2>
              <h3 className="text-xl md:text-2xl text-muted-foreground font-medium leading-relaxed">
                Sabemos que empreender no Brasil exige muita coragem. O que não aceitamos é que essa coragem seja punida com processos lentos, taxas confusas e um vai-e-vem interminável nos órgãos públicos.
              </h3>
            </div>

            {/* Direita: O Desdobramento */}
            <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
              <p>
                A <strong className="text-foreground">Permits</strong> nasceu justamente dessa indignação. Cansamos de ver negócios geniais perdendo o timing do mercado e oportunidades valiosas porque estavam presos na burocracia.
              </p>
              <p>
                Decidimos dominar cada detalhe desse processo — órgão por órgão, prazo por prazo. Hoje, com mais de 5 anos de atuação e 2.000 empresas regularizadas, somos muito mais do que um serviço: somos o braço regulatório do seu negócio.
              </p>
              
              {/* Box de Destaque / Desfecho */}
              <div className="bg-primary p-6 rounded-2xl shadow-sm mt-8 transform transition-transform hover:-translate-y-1">
                <h4 className="text-xl md:text-2xl font-bold text-white mb-3">
                  Somos o seu departamento de inteligência regulatória.
                </h4>
                <p className="font-semibold text-white/90 text-lg border-l-4 border-accent pl-4 py-1">
                  Nosso único objetivo: Garantir que você abra as portas e nunca mais precise fechá-las.
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white rounded-2xl border border-border p-8 text-center shadow-sm hover:shadow-md transition-shadow">
              <Briefcase className="h-8 w-8 text-primary mx-auto mb-3" />
              <div className="text-4xl font-bold text-primary mb-1">+5</div>
              <div className="text-sm text-muted-foreground font-medium">Anos de Experiência</div>
            </div>
            <div className="bg-white rounded-2xl border border-border p-8 text-center shadow-sm hover:shadow-md transition-shadow">
              <Building2 className="h-8 w-8 text-primary mx-auto mb-3" />
              <div className="text-4xl font-bold text-primary mb-1">+2.000</div>
              <div className="text-sm text-muted-foreground font-medium">Empresas Legalizadas</div>
            </div>
            <div className="bg-white rounded-2xl border border-border p-8 text-center shadow-sm hover:shadow-md transition-shadow">
              <MapPin className="h-8 w-8 text-primary mx-auto mb-3" />
              <div className="text-4xl font-bold text-primary mb-1">100%</div>
              <div className="text-sm text-muted-foreground font-medium">Território Nacional</div>
            </div>
            <div className="bg-white rounded-2xl border border-border p-8 text-center shadow-sm hover:shadow-md transition-shadow">
              <ShieldCheck className="h-8 w-8 text-primary mx-auto mb-3" />
              <div className="text-4xl font-bold text-primary mb-1">Zero</div>
              <div className="text-sm text-muted-foreground font-medium">Clientes Multados em Nossa Gestão</div>
            </div>
          </div>
        </div>
      </section>

      {/* TRANSITION BANNER */}
      <section className="py-20 bg-accent text-accent-foreground">
        <div className="container text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-8">Transforme seu projeto em realidade sem dores de cabeça!</h2>
          <a href="https://wa.me/5511919679711" target="_blank" rel="noopener noreferrer" className="inline-flex h-14 items-center justify-center rounded-md bg-background px-10 font-bold text-accent shadow-lg transition-transform hover:scale-105">
            Falar com um Especialista Agora
            <ChevronRight className="ml-2 h-5 w-5" />
          </a>
        </div>
      </section>

      {/* STEP BY STEP */}
      <section className="py-24 bg-background" id="como-funciona">
        <div className="container">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-foreground">Transparência em cada etapa do processo</h2>
            <p className="text-lg text-muted-foreground">
              Você sabe exatamente onde está o seu pedido e os custos envolvidos (honorários separados de guias do governo).
            </p>
          </div>
          
          <div className="relative">
            <div className="hidden md:block absolute left-1/2 top-0 h-full w-px bg-border -translate-x-1/2"></div>
            
            <div className="space-y-12">
              <div className="relative flex flex-col md:flex-row items-center justify-between">
                <div className="md:w-1/2 md:pr-16 text-center md:text-right mb-6 md:mb-0">
                  <h3 className="text-2xl font-bold mb-2">1. Primeiro Contato</h3>
                  <p className="text-muted-foreground">Clique no WhatsApp, e um especialista entenderá imediatamente o seu cenário.</p>
                </div>
                <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold border-4 border-background text-xl z-10">1</div>
                <div className="md:hidden flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold border-4 border-background text-xl z-10 mb-4 mx-auto">1</div>
                <div className="md:w-1/2 md:pl-16 hidden md:block"></div>
              </div>
              
              <div className="relative flex flex-col md:flex-row items-center justify-between">
                <div className="md:w-1/2 md:pr-16 hidden md:block"></div>
                <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold border-4 border-background text-xl z-10">2</div>
                <div className="md:hidden flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold border-4 border-background text-xl z-10 mb-4 mx-auto">2</div>
                <div className="md:w-1/2 md:pl-16 text-center md:text-left mb-6 md:mb-0">
                  <h3 className="text-2xl font-bold mb-2">2. Reunião de Alinhamento</h3>
                  <p className="text-muted-foreground">Analisamos sua situação atual e mapeamos todas as licenças e regularizações necessárias para o seu segmento.</p>
                </div>
              </div>

              <div className="relative flex flex-col md:flex-row items-center justify-between">
                <div className="md:w-1/2 md:pr-16 text-center md:text-right mb-6 md:mb-0">
                  <h3 className="text-2xl font-bold mb-2">3. Execução & Boas-Vindas</h3>
                  <p className="text-muted-foreground">Nós protocolamos tudo e devolvemos sua empresa 100% legalizada e pronta para operar.</p>
                </div>
                <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold border-4 border-background text-xl z-10">3</div>
                <div className="md:hidden flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold border-4 border-background text-xl z-10 mx-auto">3</div>
                <div className="md:w-1/2 md:pl-16 hidden md:block"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MRR - MANUTENÇÃO LEGAL */}
      <section className="py-24 bg-muted/50" id="mrr">
        <div className="container">
          <div className="flex flex-col lg:flex-row gap-12 items-center">
            <div className="lg:w-1/2">
              <h2 className="text-3xl md:text-5xl font-bold mb-6 text-foreground">Gestão de Vencimentos: Nunca opere na irregularidade</h2>
              <p className="text-lg text-muted-foreground mb-8">
                Alvarás vencem. Certidões expiram. Nós oferecemos um plano de Manutenção Legal contínua para monitorar e renovar automaticamente todas as suas licenças.
              </p>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <CheckCircle className="h-6 w-6 text-primary shrink-0 mr-3 mt-0.5" />
                  <span className="text-foreground font-medium text-lg">Monitoramento ativo de todos os órgãos reguladores, prefeituras e conselhos profissionais.</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-6 w-6 text-primary shrink-0 mr-3 mt-0.5" />
                  <span className="text-foreground font-medium text-lg">Renovação antes do vencimento, sem multas.</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-6 w-6 text-primary shrink-0 mr-3 mt-0.5" />
                  <span className="text-foreground font-medium text-lg">Certidões para participar de licitações.</span>
                </li>
              </ul>
              <div className="mt-10">
                <a href="https://wa.me/5511919679711" target="_blank" rel="noopener noreferrer" className="inline-flex h-12 items-center justify-center rounded-md border-2 border-primary text-primary px-8 font-bold hover:bg-primary hover:text-primary-foreground transition-colors">
                  Quero o Plano de Manutenção
                </a>
              </div>
            </div>
            <div className="lg:w-1/2 bg-white rounded-3xl p-8 shadow-xl border border-border relative w-full">
               <div className="absolute top-4 right-4 bg-accent text-accent-foreground text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">Recorrente</div>
               <div className="flex items-center gap-4 mb-8 pb-8 border-b border-border">
                  <div className="bg-primary/10 p-4 rounded-xl text-primary">
                    <Building2 className="h-8 w-8" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-foreground">Assinatura de Tranquilidade</h4>
                    <p className="text-muted-foreground text-sm">Cobrança previsível</p>
                  </div>
               </div>
               <div className="space-y-6">
                 <div className="flex justify-between items-center bg-muted/30 p-4 rounded-lg">
                    <span className="font-medium text-foreground">Alvará Prefeitura</span>
                    <span className="text-green-600 bg-green-100 px-3 py-1 rounded text-xs font-bold">Regular</span>
                 </div>
                 <div className="flex justify-between items-center bg-muted/30 p-4 rounded-lg">
                    <span className="font-medium text-foreground">Licença Sanitária</span>
                    <span className="text-green-600 bg-green-100 px-3 py-1 rounded text-xs font-bold">Regular</span>
                 </div>
                 <div className="flex justify-between items-center bg-muted/30 p-4 rounded-lg border-2 border-accent/20">
                    <span className="font-medium text-foreground">Cadastro de CNES</span>
                    <span className="text-accent bg-accent/10 px-3 py-1 rounded text-xs font-bold flex items-center">
                      <Clock className="w-3 h-3 mr-1" /> Em Renovação
                    </span>
                 </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTATO / CAPTAÇÃO */}
      <section className="py-24 bg-primary text-primary-foreground" id="contato">
        <div className="container max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <Mail className="h-12 w-12 text-accent mb-6" />
              <h2 className="text-3xl md:text-5xl font-bold mb-6">Pronto para regularizar sua empresa?</h2>
              <p className="text-lg text-primary-foreground/80 mb-8 leading-relaxed">
                Fale diretamente com nossa equipe via WhatsApp para atendimento imediato ou preencha o formulário para que um de nossos especialistas analise o cenário do seu negócio.
              </p>
              <a href="https://wa.me/5511919679711" target="_blank" rel="noopener noreferrer" className="inline-flex h-14 items-center justify-center rounded-md bg-accent px-8 font-bold text-accent-foreground shadow-lg transition-transform hover:scale-105">
                Falar no WhatsApp Agora
              </a>
            </div>
            
            <div className="bg-background rounded-3xl p-8 md:p-10 shadow-2xl shadow-black/5 border border-border/50 text-foreground relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl -mr-10 -mt-10 pointer-events-none"></div>
              <h3 className="text-2xl font-bold mb-3">Solicitar Análise Gratuita</h3>
              <p className="text-muted-foreground mb-8 text-sm leading-relaxed">Deixe seus dados abaixo. Um de nossos especialistas fará uma análise inicial do seu caso sem compromisso.</p>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <FaqSection />

      {/* FOOTER */}
      <Footer7 />

      {/* Floating WhatsApp Button */}
      <WhatsappButton />
    </>
  );
}
