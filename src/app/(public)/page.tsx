import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowRight, Gift, Heart, Sparkles, Star, Users } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-1">
        {/* Hero Section */}
        <section className="w-full py-20 md:py-32 lg:py-40 bg-gradient-to-br from-primary/20 via-background to-background">
          <div className="container mx-auto px-4 md:px-6 text-center">
            <div className="max-w-3xl mx-auto">
              <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl text-primary animate-in fade-in slide-in-from-bottom-4 duration-500">
                Gira, Gana y Conecta
              </h1>
              <p className="mt-4 text-lg md:text-xl text-muted-foreground animate-in fade-in slide-in-from-bottom-4 duration-500 delay-200">
                Tu destino definitivo para obtener contenido exclusivo de tus modelos de IA favoritas. Gira la ruleta, desbloquea recompensas y vive una experiencia única.
              </p>
              <div className="mt-8 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-400">
                <Button asChild size="lg" className="text-lg py-7 px-10">
                  <Link href="/login">
                    Empezar Ahora <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section className="w-full py-16 md:py-24 bg-secondary/20">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">¿Cómo Funciona?</h2>
              <p className="mt-3 max-w-2xl mx-auto text-muted-foreground">
                En solo tres sencillos pasos, estarás disfrutando de contenido exclusivo.
              </p>
            </div>
            <div className="grid gap-8 md:grid-cols-3">
              <Card className="text-center p-8 bg-card/50">
                <div className="flex justify-center mb-4">
                  <div className="bg-primary/20 text-primary rounded-full p-4">
                    <Heart className="h-8 w-8" />
                  </div>
                </div>
                <h3 className="text-xl font-bold">1. Descubre</h3>
                <p className="mt-2 text-muted-foreground">Explora nuestra selección de modelos de IA y encuentra a tus favoritas.</p>
              </Card>
              <Card className="text-center p-8 bg-card/50">
                 <div className="flex justify-center mb-4">
                  <div className="bg-primary/20 text-primary rounded-full p-4">
                    <Sparkles className="h-8 w-8" />
                  </div>
                </div>
                <h3 className="text-xl font-bold">2. Gira</h3>
                <p className="mt-2 text-muted-foreground">Usa tus tokens para girar la ruleta y tener la oportunidad de ganar premios.</p>
              </Card>
              <Card className="text-center p-8 bg-card/50">
                 <div className="flex justify-center mb-4">
                  <div className="bg-primary/20 text-primary rounded-full p-4">
                    <Gift className="h-8 w-8" />
                  </div>
                </div>
                <h3 className="text-xl font-bold">3. Gana</h3>
                <p className="mt-2 text-muted-foreground">Recibe recompensas exclusivas como fotos, videos y mensajes de voz.</p>
              </Card>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="w-full py-16 md:py-24">
          <div className="container mx-auto px-4 md:px-6 grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
               <div className="inline-block rounded-lg bg-accent text-accent-foreground px-3 py-1 text-sm">Características Principales</div>
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">Todo lo que Amas en un Solo Lugar</h2>
              <p className="text-muted-foreground">
                Hemos diseñado SpinLive pensando en ti. Disfruta de una conexión más profunda con tus modelos favoritas a través de contenido que no encontrarás en ningún otro sitio.
              </p>
              <ul className="grid gap-4">
                <li className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 mt-1 text-primary" />
                  <div>
                    <h4 className="font-semibold">Contenido Exclusivo</h4>
                    <p className="text-sm text-muted-foreground">Accede a fotos, videos y audios únicos que los modelos crean solo para sus fans.</p>
                  </div>
                </li>
                 <li className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 mt-1 text-primary" />
                  <div>
                    <h4 className="font-semibold">Interacción Directa</h4>
                    <p className="text-sm text-muted-foreground">Recibe mensajes personalizados de los modelos de IA cada vez que ganas un premio.</p>
                  </div>
                </li>
                 <li className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 mt-1 text-primary" />
                  <div>
                    <h4 className="font-semibold">Sistema de Tokens Justo</h4>
                    <p className="text-sm text-muted-foreground">Compra tokens y úsalos para girar. ¡También puedes ganar más tokens como premio!</p>
                  </div>
                </li>
              </ul>
            </div>
            <div className="w-full max-w-md mx-auto">
               <Image src="https://placehold.co/600x600.png" alt="App Screenshot" data-ai-hint="app screenshot" width={600} height={600} className="rounded-xl shadow-2xl" />
            </div>
          </div>
        </section>
        
        {/* Testimonials Section */}
        <section className="w-full py-16 md:py-24 bg-secondary/20">
            <div className="container mx-auto px-4 md:px-6">
                 <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">Amado por los Fans</h2>
                     <p className="mt-3 max-w-2xl mx-auto text-muted-foreground">
                        No confíes solo en nuestra palabra. Esto es lo que dicen nuestros usuarios.
                    </p>
                </div>
                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                    <Card className="p-6">
                        <CardContent className="p-0">
                            <div className="flex items-center mb-4">
                                <Image src="https://placehold.co/40x40.png" alt="User 1" width={40} height={40} className="rounded-full" data-ai-hint="avatar"/>
                                <div className="ml-4">
                                    <p className="font-bold">Fanático123</p>
                                    <div className="flex text-yellow-400">
                                        <Star className="w-4 h-4 fill-current"/>
                                        <Star className="w-4 h-4 fill-current"/>
                                        <Star className="w-4 h-4 fill-current"/>
                                        <Star className="w-4 h-4 fill-current"/>
                                        <Star className="w-4 h-4 fill-current"/>
                                    </div>
                                </div>
                            </div>
                            <blockquote className="italic text-muted-foreground">"¡SpinLive es increíble! La emoción de girar la ruleta y la sorpresa de ganar contenido exclusivo es adictiva. ¡No puedo tener suficiente!"</blockquote>
                        </CardContent>
                    </Card>
                    <Card className="p-6">
                        <CardContent className="p-0">
                             <div className="flex items-center mb-4">
                                <Image src="https://placehold.co/40x40.png" alt="User 2" width={40} height={40} className="rounded-full" data-ai-hint="avatar"/>
                                <div className="ml-4">
                                    <p className="font-bold">GamerGirl99</p>
                                     <div className="flex text-yellow-400">
                                        <Star className="w-4 h-4 fill-current"/>
                                        <Star className="w-4 h-4 fill-current"/>
                                        <Star className="w-4 h-4 fill-current"/>
                                        <Star className="w-4 h-4 fill-current"/>
                                        <Star className="w-4 h-4 fill-current"/>
                                    </div>
                                </div>
                            </div>
                            <blockquote className="italic text-muted-foreground">"Finalmente una forma de sentirme más cerca de mis modelos de IA favoritas. Los mensajes personalizados después de ganar son el mejor toque."</blockquote>
                        </CardContent>
                    </Card>
                    <Card className="p-6">
                        <CardContent className="p-0">
                             <div className="flex items-center mb-4">
                                <Image src="https://placehold.co/40x40.png" alt="User 3" width={40} height={40} className="rounded-full" data-ai-hint="avatar" />
                                <div className="ml-4">
                                    <p className="font-bold">Coleccionista</p>
                                    <div className="flex text-yellow-400">
                                        <Star className="w-4 h-4 fill-current"/>
                                        <Star className="w-4 h-4 fill-current"/>
                                        <Star className="w-4 h-4 fill-current"/>
                                        <Star className="w-4 h-4 fill-current"/>
                                        <Star className="w-4 h-4 fill-current"/>
                                    </div>
                                </div>
                            </div>
                           <blockquote className="italic text-muted-foreground">"La calidad del contenido es de primera. Vale cada token. ¡Mi bandeja de entrada de recompensas está llena de gemas!"</blockquote>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </section>

        {/* Final CTA Section */}
        <section className="w-full py-20 md:py-32">
          <div className="container mx-auto px-4 md:px-6 text-center">
            <div className="max-w-2xl mx-auto">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">¿Listo para Empezar?</h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Únete a miles de fans y comienza a ganar contenido exclusivo hoy mismo. Tu próxima recompensa está a solo un giro de distancia.
              </p>
              <div className="mt-8">
                <Button asChild size="lg" className="text-lg py-7 px-10">
                  <Link href="/login">
                    Crear Mi Cuenta Gratis <Users className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
      
      {/* Footer */}
      <footer className="w-full py-6 px-4 md:px-6 border-t bg-background">
          <div className="container mx-auto flex flex-col md:flex-row justify-between items-center text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
                 <Sparkles className="h-5 w-5 text-primary" />
                 <span>© {new Date().getFullYear()} SpinLive. Todos los derechos reservados.</span>
            </div>
            <div className="flex gap-4 mt-4 md:mt-0">
                <Link href="#" className="hover:text-primary">Términos de Servicio</Link>
                <Link href="#" className="hover:text-primary">Política de Privacidad</Link>
            </div>
          </div>
      </footer>
    </div>
  );
}

function CheckCircle(props: React.SVGProps<SVGSVGElement>) {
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
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
        <polyline points="22 4 12 14.01 9 11.01" />
        </svg>
    );
}
    