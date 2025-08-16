
'use client';
import { RewardCard } from "@/components/reward-card";
import { mockRewards } from "@/lib/mock-data";

// In a real app, this would be fetched from a global state/context or an API
// For now, we'll import it to demonstrate the functionality.
// Note: This is not a persistent solution. Rewards will reset on page refresh.
import { userRewards } from "@/components/model-view";

export default function InboxPage() {
  const rewards = userRewards.length > 0 ? userRewards : mockRewards; // Fallback to initial mock data

  return (
    <div className="container mx-auto px-4 py-8 md:py-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="mb-8">
        <h1 className="text-4xl font-bold tracking-tighter">Tu Bandeja de Recompensas</h1>
        <p className="mt-2 text-muted-foreground">Todo el contenido exclusivo que has ganado está aquí.</p>
      </div>
      {rewards.length > 0 ? (
        <div className="space-y-6">
          {rewards.map((reward, index) => (
            <div
              key={reward.id}
              className="animate-in fade-in slide-in-from-bottom-4 duration-500 fill-mode-both"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <RewardCard reward={reward} />
            </div>
          ))}
        </div>
      ) : (
        <div className="flex h-64 items-center justify-center rounded-lg border-2 border-dashed border-border">
          <p className="text-muted-foreground">Tu bandeja de entrada está vacía. ¡Gira para ganar recompensas!</p>
        </div>
      )}
    </div>
  );
}
