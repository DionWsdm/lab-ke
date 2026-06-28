// app/(main)/training/page.tsx
import About from "@/sections/public/training/about";
import TrainingForm from "@/sections/public/training/trainingform";

export default function Training() {
    return (
        <div className="flex flex-col gap-12 lg:gap-20 w-full max-w-7xl px-4 sm:px-6 lg:px-8 mt-10 mb-10">
            <About />
            <TrainingForm />
        </div>
    );
}