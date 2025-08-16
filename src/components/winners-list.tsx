
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import type { Spin } from "@/lib/types";
import { formatDistanceToNow } from 'date-fns';
import { es } from 'date-fns/locale';

interface WinnersListProps {
    spins: Spin[];
}

export function WinnersList({ spins }: WinnersListProps) {
    return (
        <Card className="bg-card/50 shadow-lg animate-in fade-in slide-in-from-right-4 duration-500 delay-500 fill-mode-both">
            <CardHeader>
                <CardTitle>Últimos Ganadores</CardTitle>
            </CardHeader>
            <CardContent>
                <ul className="space-y-4">
                    {spins.slice(0, 10).map(spin => (
                        <li key={spin.id} className="flex items-center gap-4">
                            <Avatar>
                                <AvatarImage src={spin.userAvatar} alt={spin.userName} data-ai-hint="avatar"/>
                                <AvatarFallback>{spin.userName.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <div className="flex-grow overflow-hidden">
                                <p className="truncate font-semibold">{spin.userName} ganó <span className="text-primary">{spin.prizeTitle}</span></p>
                                <p className="text-sm text-muted-foreground">{formatDistanceToNow(spin.createdAt, { addSuffix: true, locale: es })}</p>
                            </div>
                        </li>
                    ))}
                </ul>
            </CardContent>
        </Card>
    );
}
