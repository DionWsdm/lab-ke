import Image from "next/image";
import { GalleryImage } from "@/interfaces/interface";
import { getGalleryImages } from "@/services/gallery.service";
import styles from "./gallery.module.css";

export default async function Gallery()
{
    const galleryImages: GalleryImage[] = await getGalleryImages();

    const GalleryImages = () => {
        const imagesElement = [];
        for (let ii = 0; ii < galleryImages.length; ii++)
        {
            const galleryImage = galleryImages[ii];
            const image = (
                <figure key={galleryImage.id} tabIndex={0} className={styles.photo}>
                    <Image src={galleryImage.imageUrl} alt={galleryImage.title} width={700} height={50} className="h-40 md:h-50 lg:h-60 xl:h-70 w-auto object-cover"/>
                    <figcaption className={styles.caption}>{galleryImage.title}</figcaption>
                </figure>
            );
            imagesElement.push(image);
        }
        return imagesElement;
    }

    return (
        <div className="flex flex-col w-full gap-12">
            <p className="text-h4">Lab Gallery</p>
            <div className={`${styles.viewport} relative z-0 w-screen max-w-screen items-center`}>
                <div className={`${styles.track} flex w-max animate-marquee gap-10 mb-10`}>
                    <GalleryImages />
                    <GalleryImages />
                    <GalleryImages />
                </div>
                <div className={`${styles.track} flex w-max animate-marquee2 gap-10`}>
                    <GalleryImages />
                    <GalleryImages />
                    <GalleryImages />
                </div>
            </div>
        </div>
    );
}
