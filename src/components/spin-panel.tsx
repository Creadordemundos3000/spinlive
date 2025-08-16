'use client';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Coins, Sparkles } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

interface SpinPanelProps {
    cost: number;
    balance: number;
}

export function SpinPanel({ cost, balance }: SpinPanelProps) {
    const [isSpinning, setIsSpinning] = useState(false);

    const handleSpin = () => {
        if (balance < cost) return;
        setIsSpinning(true);
        // This would trigger the actual spin logic
        // For demonstration, we just simulate the duration
        setTimeout(() => setIsSpinning(false), 5000);
    };

    return (
        <Card className="bg-card/50 shadow-lg">
            <CardHeader>
                <CardTitle>Spin the Wheel</CardTitle>
                <CardDescription>Your chance to win exclusive rewards!</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col items-center gap-4">
                <div className="text-center">
                    <p className="text-muted-foreground">Your Balance</p>
                    <p className="flex items-center justify-center gap-2 text-2xl font-bold">
                        <Coins className="h-6 w-6 text-yellow-400" />
                        {balance.toLocaleString()}
                    </p>
                </div>
                <Button 
                    size="lg" 
                    className="w-full py-8 text-lg font-bold"
                    onClick={handleSpin}
                    disabled={isSpinning || balance < cost}
                >
                    <Sparkles className="mr-2 h-6 w-6" />
                    {isSpinning ? 'Spinning...' : (
                        <span className="flex items-center gap-2">
                            Spin for {cost}
                            <Coins className="h-5 w-5" />
                        </span>
                    )}
                </Button>
                 {balance < cost && !isSpinning && (
                    <Button variant="destructive" asChild className="w-full">
                        <Link href="/tokens">Not enough tokens</Link>
                    </Button>
                )}
            </CardContent>
        </Card>
    )
}
