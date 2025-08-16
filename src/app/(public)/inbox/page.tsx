import { RewardCard } from "@/components/reward-card";
import { mockRewards } from "@/lib/mock-data";

export default function InboxPage() {
  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <div className="mb-8">
        <h1 className="text-4xl font-bold tracking-tighter">Your Rewards Inbox</h1>
        <p className="mt-2 text-muted-foreground">All the exclusive content you've won is right here.</p>
      </div>
      {mockRewards.length > 0 ? (
        <div className="space-y-6">
          {mockRewards.map((reward) => (
            <RewardCard key={reward.id} reward={reward} />
          ))}
        </div>
      ) : (
        <div className="flex h-64 items-center justify-center rounded-lg border-2 border-dashed border-border">
          <p className="text-muted-foreground">Your inbox is empty. Spin to win rewards!</p>
        </div>
      )}
    </div>
  );
}
