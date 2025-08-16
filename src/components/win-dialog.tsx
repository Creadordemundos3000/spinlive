
'use client';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { ArrowRight, Gift, Sparkles } from 'lucide-react';
import type { Prize } from '@/lib/types';
import Link from 'next/link';

interface WinDialogProps {
  isOpen: boolean;
  onClose: () => void;
  spinResult: Prize | null;
  aiMessage: string | null;
  modelName: string;
}

export function WinDialog({ isOpen, onClose, spinResult, aiMessage, modelName }: WinDialogProps) {
  if (!spinResult) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md text-center">
        <DialogHeader>
          <DialogTitle className="flex flex-col items-center justify-center gap-2 text-2xl text-primary">
            <Gift className="h-8 w-8" />
            ¡Felicidades!
          </DialogTitle>
          <DialogDescription>
            Ganaste: <span className="font-bold">{spinResult.title}!</span>
          </DialogDescription>
        </DialogHeader>
        <div className="flex flex-col items-center gap-4 py-4">
          <p className="text-muted-foreground">{spinResult.description}</p>
          <blockquote className="w-full rounded-lg border-l-4 border-primary/50 bg-secondary/30 p-4 italic text-primary">
            <p className="mb-2 text-sm text-left text-muted-foreground">Un mensaje de {modelName}:</p>
            "{aiMessage || '...'}"
          </blockquote>
        </div>
        <DialogFooter className="sm:justify-center flex-col sm:flex-col sm:space-x-0 gap-2">
            <Button onClick={onClose} size="lg">
                Girar de Nuevo <Sparkles className="ml-2 h-4 w-4" />
            </Button>
            <Button variant="outline" size="lg" asChild>
                <Link href="/inbox">
                    Ir a tu Bandeja de Entrada <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
            </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
