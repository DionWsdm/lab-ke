import CreateTrainingDialog from "@/components/dialogs/create-training-dialog";
import { getTrainings } from "@/services/training.service";
import { AdminTrainingHeader } from "@/sections/admin/training/header";
import Trainings from "@/sections/admin/training/trainings";

export default async function Training() {

  const trainings = await getTrainings();

  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <AdminTrainingHeader trainings={trainings} />
        <CreateTrainingDialog />
        <Trainings trainings={trainings} />
      </div>
    </div>
  );
}