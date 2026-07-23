import CreateFunFactDialog from "@/components/dialogs/create-funfact-dialog";
import FunFact from "@/sections/public/home/funfact";


export default function FunFactAdmin()
{
    return (
        <div className="flex flex-col gap-5 w-7xl min-h-screen mx-auto px-6 py-12">
            <p className="text-h4 lg:text-h3 font-bold">Manage Fun Facts</p>
            <CreateFunFactDialog />
            <FunFact isAdmin/>
        </div>
    );
}