import { Card } from "@/components/ui/card";
import { BatteryCharging, Cpu, EvCharger, SlidersVertical, SolarPanel, Zap } from "lucide-react";
import { ArrowRight } from "lucide-react";
import { LucideIcon } from "lucide-react";

function AreaCard({ icon, title, desc }: { icon: LucideIcon, title: string, desc: string })
{
    const Icon = icon;

    return (
        <Card className="flex flex-col gap-6 w-90 h-100 p-10">
            <div className="flex items-center justify-center size-16 bg-base-primary/5">
                <Icon className="size-6 text-base-primary"/>
            </div>
            <div className="flex flex-col gap-4">
                <p className="text-h5">{title}</p>
                <p className="text-b4 text-text-primary">{desc}</p>
            </div>
            <a href="" className="flex flex-row items-center gap-2 text-base-primary">
                <p>EXPLORE</p> 
                <ArrowRight className="size-5"/> 
            </a>
        </Card>
    );
}

export default function Area()
{
    const areas = [
        {
            icon: Zap,
            title: "Transmission & Distribution",
            desc: "We specialize in high-voltage grid stability and the development of intelligent distribution systems using wide-bandgap solid-state transformers for enhanced resilience and efficiency."
        },
        {
            icon: SlidersVertical,
            title: "Automation & Control",
            desc: "Implementing advanced predictive control algorithms and AI-driven monitoring to manage microgrid architectures and real-time power flow optimization across heterogeneous networks."
        },
        {
            icon: SolarPanel,
            title: "Renewable Integration",
            desc: "Designing high-efficiency multi-port power converters that allow seamless integration of solar PV, wind turbines, and energy storage systems into the existing legacy grid framework."
        },
        {
            icon: BatteryCharging,
            title: "Energy Storage",
            desc: "Researching next-gen battery management systems (BMS) and hybrid energy storage solutions including supercapacitors to provide high-density peak shaving and grid frequency regulation."
        },
        {
            icon: EvCharger,
            title: "EV Powertrains",
            desc: "Development of ultra-compact, liquid- cooled motor drives and fast-charging infrastructure featuring dynamic wireless power transfer technologies for the future of mobility."
        },
        {
            icon: Cpu,
            title: "Wide Bandgap Devices",
            desc: "Characterizing Silicon Carbide (SiC) and Gallium Nitride (GaN) power modules to push the limits of switching frequencies and thermal management in extreme-environment power electronics."
        },
    ];

    return (
        <div className="flex flex-col gap-16 w-full">
            <p className="text-h4">Core Research Areas</p>
            <div className="flex flex-row flex-wrap gap-8 items-center justify-center w-full">
                {areas.map((area, index) => <AreaCard icon={area.icon} title={area.title} desc={area.desc} key={index}/>)}
            </div>
        </div>
    );
}