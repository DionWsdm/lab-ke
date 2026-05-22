"use client"
import { Logo } from "@/components/logo";
import { Button } from "@/components/ui/button";
import { 
    Card,
    CardHeader,
    CardContent,
    CardFooter
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function SignIn()
{
    const handleSignIn = () => {

    }

    return (
        <Card className="w-md items-center gap-10 m-auto shadow-lg border-base-tertiary border rounded-none py-10 pt-20">
            <CardHeader className="flex flex-col gap-3 w-87.5 items-center">
                <Logo width={80} height={80} />
                <p className="text-2xl font-bold">Welcome Back</p>
                <p className="text-b3 text-text-primary text-center">Energi Conversion Laboratory Admin Portal</p>
            </CardHeader>
            <CardContent className="w-87.5">
                <form onSubmit={handleSignIn} className="flex flex-col gap-5">
                    <div className="flex flex-col gap-1">
                        <Label htmlFor="admin-username">Admin Username</Label>
                        <Input id="admin-username" placeholder="admin123" className="bg-gray-100 border border-text-highlight rounded-none h-12"/>
                    </div>
                    <div className="flex flex-col gap-1">
                        <Label htmlFor="password">Password</Label>
                        <Input id="password" type="password" placeholder="password" className="bg-gray-100 border border-text-highlight rounded-none h-12"/>
                    </div>
                    <Button formAction="submit" className="bg-base-primary font-bold text-2xl h-14 rounded-none">Sign In</Button>
                </form>
            </CardContent>
            <CardFooter className="w-full justify-center">
                <p>Authorized Personnel Only</p>
            </CardFooter>
        </Card>
    );
}