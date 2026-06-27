import About from "@/sections/public/training/about";
import TrainingForm from "@/sections/public/training/trainingform";

export default function Training()
{
    return (
        <div className="flex flex-col gap-20 w-7xl mt-10 mb-10">
            <About />
            <TrainingForm />
        </div>
    );
}