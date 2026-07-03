import { FileText, CheckCircle2, ShieldCheck, ClipboardList, RefreshCw, UserCheck, Stethoscope, MapPin } from "lucide-react";
import licencasAlvaras from '@/app/licencas_e_alvaras.jpg';

export function BentoNichos() {
  return (
    <div className="flex w-full items-center justify-center">
      <div className="grid w-full max-w-5xl grid-cols-12 gap-4 p-4">

        {/* Row 1: Licenças e Alvarás — card grande horizontal */}
        <div className="col-span-12 flex h-auto min-h-[152px] flex-col sm:flex-row bg-background rounded-[2rem] border border-border overflow-hidden shadow-sm hover:shadow-md transition-shadow group">
          <div className="relative h-[180px] w-full shrink-0 overflow-hidden sm:h-auto sm:w-[280px]">
            <img
              alt="Licenças e Alvarás"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              loading="lazy"
              src={licencasAlvaras.src}
            />
          </div>
          <div className="flex flex-1 flex-col p-6 md:p-8 gap-3">
            <div className="gap-1 flex-1">
              <div className="flex items-center gap-2 text-accent mb-2">
                <FileText className="w-5 h-5" />
                <span className="text-xs font-bold uppercase tracking-wider">Serviço Principal</span>
              </div>
              <h3 className="pr-8 text-xl md:text-2xl font-bold text-foreground">Licenças e Alvarás para Empresas e Estabelecimentos</h3>
              <p className="text-muted-foreground text-sm mt-2 max-w-md">
                Obtenção, renovação e regularização de licenças e alvarás exigidos pelos órgãos competentes. Do protocolo à aprovação, nós conduzimos todo o processo.
              </p>
              <div className="flex flex-wrap gap-2 mt-3">
                {[
                  'Alvará de Funcionamento',
                  'Licenciamento Sanitário',
                  'AVCB / CLCB',
                  'CETESB e Licenças Ambientais',
                  'POP e Manual de Boas Práticas',
                  'Regularização e Pré-vistoria',
                ].map((tag) => (
                  <span key={tag} className="inline-flex items-center rounded-full border border-border bg-muted/60 px-3 py-1 text-xs font-medium text-foreground/70">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            <div className="mt-auto flex w-full flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between pt-4 border-t border-border/50">
              <div className="flex flex-col">
                <span className="text-sm font-bold text-foreground flex items-center gap-1"><CheckCircle2 className="w-4 h-4 text-green-500" /> Acompanhamento Total</span>
                <span className="text-xs text-muted-foreground">Do início ao fim do processo.</span>
              </div>
              <a href="https://wa.me/5511919679711" target="_blank" rel="noopener noreferrer" className="inline-flex h-10 items-center justify-center rounded-lg bg-primary px-5 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90 w-full sm:w-auto">
                Falar com Especialista
              </a>
            </div>
          </div>
        </div>

        {/* Row 2 */}
        <div className="col-span-12 grid grid-cols-12 gap-4">

          {/* Esquerda — Cadastro CNES + cards de suporte */}
          <div className="col-span-12 grid grid-cols-12 gap-4 lg:col-span-6">

            {/* Card topo — CNES */}
            <div className="col-span-12 bg-background rounded-[2rem] border border-border p-6 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
                <div className="bg-primary/10 p-4 rounded-2xl h-fit shrink-0">
                  <ClipboardList className="text-primary size-8" />
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-xs font-bold text-accent uppercase tracking-wider">Saúde</span>
                  <h3 className="text-lg font-bold text-foreground">
                    Cadastro CNES — Estabelecimentos de Saúde
                  </h3>
                  <p className="text-sm text-muted-foreground mt-1 leading-relaxed">
                    Cadastro, atualização, alteração e encerramento do Cadastro Nacional de Estabelecimentos de Saúde junto ao Ministério da Saúde.
                  </p>
                </div>
              </div>
            </div>

            {/* Cards pequenos de suporte */}
            <div className="col-span-12 grid grid-cols-12 gap-4">
              <div className="col-span-12 gap-2 sm:col-span-6 bg-background rounded-[2rem] border border-border p-6 shadow-sm hover:shadow-md transition-shadow">
                <div className="bg-accent/10 w-12 h-12 rounded-xl flex items-center justify-center mb-4">
                  <MapPin className="text-accent h-6 w-6" />
                </div>
                <div className="mt-1">
                  <p className="text-base font-bold text-foreground leading-tight">Atendimento Nacional</p>
                  <p className="text-xs text-muted-foreground mt-1">Em todo o território.</p>
                </div>
                <div className="flex items-center gap-2 mt-4 pt-4 border-t border-border/50">
                  <ShieldCheck className="text-green-500 h-4 w-4" />
                  <p className="text-xs font-medium text-foreground">Do interior ao litoral</p>
                </div>
              </div>

              <div className="col-span-12 gap-2 sm:col-span-6 bg-background rounded-[2rem] border border-border p-6 shadow-sm hover:shadow-md transition-shadow">
                <div className="bg-primary/10 w-12 h-12 rounded-xl flex items-center justify-center mb-4">
                  <RefreshCw className="text-primary h-6 w-6" />
                </div>
                <div className="mt-1">
                  <p className="text-base font-bold text-foreground leading-tight">Acompanhamento</p>
                  <p className="text-xs text-muted-foreground mt-1">Do início ao fim.</p>
                </div>
                <div className="flex items-center gap-2 mt-4 pt-4 border-t border-border/50">
                  <CheckCircle2 className="text-green-500 h-4 w-4" />
                  <p className="text-xs font-medium text-foreground">Processo 100% conduzido</p>
                </div>
              </div>
            </div>
          </div>

          {/* Direita — Receituários Médicos (card com imagem dark) */}
          <div className="col-span-12 min-h-[300px] relative overflow-hidden rounded-[2rem] lg:col-span-6 group shadow-sm hover:shadow-md transition-shadow">
            <div className="absolute inset-0 bg-black/65 z-10"></div>
            <img
              alt="Receituários Médicos"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=1980&auto=format&fit=crop"
            />

            <div className="relative z-20 p-6 md:p-8 flex flex-col h-full justify-between text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
              <div className="flex items-center gap-2 text-accent mb-2">
                <Stethoscope className="w-5 h-5" />
                <span className="text-xs font-bold uppercase tracking-wider">Saúde e Clínicas</span>
              </div>

              <div className="mt-auto">
                <h3 className="text-2xl font-bold mb-2">
                  Receituários Médicos junto aos Conselhos de Medicina
                </h3>
                <p className="text-sm text-white mb-6 max-w-sm leading-relaxed">
                  Solicitação e renovação de receituários e notificações de receita junto ao CFM e Conselhos Regionais de Medicina.
                </p>
                <a href="https://wa.me/5511919679711" target="_blank" rel="noopener noreferrer" className="inline-flex h-10 items-center justify-center rounded-lg bg-white text-black px-6 text-sm font-bold shadow hover:bg-white/90 transition-colors w-full sm:w-auto">
                  Regularizar meu consultório
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Row 3 */}
        <div className="col-span-12 grid grid-cols-12 gap-4">

          {/* Esquerda — Quem Atendemos (card com imagem) */}
          <div className="relative col-span-12 h-[250px] sm:h-[300px] md:col-span-8 rounded-[2rem] overflow-hidden group shadow-sm hover:shadow-md transition-shadow">
            <div className="absolute inset-0 bg-black/65 z-10"></div>
            <img
              alt="Quem Atendemos"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?q=80&w=2070&auto=format&fit=crop"
            />

            <div className="relative z-20 p-6 md:p-8 flex flex-col h-full justify-end text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
              <div className="flex items-center gap-2 text-accent mb-2">
                <UserCheck className="w-5 h-5" />
                <span className="text-xs font-bold uppercase tracking-wider">Quem Atendemos</span>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <h3 className="text-2xl md:text-3xl font-bold mb-2">Empresas, Clínicas, Consultórios e Profissionais Liberais</h3>
                  <p className="text-sm md:text-base text-white max-w-md">
                    Atendemos qualquer segmento que necessite de regularização documental para operar com segurança e em conformidade com a legislação.
                  </p>
                </div>
                <a href="https://wa.me/5511919679711" target="_blank" rel="noopener noreferrer" className="inline-flex h-11 shrink-0 items-center justify-center rounded-lg bg-accent text-accent-foreground px-8 text-sm font-bold shadow hover:bg-accent/90 transition-colors w-full sm:w-auto">
                  Falar com Especialista
                </a>
              </div>
            </div>
          </div>

          {/* Direita — Diferenciais */}
          <div className="col-span-12 flex flex-col gap-2 md:col-span-4 md:justify-between bg-background rounded-[2rem] border border-border p-4 shadow-sm">
            <h4 className="font-bold text-foreground px-3 pt-2 mb-1">Por que escolher a Permits?</h4>

            <div className="flex flex-col gap-2 h-full justify-center">
              <div className="flex flex-row items-center gap-4 p-3 hover:bg-muted/50 rounded-xl transition-colors cursor-pointer group">
                <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:text-primary-foreground transition-colors text-primary">
                  <UserCheck className="w-5 h-5" />
                </div>
                <div className="flex flex-1 flex-col justify-center gap-0.5">
                  <h5 className="text-sm font-bold text-foreground">Atendimento Especializado</h5>
                  <p className="text-xs text-muted-foreground">Personalizado para cada segmento.</p>
                </div>
              </div>

              <div className="flex flex-row items-center gap-4 p-3 hover:bg-muted/50 rounded-xl transition-colors cursor-pointer group">
                <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:text-primary-foreground transition-colors text-primary">
                  <RefreshCw className="w-5 h-5" />
                </div>
                <div className="flex flex-1 flex-col justify-center gap-0.5">
                  <h5 className="text-sm font-bold text-foreground">Renovações Proativas</h5>
                  <p className="text-xs text-muted-foreground">Antes do vencimento, sem multas.</p>
                </div>
              </div>

              <div className="flex flex-row items-center gap-4 p-3 hover:bg-muted/50 rounded-xl transition-colors cursor-pointer group">
                <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:text-primary-foreground transition-colors text-primary">
                  <MapPin className="w-5 h-5" />
                </div>
                <div className="flex flex-1 flex-col justify-center gap-0.5">
                  <h5 className="text-sm font-bold text-foreground">Atuação Nacional</h5>
                  <p className="text-xs text-muted-foreground">Do interior ao litoral.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
