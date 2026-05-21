import Image from "next/image";


export function Logo({ width, height }: { width: number, height: number })
{
    return <Image src="/logo.webp" alt="logo" width={width} height={height}/>
}

export function LogoText({ width, height }: { width: number, height: number })
{
    return <Image src="/logotext.webp" alt="logotext" width={width} height={height}/>
}