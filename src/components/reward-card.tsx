import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Film, FileText, ImageIcon, Mic, Package, PlayCircle } from 'lucide-react';
import type { Reward, PrizeType } from '@/lib/types';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';

interface RewardCardProps {
  reward: Reward;
}

const prizeIcons: Record<PrizeType, React.ReactElement> = {
  text: <FileText className="h-8 w-8 text-accent" />,
  image: <ImageIcon className="h-8 w-8 text-accent" />,
  audio: <Mic className="h-8 w-8 text-accent" />,
  video: <Film className="h-8 w-8 text-accent" />,
  pack: <Package className="h-8 w-8 text-accent" />,
};

export function RewardCard({ reward }: RewardCardProps) {
  const { model, prize, deliveredAt, message } = reward;

  return (
    <Card className="overflow-hidden transition-shadow hover:shadow-lg">
      <CardContent className="p-0 md:flex">
        <div className="relative flex-shrink-0 bg-secondary md:w-1/3">
          {prize.type === 'image' && prize.mediaRef ? (
            <Image
              src={prize.mediaRef}
              alt={prize.title}
              width={400}
              height={400}
              className="h-full w-full object-cover"
              data-ai-hint="selfie woman"
            />
          ) : (
            <div className="flex h-48 w-full items-center justify-center md:h-full">
              {prizeIcons[prize.type]}
            </div>
          )}
          {(prize.type === 'video' || prize.type === 'audio') && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/50">
              <Button variant="ghost" size="icon" className="h-16 w-16 rounded-full bg-black/30 hover:bg-black/50">
                <PlayCircle className="h-12 w-12 text-white/80" />
              </Button>
            </div>
          )}
        </div>
        <div className="flex flex-col p-6">
          <div className="flex items-center gap-3">
            <Avatar>
              <AvatarImage src={model.avatarURL} alt={model.displayName} data-ai-hint="portrait woman" />
              <AvatarFallback>{model.displayName.charAt(0)}</AvatarFallback>
            </Avatar>
            <div>
              <p className="font-semibold">De {model.displayName}</p>
              <p className="text-sm text-muted-foreground">{format(deliveredAt, "d 'de' MMMM 'de' yyyy 'a las' h:mm a", { locale: es })}</p>
            </div>
          </div>
          <div className="mt-4 flex-grow">
            <h3 className="text-xl font-bold text-primary">{prize.title}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{prize.description}</p>
            <blockquote className="mt-4 border-l-2 border-primary/50 bg-secondary/30 px-4 py-2 italic text-foreground/90 rounded-r-md">
              "{message}"
            </blockquote>
          </div>
          <div className="mt-6">
            <Button>Ver Contenido</Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
