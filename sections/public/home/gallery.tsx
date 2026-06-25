import Image from "next/image";

export default function Gallery()
{
    const images = ["gallery1.png", "gallery2.png", "gallery3.png", "gallery4.png"];

    const GalleryImages = () => {
        const upperImages = [];
        for (let ii = 0; ii < images.length; ii++)
        {
            const image = <Image src={"/"+images[ii]} alt={images[ii]} width={700} height={50} key={ii} className="h-70 w-auto object-cover"/>
            upperImages.push(image);
        }
        return upperImages;
    }

    return (
        <div className="flex flex-col w-7xl gap-12">
            <p className="text-h4">Lab Gallery</p>
            <div className="relative z-0 w-screen max-w-screen items-center">
                <div className="flex w-max animate-marquee gap-10 mb-10">
                    <GalleryImages />
                    <GalleryImages />
                    <GalleryImages />
                </div>
                <div className="flex w-max animate-marquee2 gap-10">
                    <GalleryImages />
                    <GalleryImages />
                    <GalleryImages />
                </div>
            </div>
        </div>
    );
}