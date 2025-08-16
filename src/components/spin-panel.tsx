
'use client';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Coins, Sparkles, BotMessageSquare } from "lucide-react";
import Link from "next/link";

interface SpinPanelProps {
    cost: number;
    balance: number;
    isSpinning: boolean;
    onSpin: () => void;
    modelName: string;
    isLoadingMessage: boolean;
}

export function SpinPanel({ cost, balance, isSpinning, onSpin, modelName, isLoadingMessage }: SpinPanelProps) {
    return (
        <Card className="bg-card/50 shadow-lg animate-in fade-in slide-in-from-right-4 duration-500 delay-300 fill-mode-both">
            <CardHeader>
                <CardTitle>Spin the Wheel</CardTitle>
                {!isSpinning && !isLoadingMessage && (
                    <CardDescription>Your chance to win exclusive rewards!</CardDescription>
                )}
                {(isSpinning || isLoadingMessage) && (
                     <CardDescription className="text-primary animate-pulse">
                        {isSpinning ? 'Good luck!' : 'Waiting for message...'}
                    </CardDescription>
                )}
            </CardHeader>
            <CardContent className="flex flex-col items-center gap-4">
                <div className="text-center">
                    <p className="text-muted-foreground">Your Balance</p>
                    <p className="flex items-center justify-center gap-2 text-2xl font-bold">
                        <Coins className="h-6 w-6 text-yellow-400" />
                        {balance.toLocaleString()}
                    </p>
                </div>
                 <div className="flex h-16 w-full items-center justify-center rounded-lg bg-secondary/30 p-4 text-center">
                    {isLoadingMessage ? (
                         <div className="flex items-center gap-2 text-muted-foreground">
                            <BotMessageSquare className="h-5 w-5 animate-pulse" />
                            <span>{modelName} is typing...</span>
                        </div>
                    ) : (
                         <p className="text-muted-foreground">Spin to see a message from {modelName}!</p>
                    )}
                </div>
                <Button 
                    size="lg" 
                    className="w-full py-8 text-lg font-bold"
                    onClick={onSpin}
                    disabled={isSpinning || balance < cost || isLoadingMessage}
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
