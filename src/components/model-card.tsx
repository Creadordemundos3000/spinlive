import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Coins, Sparkles } from 'lucide-react';
import type { Model } from '@/lib/types';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

interface ModelCardProps {
  model: Model;
}

export function ModelCard({ model }: ModelCardProps) {
  return (
    <Link href={`/model/${model.id}`} className="group block">
      <Card className="flex h-full flex-col overflow-hidden transition-all duration-300 ease-in-out hover:shadow-primary/50 hover:shadow-lg hover:-translate-y-1">
        <CardHeader className="relative h-32 p-0">
          <Image
            src="https://placehold.co/400x160.png"
            alt={`${model.displayName}'s banner`}
            width={400}
            height={160}
            className="h-full w-full object-cover"
            data-ai-hint="abstract gradient"
          />
          <div className="absolute bottom-0 left-4 translate-y-1/2">
            <Avatar className="h-20 w-20 border-4 border-background">
              <AvatarImage src={model.avatarURL} alt={model.displayName} data-ai-hint="portrait woman" />
              <AvatarFallback>{model.displayName.charAt(0)}</AvatarFallback>
            </Avatar>
          </div>
        </CardHeader>
        <CardContent className="flex-grow pt-12">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-bold">{model.displayName}</h3>
             <Badge variant="outline" className="capitalize">
                <span className={cn("mr-2 h-2 w-2 rounded-full", model.status === 'online' ? 'bg-green-400 animate-pulse' : 'bg-gray-500')}></span>
                {model.status === 'online' ? 'En Línea' : 'Desconectada'}
            </Badge>
          </div>
          <p className="mt-2 text-sm text-muted-foreground">{model.bio}</p>
        </CardContent>
        <CardFooter>
          <Button className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
            <Sparkles className="mr-2 h-4 w-4" />
            Girar por
            <Coins className="mx-2 h-4 w-4" />
            {model.spinCost}
          </Button>
        </CardFooter>
      </Card>
    </Link>
  );
}
