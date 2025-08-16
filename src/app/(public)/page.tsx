
import { ModelCard } from '@/components/model-card';
import { mockModels } from '@/lib/mock-data';
import type { Model } from '@/lib/types';

export default function HomePage() {
  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <div className="mb-12 text-center animate-in fade-in slide-in-from-bottom-4 duration-500">
        <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">
          Meet Your Favorite Models
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-muted-foreground md:text-xl">
          Discover models, view their rewards, and spin the wheel for exclusive content.
        </p>
      </div>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {mockModels.map((model: Model, index) => (
          <div
            key={model.id}
            className="animate-in fade-in slide-in-from-bottom-4 duration-500 fill-mode-both"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <ModelCard model={model} />
          </div>
        ))}
      </div>
    </div>
  );
}
