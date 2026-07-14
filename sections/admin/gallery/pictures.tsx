import Image from "next/image";
import CreateGalleryDialog from "@/components/dialogs/create-gallery-dialog";
import { GalleryImage } from "@/interfaces/interface";
import { Button } from "@/components/ui/button";
import { getGalleryImages } from "@/services/gallery.service";
import DeleteGalleryDialog from "@/components/dialogs/delete-gallery-dialog";

function ImageCard({ id, src, title }: { id: number, src: string, title: string }) {
    return (
        <div className="flex flex-col gap-3">
            <div className="relative w-64 h-40 md:w-80 md:h-52 lg:w-96 lg:h-64 rounded-lg overflow-hidden">
                <Image
                    src={src}
                    alt={title}
                    fill
                    className="object-cover"
                />
            </div>
            <div className="flex items-center gap-3">
                <p className="font-semibold text-base-primary">{title}</p>
                <DeleteGalleryDialog imageId={id} imageTitle={title} />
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
            <div className="flex flex-wrap gap-5 w-full">
                {pictures.map((picture, index) => 
                    <ImageCard id={picture.id} src={picture.imageUrl} title={picture.title} key={index} />
                )}
            </div>
        </div>
    );
}