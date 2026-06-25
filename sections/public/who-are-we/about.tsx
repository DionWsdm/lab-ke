import Image from "next/image";

export default function About()
{
    const description = "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum."

    return (
        <div className="flex flex-row gap-20 w-full items-center">
            <div className="flex flex-col gap-5">
                <p className="text-3xl text-base-primary font-bold">About Energy Conversion Team</p>
                <p className="text-b3 text-text-primary w-150">{description}</p>
            </div>
            <Image src={"/about.jpg"} alt="about" width={100} height={100} className="w-150 h-80 object-cover rounded-lg"/>
        </div>
    );
}