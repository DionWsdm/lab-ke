"use client";
import { useState } from "react";
import About from "@/sections/public/training/about";
import TrainingForm from "@/sections/public/training/trainingform";

export default function Training()
{
    const [fullName, setFullName] = useState("");
    const [university, setUniversity] = useState("");
    const [department, setDepartment] = useState("");
    const [program, setProgram] = useState("");
    const [ktm, setKtm] = useState<File | null>(null);

    return (
        <div className="flex flex-col gap-20 w-7xl mt-10 mb-10">
            <About />
            <TrainingForm />
        </div>
    );
}