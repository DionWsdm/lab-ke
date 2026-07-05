"use client";
import { Loading } from "@/components/ui/loading";
import { useEffect, useState } from "react";
import Image from "next/image";
import CreateGalleryDialog from "@/components/dialogs/create-gallery-dialog";

type Picture = {
    id: number,
    imageUrl: string,
    title: string,
}

export default function Pictures()
{
    const [pictures, setPictures] = useState<Picture[]>([]);
    const [loading, setLoading] = useState(true);

    const fetchPictures = async () => 
    {
        try {
            const res = await fetch("/api/admin/gallery", {
                credentials: "include",
                });

            const data = await res.json();
            setPictures(data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchPictures();
    }, []);

    if (!pictures.length && !loading)
        return (
            <div className="flex flex-col gap-5">
                <CreateGalleryDialog />
                <p>No pictures yet</p>
            </div>
        );

    return (
        <div className="flex flex-col gap-5 w-7xl">
            <CreateGalleryDialog />
            {loading ? 
                <Loading /> :
                <div className="flex flex-wrap w-full">
                    {pictures.map((picture) => 
                        <Image src={picture.imageUrl} alt={picture.title} className="h-100 rounded-lg"/>
                    )}
                </div>
            }   
        </div>
    );
}