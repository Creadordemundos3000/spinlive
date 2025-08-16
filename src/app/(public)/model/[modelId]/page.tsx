import { mockModels } from "@/lib/mock-data";
import { notFound } from "next/navigation";
import { ModelView } from "@/components/model-view";

export default function ModelPage({ params }: { params: { modelId: string } }) {
  const model = mockModels.find(m => m.id === params.modelId);
  
  if (!model) {
    notFound();
  }

  return <ModelView model={model} />;
}
