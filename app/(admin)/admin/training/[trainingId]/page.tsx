import { GetTrainingByIdAdmin } from "@/services/training.service";
import TrainingDetail from "@/sections/admin/training/training-detail";

export default async function AdminTrainingDetailPage({
  params,
}: {
  params: Promise<{ trainingId: string }>;
}) {
  const { trainingId } = await params;
  const training = await GetTrainingByIdAdmin(trainingId);

  return <TrainingDetail training={training} />;
}