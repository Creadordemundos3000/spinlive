
'use client';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Coins, Mail, Sparkles } from 'lucide-react';
import { usePathname } from 'next/navigation';

export function Header() {
  const pathname = usePathname();
  // We'll use the path to determine if we should show the logged-in or logged-out header.
  // This is a temporary solution for this prototype. In a real app, you'd use an auth state.
  const isLoggedIn = !pathname.includes('/login') && pathname !== '/';

  if (pathname === '/login') return null; // Hide header on login page


  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 max-w-screen-2xl items-center">
        <Link href="/" className="mr-6 flex items-center space-x-2">
          <Sparkles className="h-6 w-6 text-primary" />
          <span className="font-bold sm:inline-block">SpinLive</span>
        </Link>
        
        <nav className="flex-1">
          {isLoggedIn && (
            <div className="hidden md:flex gap-4">
               <Button variant={pathname === '/home' ? 'secondary' : 'ghost'} asChild>
                <Link href="/home">Inicio</Link>
              </Button>
              <Button variant={pathname === '/inbox' ? 'secondary' : 'ghost'} asChild>
                <Link href="/inbox">Bandeja de Entrada</Link>
              </Button>
               <Button variant={pathname === '/tokens' ? 'secondary' : 'ghost'} asChild>
                <Link href="/tokens">Tokens</Link>
              </Button>
            </div>
          )}
        </nav>

        <div className="flex flex-1 items-center justify-end space-x-2 md:space-x-4">
          {isLoggedIn ? (
            <>
              <Button variant="ghost" size="icon" className="relative" asChild>
                <Link href="/inbox">
                  <Mail className="h-5 w-5" />
                  <span className="sr-only">Bandeja de Entrada</span>
                  {3 > 0 && ( // Mock unread messages
                    <span className="absolute top-0 right-0 flex h-4 w-4 items-center justify-center rounded-full bg-destructive text-xs font-semibold text-destructive-foreground">
                      3
                    </span>
                  )}
                </Link>
              </Button>
              <Button variant="outline" asChild>
                <Link href="/tokens">
                  <Coins className="mr-2 h-4 w-4 text-yellow-400" />
                  <span className='hidden sm:inline'>{(1250).toLocaleString()}</span>
                  <span className='sm:hidden'>{((1250)/1000).toFixed(1)}k</span>
                </Link>
              </Button>
              <Avatar className="h-8 w-8">
                <AvatarImage src="https://placehold.co/40x40.png" alt="User Avatar" data-ai-hint="avatar" />
                <AvatarFallback>U</AvatarFallback>
              </Avatar>
            </>
          ) : (
            <Button asChild>
              <Link href="/login">Iniciar Sesión</Link>
            </Button>
          )}
        </div>
      </div>
    </header>
  );
}

    