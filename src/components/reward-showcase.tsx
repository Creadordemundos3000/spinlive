
'use client';

import { Card, CardContent } from "@/components/ui/card";

interface RewardShowcaseProps {
    icon: React.ReactNode;
    title: string;
    description: string;
}

export function RewardShowcase({ icon, title, description }: RewardShowcaseProps) {
    return (
        <Card className="text-center p-6 bg-card border-border/50 hover:border-primary/50 hover:bg-card/80 transition-all duration-300 hover:-translate-y-1">
            <CardContent className="p-0 flex flex-col items-center gap-4">
                <div className="bg-primary/10 text-primary rounded-full p-4">
                    {icon}
                </div>
                <h3 className="text-lg font-bold">{title}</h3>
                <p className="text-sm text-muted-foreground">{description}</p>
            </CardContent>
        </Card>
    )
}
