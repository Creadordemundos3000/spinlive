
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Coins, PlusCircle, Star } from 'lucide-react';
import { mockTokenPackages } from '@/lib/mock-data';

export default function TokensPage() {
  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <div className="text-center animate-in fade-in slide-in-from-bottom-4 duration-500">
        <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl">Obtén Más Tokens</h1>
        <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
          Compra paquetes de tokens para seguir girando y ganando recompensas exclusivas de tus modelos favoritas.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {mockTokenPackages.map((pkg, index) => (
          <div
            key={pkg.id}
            className="animate-in fade-in slide-in-from-bottom-4 duration-500 fill-mode-both"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <Card className="flex h-full flex-col text-center transition-all hover:shadow-primary/50 hover:shadow-lg hover:-translate-y-1">
              {index === 1 && ( // Highlight the second package as popular
                 <div className="relative">
                  <div className="absolute -top-4 right-4 flex items-center gap-1 rounded-full bg-accent px-3 py-1 text-sm font-bold text-accent-foreground">
                      <Star className="h-4 w-4" />
                      <span>POPULAR</span>
                  </div>
                 </div>
              )}
              <CardHeader className="flex-grow">
                <CardTitle className="flex items-center justify-center gap-2 text-4xl font-bold">
                  <Coins className="h-8 w-8 text-yellow-400" />
                  {pkg.tokens.toLocaleString()}
                </CardTitle>
                {pkg.bonusTokens && (
                  <CardDescription className="font-semibold text-green-400">
                    + {pkg.bonusTokens.toLocaleString()} ¡De Regalo!
                  </CardDescription>
                )}
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold">${pkg.priceUSD.toFixed(2)}</p>
              </CardContent>
              <CardFooter>
                <Button className="w-full">
                  <PlusCircle className="mr-2 h-4 w-4" />
                  Comprar
                </Button>
              </CardFooter>
            </Card>
          </div>
        ))}
      </div>
    </div>
  );
}
