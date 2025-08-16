
'use client';

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { mockPrizes, mockSpins } from "@/lib/mock-data";
import { Roulette } from "@/components/roulette";
import { SpinPanel } from "@/components/spin-panel";
import { WinnersList } from "@/components/winners-list";
import { WinDialog } from "@/components/win-dialog";
import { cn } from "@/lib/utils";
import { useState, useEffect } from "react";
import type { Model, Prize, Reward, Spin } from "@/lib/types";
import { reactiveMessage } from "@/ai/flows/reactive-message";

// In a real app, this would be fetched from a global state/context or an API
// For now, we'll import it to demonstrate the functionality.
// Note: This is not a persistent solution. Rewards will reset on page refresh.
export let userRewards: Reward[] = [];

interface ModelViewProps {
    model: Model;
}

export function ModelView({ model }: ModelViewProps) {
  const [isSpinning, setIsSpinning] = useState(false);
  const [spinResult, setSpinResult] = useState<Prize | null>(null);
  const [userTokenBalance, setUserTokenBalance] = useState(1250); // Mock balance
  const [winners, setWinners] = useState<Spin[]>(mockSpins);
  const [aiMessage, setAiMessage] = useState<string | null>(null);
  const [isLoadingMessage, setIsLoadingMessage] = useState(false);
  const [isWinDialogOpen, setIsWinDialogOpen] = useState(false);

  useEffect(() => {
    // This effect runs when the spin is finished and we have a result.
    if (!isSpinning && spinResult) {
        setIsLoadingMessage(true);
        // Call the Genkit flow to get a personalized message.
        reactiveMessage({
            username: "GanadorDelGiro", // Placeholder username
            modelName: model.displayName,
            prizeTitle: spinResult.title,
        }).then(response => {
            setAiMessage(response.message);
            setIsLoadingMessage(false);
            setIsWinDialogOpen(true); // Open the dialog once we have the message

            // Create a new reward object to be "delivered" to the user.
            const newReward: Reward = {
              id: `reward${Date.now()}`,
              model: { displayName: model.displayName, avatarURL: model.avatarURL },
              prize: spinResult,
              deliveredAt: new Date(),
              message: response.message,
            };
            
            // In a real app, you'd send this to a backend.
            // For this demo, we add it to a simple array that the inbox page reads.
            userRewards.unshift(newReward);

        }).catch(error => {
            console.error("Failed to get reactive message:", error);
            const fallbackMessage = "¡Felicidades! ¡Has ganado!";
            setAiMessage(fallbackMessage); // Show a fallback message on error
            setIsLoadingMessage(false);
            setIsWinDialogOpen(true);
            
            // Also create a reward on error so the user still gets their prize.
            const newReward: Reward = {
              id: `reward${Date.now()}`,
              model: { displayName: model.displayName, avatarURL: model.avatarURL },
              prize: spinResult,
              deliveredAt: new Date(),
              message: fallbackMessage,
            };
            userRewards.unshift(newReward);
        });
    }
  }, [isSpinning, spinResult, model.displayName, model.avatarURL]);


  const handleSpin = () => {
    if (userTokenBalance < model.spinCost || isSpinning) return;

    // 1. Update state for the new spin
    setUserTokenBalance(prev => prev - model.spinCost);
    setIsSpinning(true);
    setSpinResult(null);
    setAiMessage(null);

    // 2. Determine the winning prize based on its probability
    const randomNumber = Math.random();
    let cumulativeProbability = 0;
    const winningPrize = mockPrizes.find(prize => {
        cumulativeProbability += prize.probability;
        return randomNumber <= cumulativeProbability;
    }) || mockPrizes[mockPrizes.length - 1]; // Fallback to the last prize
    
    // 3. Set the result. The useEffect above will trigger the AI message fetch.
    setSpinResult(winningPrize);

    // 4. After the animation duration, update the UI.
    setTimeout(() => {
        setIsSpinning(false);
        // Add the new winner to the "Latest Winners" list
        const newWinner: Spin = {
            id: `spin${Date.now()}`,
            userId: 'user-id-placeholder',
            userName: 'Tú',
            userAvatar: 'https://placehold.co/40x40.png',
            modelId: model.id,
            prizeTitle: winningPrize.title,
            createdAt: new Date(),
        };
        setWinners(prev => [newWinner, ...prev]);

        // If the prize includes a token payout, add it to the user's balance.
        if (winningPrize.tokensPayout) {
            setUserTokenBalance(prev => prev + winningPrize.tokensPayout!);
        }
    }, 5000); // This duration should match the roulette animation time.
  };

  const resetSpin = () => {
    setSpinResult(null);
    setAiMessage(null);
    setIsWinDialogOpen(false);
  }

  return (
    <>
      <div className="container mx-auto px-4 py-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
        <div className="flex flex-col items-center">
          <Avatar className="h-24 w-24 border-4 border-primary">
            <AvatarImage src={model.avatarURL} alt={model.displayName} data-ai-hint="portrait woman" />
            <AvatarFallback>{model.displayName.charAt(0)}</AvatarFallback>
          </Avatar>
          <h1 className="mt-4 text-4xl font-bold">{model.displayName}</h1>
           <Badge variant="outline" className="mt-2 capitalize">
              <span className={cn("mr-2 h-2 w-2 rounded-full", model.status === 'online' ? 'bg-green-400 animate-pulse' : 'bg-gray-500')}></span>
              {model.status === 'online' ? 'En Línea' : 'Desconectada'}
          </Badge>
          <p className="mt-2 max-w-2xl text-center text-muted-foreground">{model.bio}</p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <div className="relative mx-auto aspect-square max-w-xl">
              <Roulette prizes={mockPrizes} isSpinning={isSpinning} spinResult={spinResult} />
            </div>
          </div>
          <div className="flex flex-col gap-8">
             <SpinPanel 
              cost={model.spinCost} 
              balance={userTokenBalance} 
              isSpinning={isSpinning}
              onSpin={handleSpin}
              modelName={model.displayName}
              isLoadingMessage={isLoadingMessage}
              />
             <WinnersList spins={winners} />
          </div>
        </div>
      </div>
      <WinDialog 
        isOpen={isWinDialogOpen}
        onClose={resetSpin}
        spinResult={spinResult}
        aiMessage={aiMessage}
        modelName={model.displayName}
      />
    </>
  );
}
