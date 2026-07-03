import { Code } from "lucide-react";
import Link from "next/link";
import logoPermits from '@/app/png permits.png';

export function Footer7() {
  return (
    <footer className="w-full bg-background text-foreground py-16 border-t border-border">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
          
          {/* Brand Col */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <img src={logoPermits.src} alt="Permits" className="h-10 w-auto object-contain" />
              <span className="text-xl font-bold tracking-widest uppercase text-accent">Permits</span>
            </div>
            <p className="text-sm text-muted-foreground max-w-xs">
              Abertura, regularização e gestão de licenças sem burocracia para o seu negócio decolar.
            </p>
            <div className="flex gap-4 mt-4">
              <a href="https://www.instagram.com/p/CwfTAaEOFQ9/?igsh=NHFuMGdpb3hqanhu" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="text-muted-foreground hover:text-accent transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
              </a>
              <a href="#" aria-label="Facebook" className="text-muted-foreground hover:text-accent transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
              </a>
              <a href="https://www.linkedin.com/in/health-permits-555099402/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="text-muted-foreground hover:text-accent transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
              </a>
            </div>
          </div>

          {/* Links Col 1 */}
          <div>
            <h4 className="font-bold text-primary mb-4">Serviços</h4>
            <ul className="flex flex-col gap-3 text-sm text-muted-foreground">
              <li><Link href="#nichos" className="hover:text-accent transition-colors">Cadastro de CNES</Link></li>
              <li><Link href="#nichos" className="hover:text-accent transition-colors">Alvarás e Licenças</Link></li>
              <li><Link href="#nichos" className="hover:text-accent transition-colors">Emissão de Receituários</Link></li>
            </ul>
          </div>

          {/* Links Col 2 */}
          <div>
            <h4 className="font-bold text-primary mb-4">A Empresa</h4>
            <ul className="flex flex-col gap-3 text-sm text-muted-foreground">
              <li><Link href="#sobre-nos" className="hover:text-accent transition-colors">Sobre Nós</Link></li>
              <li><Link href="#" className="hover:text-accent transition-colors">Equipe</Link></li>
              <li><Link href="#contato" className="hover:text-accent transition-colors">Contato</Link></li>
            </ul>
          </div>



        </div>
        
        <div className="mt-16 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-muted-foreground">
          <div className="flex flex-col md:flex-row items-center gap-2 md:gap-4">
            <p>© {new Date().getFullYear()} Permits. Todos os direitos reservados.</p>
            <span className="hidden md:inline text-border">|</span>
            <div className="flex items-center gap-1.5">
              <span>Desenvolvido por</span>
              <a href="#" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 font-bold text-foreground hover:text-blue-500 transition-colors">
                <Code className="w-4 h-4 text-blue-500" />
                SORC GROWTH
              </a>
            </div>
          </div>
          <div className="flex gap-4">
            <Link href="#" className="hover:text-primary">Termos de Serviço</Link>
            <Link href="#" className="hover:text-primary">Política de Privacidade</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
