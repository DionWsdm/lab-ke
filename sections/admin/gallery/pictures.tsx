import Image from "next/image";
import CreateGalleryDialog from "@/components/dialogs/create-gallery-dialog";
import { GalleryImage } from "@/interfaces/interface";
import { Button } from "@/components/ui/button";
import { getGalleryImages } from "@/services/gallery.service";

function ImageCard({ src, title } : { src: string, title: string })
{
    return (
        <div className="relative">
            <Image 
                src={src} 
                alt={title} 
                width={1000} 
                height={1000} 
                className="absolute h-40 max-w-xs md:h-70 md:max-w-2xl lg:h-100 lg:max-w-4xl xl:max-w-7xl rounded-lg object-cover"
            />
            <div className="relative">
                <div className="flex items-center gap-4">
                    <p className="text-h4 text-base-primary">{title}</p>
                    <Button className="bg-green-700 hover:bg-green-800">Edit</Button>
                    <Button>Delete</Button>
                </div>
            </div>
        </div>
    );
}


export default async function Pictures()
{
    const pictures: GalleryImage[] = await getGalleryImages();

    if (!pictures.length)
        return (
            <div className="flex flex-col gap-5">
                <CreateGalleryDialog />
                <p>No pictures yet</p>
            </div>
        );

    return (
        <div className="flex flex-col gap-5 w-7xl">
            <CreateGalleryDialog />
            <div className="flex flex-wrap w-full">
                {pictures.map((picture, index) => 
                    <ImageCard src={picture.imageUrl} title={picture.title} key={index} />
                )}
            </div>
        </div>
    );
}