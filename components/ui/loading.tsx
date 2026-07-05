import { Loader2 } from "lucide-react";


export function Loading()
{
    return (
        <div className="flex items-center justify-center py-24 text-gray-400 gap-2">
            <Loader2 className="w-5 h-5 animate-spin" />
            <span className="text-sm">Memuat data...</span>
        </div>
    );
}