
'use client';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Coins, Sparkles, BotMessageSquare, Gift, ArrowRight } from "lucide-react";
import Link from "next/link";
import type { Prize } from "@/lib/types";

interface SpinPanelProps {
    cost: number;
    balance: number;
    isSpinning: boolean;
    onSpin: () => void;
    onReset: () => void;
    modelName: string;
    spinResult: Prize | null;
    aiMessage: string | null;
    isLoadingMessage: boolean;
}

export function SpinPanel({ cost, balance, isSpinning, onSpin, onReset, modelName, spinResult, aiMessage, isLoadingMessage }: SpinPanelProps) {
    const hasWon = spinResult && !isSpinning;
    
    // Show this view if the user has won and the AI message has been received
    if (hasWon && aiMessage) {
       return (
        <Card className="bg-card/50 shadow-lg text-center">
             <CardHeader>
                <CardTitle className="flex items-center justify-center gap-2 text-primary">
                    <Gift className="h-6 w-6" />
                    You won: {spinResult.title}!
                </CardTitle>
                 <CardDescription>{spinResult.description}</CardDescription>
            </CardHeader>
             <CardContent className="flex flex-col items-center gap-4">
                 <div className="w-full rounded-lg bg-secondary/30 p-4">
                     <p className="text-sm text-muted-foreground mb-2">A message from {modelName}:</p>
                    <p className="italic text-primary">"{aiMessage}"</p>
                </div>
                <Button onClick={onReset} className="w-full">
                    Spin Again <Sparkles className="ml-2 h-4 w-4" />
                </Button>
                <Button variant="outline" className="w-full" asChild>
                    <Link href="/inbox">
                        Go to your Inbox <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                </Button>
            </CardContent>
        </Card>
       )
    }

    // This is the default/spinning view
    return (
        <Card className="bg-card/50 shadow-lg">
            <CardHeader>
                <CardTitle>Spin the Wheel</CardTitle>
                {!isSpinning && !spinResult && (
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
