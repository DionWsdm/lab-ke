import { Training } from "@/interfaces/interface";


export async function AdminTrainingHeader({ trainings } : { trainings: Training[] })
{
    return (
        <div className="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Training Management</h1>
            <p className="text-gray-500 mt-1 text-sm">
              Kelola seluruh program training dan pantau status pendaftar.
            </p>
          </div>

          <div className="flex gap-3">
            <div className="bg-white border border-gray-200 rounded-xl px-4 py-3 text-center shadow-sm min-w-22.5">
              <p className="text-2xl font-bold text-gray-900">{trainings.length}</p>
              <p className="text-xs text-gray-400 mt-0.5">Total Training</p>
            </div>
            <div className="bg-white border border-amber-200 rounded-xl px-4 py-3 text-center shadow-sm min-w-22.5">
              <p className="text-2xl font-bold text-[#8B1A1A]">
                {trainings.reduce((acc, t) => acc + t.pendingRegistrants, 0)}
              </p>
              <p className="text-xs text-gray-400 mt-0.5">Pending</p>
            </div>
          </div>
        </div>
    );
}
