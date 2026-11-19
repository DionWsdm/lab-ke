import ContentEditor from "@/sections/admin/content/content-editor";
import { getSiteContent } from "@/services/site-content.service";

export default async function ContentPage() {
  return <ContentEditor initial={await getSiteContent()} />;
}
