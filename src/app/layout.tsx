import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import { cn } from '@/lib/utils';
import { Space_Grotesk } from 'next/font/google';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
});

export const metadata: Metadata = {
  title: 'SpinLive',
  description: 'Compra tokens y gira la ruleta para obtener contenido exclusivo de tus modelos favoritas.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="dark">
      <body className={cn("min-h-screen bg-background font-sans antialiased", spaceGrotesk.variable)}>
        {children}
        <Toaster />
      </body>
    </html>
  );
}
