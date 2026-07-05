import CreateGalleryDialog from "@/components/dialogs/create-gallery-dialog";
import Pictures from "@/sections/admin/gallery/pictures";

export default function Gallery()
{
    return (
        <div className="flex flex-col gap-5 w-7xl min-h-screen mx-auto px-6 py-12">
            <p className="text-h4 lg:text-h3 font-bold">Manage Gallery</p>
            <Pictures />
        </div>
    );
}