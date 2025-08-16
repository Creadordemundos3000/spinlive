
'use client';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Coins, Sparkles, BotMessageSquare } from "lucide-react";
import Link from "next/link";
import { useState, useEffect } from "react";
import { reactiveMessage } from "@/ai/flows/reactive-message";
import type { Prize } from "@/lib/types";

interface SpinPanelProps {
    cost: number;
    balance: number;
    isSpinning: boolean;
    onSpin: () => void;
    modelName: string;
    spinResult: Prize | null;
}

export function SpinPanel({ cost, balance, isSpinning, onSpin, modelName, spinResult }: SpinPanelProps) {
    const [aiMessage, setAiMessage] = useState<string | null>(null);
    const [isLoadingMessage, setIsLoadingMessage] = useState(false);

    useEffect(() => {
        if (!isSpinning && spinResult) {
            setIsLoadingMessage(true);
            reactiveMessage({
                username: "Spin-Winner", // Placeholder username
                modelName: modelName,
                prizeTitle: spinResult.title,
            }).then(response => {
                setAiMessage(response.message);
                setIsLoadingMessage(false);
            }).catch(error => {
                console.error("Failed to get reactive message:", error);
                setAiMessage("Congratulations! You won!"); // Fallback message
                setIsLoadingMessage(false);
            });
        } else if (!isSpinning) {
            setAiMessage(null); // Clear message when ready to spin again
        }
    }, [isSpinning, spinResult, modelName]);

    return (
        <Card className="bg-card/50 shadow-lg">
            <CardHeader>
                <CardTitle>Spin the Wheel</CardTitle>
                {!isSpinning && !spinResult && (
                    <CardDescription>Your chance to win exclusive rewards!</CardDescription>
                )}
                {isSpinning && (
                     <CardDescription className="text-primary animate-pulse">Good luck!</CardDescription>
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
                    ) : aiMessage ? (
                        <p className="italic text-primary">"{aiMessage}"</p>
                    ) : (
                         <p className="text-muted-foreground">Spin to see a message from {modelName}!</p>
                    )}
                </div>
                <Button 
                    size="lg" 
                    className="w-full py-8 text-lg font-bold"
                    onClick={onSpin}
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
