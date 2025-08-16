
'use client';

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { mockPrizes, mockSpins, mockRewards } from "@/lib/mock-data";
import { Roulette } from "@/components/roulette";
import { SpinPanel } from "@/components/spin-panel";
import { WinnersList } from "@/components/winners-list";
import { cn } from "@/lib/utils";
import { useState, useEffect } from "react";
import type { Model, Prize, Reward } from "@/lib/types";
import { reactiveMessage } from "@/ai/flows/reactive-message";

interface ModelViewProps {
    model: Model;
}

// NOTE: In a real app, this would be fetched or managed globally
let userRewards = [...mockRewards];

export function ModelView({ model }: ModelViewProps) {
  const [isSpinning, setIsSpinning] = useState(false);
  const [spinResult, setSpinResult] = useState<Prize | null>(null);
  const [userTokenBalance, setUserTokenBalance] = useState(1250); // Mock balance
  const [winners, setWinners] = useState(mockSpins);
  const [aiMessage, setAiMessage] = useState<string | null>(null);
  const [isLoadingMessage, setIsLoadingMessage] = useState(false);

  useEffect(() => {
    if (!isSpinning && spinResult) {
        setIsLoadingMessage(true);
        reactiveMessage({
            username: "Spin-Winner", // Placeholder username
            modelName: model.displayName,
            prizeTitle: spinResult.title,
        }).then(response => {
            setAiMessage(response.message);
            setIsLoadingMessage(false);

            // Create and "deliver" the reward after the message is received
            const newReward: Reward = {
              id: `reward${Date.now()}`,
              model: { displayName: model.displayName, avatarURL: model.avatarURL },
              prize: spinResult,
              deliveredAt: new Date(),
              message: response.message,
            };
            // In a real app, you'd send this to a backend.
            // For now, we'll add it to our mock data array.
            userRewards.unshift(newReward);

        }).catch(error => {
            console.error("Failed to get reactive message:", error);
            const fallbackMessage = "Congratulations! You won!";
            setAiMessage(fallbackMessage); // Fallback message
            setIsLoadingMessage(false);
            
            const newReward: Reward = {
              id: `reward${Date.now()}`,
              model: { displayName: model.displayName, avatarURL: model.avatarURL },
              prize: spinResult,
              deliveredAt: new Date(),
              message: fallbackMessage,
            };
            userRewards.unshift(newReward);
        });
    } else if (!isSpinning) {
        setAiMessage(null); // Clear message when ready to spin again
    }
  }, [isSpinning, spinResult, model.displayName, model.avatarURL]);


  const handleSpin = () => {
    if (userTokenBalance < model.spinCost || isSpinning) return;

    setUserTokenBalance(prev => prev - model.spinCost);
    setIsSpinning(true);
    setSpinResult(null);
    setAiMessage(null);

    // Determine the winning prize based on probability
    const randomNumber = Math.random();
    let cumulativeProbability = 0;
    const winningPrize = mockPrizes.find(prize => {
        cumulativeProbability += prize.probability;
        return randomNumber <= cumulativeProbability;
    }) || mockPrizes[mockPrizes.length - 1]; // Fallback to last prize
    
    setSpinResult(winningPrize);

    setTimeout(() => {
        setIsSpinning(false);
        // Add new winner to the list
        const newWinner = {
            id: `spin${Date.now()}`,
            userId: 'user-id-placeholder',
            userName: 'You',
            userAvatar: 'https://placehold.co/40x40.png',
            modelId: model.id,
            prizeTitle: winningPrize.title,
            createdAt: new Date(),
        };
        setWinners(prev => [newWinner, ...prev]);

        if (winningPrize.tokensPayout) {
            setUserTokenBalance(prev => prev + winningPrize.tokensPayout!);
        }
    }, 5000); // 5 second spin
  };


  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col items-center">
        <Avatar className="h-24 w-24 border-4 border-primary">
          <AvatarImage src={model.avatarURL} alt={model.displayName} data-ai-hint="portrait woman" />
          <AvatarFallback>{model.displayName.charAt(0)}</AvatarFallback>
        </Avatar>
        <h1 className="mt-4 text-4xl font-bold">{model.displayName}</h1>
         <Badge variant="outline" className="mt-2 capitalize">
            <span className={cn("mr-2 h-2 w-2 rounded-full", model.status === 'online' ? 'bg-green-400 animate-pulse' : 'bg-gray-500')}></span>
            {model.status}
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
            spinResult={spinResult}
            aiMessage={aiMessage}
            isLoadingMessage={isLoadingMessage}
            />
           <WinnersList spins={winners} />
        </div>
      </div>
    </div>
  );
}
