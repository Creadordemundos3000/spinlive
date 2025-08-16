import { Sparkles } from "lucide-react";
import Link from "next/link";

function TwitterIcon(props: React.SVGProps<SVGSVGElement>) {
    return (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <path d="M22 4s-.7 2.1-2 3.4c1.6 1.4 3.3 4.9 3 7.1 0 .8-.4 1.5-.9 2.2-1.3 1.8-4.2 3.3-7.5 3.6-3.3.3-7.4-1-10.3-4.1C2 15.6.9 11.3.8 8.4c-.1-3.3 2-6.5 5.5-8.2 3.5-1.7 7.5-1.5 9.5-1.5s3.5 1.5 4.5 2.5" />
        </svg>
    );
}

function InstagramIcon(props: React.SVGProps<SVGSVGElement>) {
    return (
      <svg
        {...props}
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </svg>
    )
  }
  
  function FacebookIcon(props: React.SVGProps<SVGSVGElement>) {
    return (
      <svg
        {...props}
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    )
  }

export function Footer() {
    return (
        <footer className="w-full bg-secondary/20 text-muted-foreground border-t">
            <div className="container mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 px-4 py-12 md:px-6">
                <div className="flex flex-col gap-4">
                    <Link href="/" className="flex items-center space-x-2">
                        <Sparkles className="h-6 w-6 text-primary" />
                        <span className="font-bold text-lg text-foreground">SpinLive</span>
                    </Link>
                    <p className="text-sm">
                        La plataforma definitiva para conectar con tus modelos favoritas.
                    </p>
                    <div className="flex space-x-4">
                        <Link href="#" className="text-muted-foreground hover:text-primary"><TwitterIcon className="h-5 w-5"/></Link>
                        <Link href="#" className="text-muted-foreground hover:text-primary"><InstagramIcon className="h-5 w-5"/></Link>
                        <Link href="#" className="text-muted-foreground hover:text-primary"><FacebookIcon className="h-5 w-5"/></Link>
                    </div>
                </div>
                <div>
                    <h4 className="font-semibold text-foreground mb-4">Navegación</h4>
                    <ul className="space-y-2 text-sm">
                        <li><Link href="/home" className="hover:text-primary">Inicio</Link></li>
                        <li><Link href="/inbox" className="hover:text-primary">Bandeja de Entrada</Link></li>
                        <li><Link href="/tokens" className="hover:text-primary">Comprar Tokens</Link></li>
                    </ul>
                </div>
                <div>
                    <h4 className="font-semibold text-foreground mb-4">Legal</h4>
                    <ul className="space-y-2 text-sm">
                        <li><Link href="#" className="hover:text-primary">Términos de Servicio</Link></li>
                        <li><Link href="#" className="hover:text-primary">Política de Privacidad</Link></li>
                        <li><Link href="#" className="hover:text-primary">Política de Reembolsos</Link></li>
                    </ul>
                </div>
                <div>
                    <h4 className="font-semibold text-foreground mb-4">Soporte</h4>
                    <ul className="space-y-2 text-sm">
                        <li><Link href="#" className="hover:text-primary">Contacto</Link></li>
                        <li><Link href="#" className="hover:text-primary">Preguntas Frecuentes</Link></li>
                    </ul>
                </div>
            </div>
            <div className="border-t border-border">
                <div className="container mx-auto flex justify-center items-center py-4 px-4 md:px-6">
                    <p className="text-sm text-center">
                        © {new Date().getFullYear()} SpinLive. Todos los derechos reservados.
                    </p>
                </div>
            </div>
        </footer>
    );
}
