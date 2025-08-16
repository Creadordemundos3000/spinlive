
'use client';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Sparkles } from "lucide-react";
import Link from "next/link";
import { useRouter } from 'next/navigation';

export default function LoginPage() {
    const router = useRouter();

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        // In a real app, you would handle authentication here.
        // For this prototype, we'll just redirect to the home page.
        router.push('/home');
    }

  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
        <div className="absolute top-8 left-8">
            <Link href="/" className="flex items-center space-x-2 text-primary">
                <Sparkles className="h-6 w-6" />
                <span className="font-bold text-lg">SpinLive</span>
            </Link>
        </div>
      <Card className="w-full max-w-sm mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
        <form onSubmit={handleLogin}>
            <CardHeader className="text-center">
                <CardTitle className="text-2xl">¡Bienvenido de Nuevo!</CardTitle>
                <CardDescription>Ingresa tus credenciales para continuar.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="space-y-2">
                    <Label htmlFor="email">Correo Electrónico</Label>
                    <Input id="email" type="email" placeholder="tu@email.com" required />
                </div>
                <div className="space-y-2">
                    <div className="flex items-center justify-between">
                        <Label htmlFor="password">Contraseña</Label>
                        <Link href="#" className="text-sm text-primary hover:underline">
                            ¿Olvidaste tu contraseña?
                        </Link>
                    </div>
                    <Input id="password" type="password" required />
                </div>
            </CardContent>
            <CardFooter className="flex flex-col gap-4">
                <Button type="submit" className="w-full">Iniciar Sesión</Button>
                <p className="text-sm text-center text-muted-foreground">
                    ¿No tienes una cuenta? <Link href="#" className="text-primary hover:underline font-semibold">Regístrate</Link>
                </p>
            </CardFooter>
        </form>
      </Card>
    </div>
  );
}

    