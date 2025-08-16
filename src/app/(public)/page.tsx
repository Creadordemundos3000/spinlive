import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowRight, Gift, Heart, Users, Star, CheckCircle, ImageIcon, Film, Mic, FileText } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { LandingRoulette } from '@/components/landing-roulette';
import { ModelCard } from '@/components/model-card';
import { mockModels } from '@/lib/mock-data';
import { RewardShowcase } from '@/components/reward-showcase';

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-[100dvh] bg-background">
      <main className="flex-1">
        {/* Hero Section */}
        <section className="w-full py-20 md:py-32 lg:py-40 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent z-10" />
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-transparent" />
          <Image
            src="https://placehold.co/1920x1080.png"
            alt="Hero background"
            fill
            className="object-cover object-center opacity-20"
            data-ai-hint="sensual woman background"
          />
          <div className="container mx-auto px-4 md:px-6 text-center relative z-20">
            <div className="max-w-3xl mx-auto">
              <h1 className="text-4xl font-extrabold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl text-foreground animate-in fade-in slide-in-from-bottom-4 duration-700">
                Gira, Gana y Conecta
              </h1>
              <p className="mt-4 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-700 delay-200">
                Tu destino definitivo para obtener contenido exclusivo de tus modelos favoritas. Gira la ruleta, desbloquea recompensas y vive una experiencia única.
              </p>
              <div className="mt-8 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-400">
                <Button asChild size="lg" className="text-lg py-7 px-10 shadow-lg shadow-primary/20 hover:scale-105 transition-transform">
                  <Link href="/login">
                    Empezar Ahora <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section className="w-full py-16 md:py-24 bg-background border-y">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">¿Cómo Funciona?</h2>
              <p className="mt-3 max-w-2xl mx-auto text-muted-foreground">
                En solo tres sencillos pasos, estarás disfrutando de contenido exclusivo.
              </p>
            </div>
            <div className="grid gap-8 md:grid-cols-3">
              <Card className="text-center p-8 bg-card border-border/50 hover:border-primary/50 hover:bg-card/80 transition-all duration-300">
                <div className="flex justify-center mb-4">
                  <div className="bg-primary/10 text-primary rounded-full p-4">
                    <Heart className="h-8 w-8" />
                  </div>
                </div>
                <h3 className="text-xl font-bold">1. Descubre</h3>
                <p className="mt-2 text-muted-foreground">Explora nuestra selección de modelos y encuentra a tus favoritas.</p>
              </Card>
              <Card className="relative text-center p-8 bg-card border-border/50 hover:border-primary/50 hover:bg-card/80 transition-all duration-300 overflow-hidden">
                 <div className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-primary/10 to-transparent" />
                <div className="relative z-10 flex flex-col items-center justify-center h-full">
                    <div className="w-24 h-24 mb-4">
                        <LandingRoulette />
                    </div>
                    <h3 className="text-xl font-bold">2. Gira</h3>
                    <p className="mt-2 text-muted-foreground">Usa tus tokens para girar la ruleta y tener la oportunidad de ganar premios.</p>
                </div>
              </Card>
              <Card className="text-center p-8 bg-card border-border/50 hover:border-primary/50 hover:bg-card/80 transition-all duration-300">
                 <div className="flex justify-center mb-4">
                  <div className="bg-primary/10 text-primary rounded-full p-4">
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
          <div className="container mx-auto px-4 md:px-6 grid md:grid-cols-2 gap-16 items-center">
            <div className="relative w-full max-w-md mx-auto aspect-square">
               <Image src="https://placehold.co/600x600.png" alt="App Screenshot" data-ai-hint="app screenshot" fill className="rounded-xl shadow-2xl object-cover" />
                <div className="absolute -bottom-4 -right-4 bg-card p-4 rounded-lg shadow-xl border border-border/50">
                    <div className="flex items-center gap-3">
                        <Image src="https://placehold.co/40x40.png" alt="Model avatar" width={40} height={40} className="rounded-full" data-ai-hint="woman portrait"/>
                        <div>
                            <p className="font-bold text-sm">Mensaje de Luna</p>
                            <p className="text-xs text-muted-foreground">"Te veo girando... 😉"</p>
                        </div>
                    </div>
                </div>
            </div>
             <div className="space-y-6">
               <div className="inline-block rounded-lg bg-primary/10 text-primary px-3 py-1 text-sm font-semibold">Características Principales</div>
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">Todo lo que Amas en un Solo Lugar</h2>
              <p className="text-muted-foreground text-lg">
                Hemos diseñado SpinLive pensando en ti. Disfruta de una conexión más profunda con tus modelos favoritas a través de contenido que no encontrarás en ningún otro sitio.
              </p>
              <ul className="grid gap-4">
                <li className="flex items-start gap-4">
                  <CheckCircle className="h-6 w-6 mt-1 text-primary flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold">Contenido Exclusivo</h4>
                    <p className="text-muted-foreground">Accede a fotos, videos y audios únicos que los modelos crean solo para sus fans.</p>
                  </div>
                </li>
                 <li className="flex items-start gap-4">
                  <CheckCircle className="h-6 w-6 mt-1 text-primary flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold">Interacción Directa</h4>
                    <p className="text-muted-foreground">Recibe mensajes personalizados de los modelos cada vez que ganas un premio.</p>
                  </div>
                </li>
                 <li className="flex items-start gap-4">
                  <CheckCircle className="h-6 w-6 mt-1 text-primary flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold">Sistema de Tokens Justo</h4>
                    <p className="text-muted-foreground">Compra tokens y úsalos para girar. ¡También puedes ganar más tokens como premio!</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Meet the Models Section */}
        <section className="w-full py-16 md:py-24 bg-secondary/20 border-y">
            <div className="container mx-auto px-4 md:px-6">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">Conoce a las Modelos</h2>
                    <p className="mt-3 max-w-2xl mx-auto text-muted-foreground">
                        Una comunidad de modelos esperando conectar contigo.
                    </p>
                </div>
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {mockModels.slice(0, 4).map((model, index) => (
                        <div
                            key={model.id}
                            className="animate-in fade-in slide-in-from-bottom-4 duration-500 fill-mode-both"
                            style={{ animationDelay: `${index * 100}ms` }}
                        >
                            <ModelCard model={model} />
                        </div>
                    ))}
                </div>
                <div className="text-center mt-12">
                    <Button asChild size="lg">
                        <Link href="/home">
                            Ver Todas las Modelos <ArrowRight className="ml-2 h-5 w-5" />
                        </Link>
                    </Button>
                </div>
            </div>
        </section>

        {/* Reward Types Section */}
        <section className="w-full py-16 md:py-24">
            <div className="container mx-auto px-4 md:px-6">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">Desbloquea Recompensas Exclusivas</h2>
                    <p className="mt-3 max-w-2xl mx-auto text-muted-foreground">
                        Cada giro puede desbloquear una variedad de contenido íntimo y personal.
                    </p>
                </div>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
                   <RewardShowcase icon={<ImageIcon size={32} />} title="Fotos Privadas" description="Accede a galerías de fotos que no encontrarás en ningún otro lugar." />
                   <RewardShowcase icon={<Film size={32} />} title="Videos Personales" description="Clips exclusivos y momentos grabados solo para ti." />
                   <RewardShowcase icon={<Mic size={32} />} title="Mensajes de Voz" description="Escucha su voz susurrándote dulces palabras." />
                   <RewardShowcase icon={<FileText size={32} />} title="Textos Coquetos" description="Recibe mensajes directos y personales que alegran tu día." />
                </div>
            </div>
        </section>

        {/* Testimonials Section */}
        <section className="w-full py-16 md:py-24 bg-secondary/20 border-y">
            <div className="container mx-auto px-4 md:px-6">
                 <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">Amado por los Fans</h2>
                     <p className="mt-3 max-w-2xl mx-auto text-muted-foreground">
                        No confíes solo en nuestra palabra. Esto es lo que dicen nuestros usuarios.
                    </p>
                </div>
                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                    <Card className="p-6 bg-card border-border/50">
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
                    <Card className="p-6 bg-card border-border/50">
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
                            <blockquote className="italic text-muted-foreground">"Finalmente una forma de sentirme más cerca de mis modelos favoritas. Los mensajes personalizados después de ganar son el mejor toque."</blockquote>
                        </CardContent>
                    </Card>
                    <Card className="p-6 bg-card border-border/50">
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
                <Button asChild size="lg" className="text-lg py-7 px-10 shadow-lg shadow-primary/20 hover:scale-105 transition-transform">
                  <Link href="/login">
                    Crear Mi Cuenta Gratis <Users className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
