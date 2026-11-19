import "server-only";
import { prisma } from "@/lib/prisma";
import { defaultSiteContent } from "@/lib/site-content-defaults";
import { siteContentSchema } from "@/lib/schemas/site-content.schema";

export const SITE_CONTENT_KEY = "public-sections";

export async function getSiteContent() {
  const stored = await prisma.siteContent.findUnique({ where: { key: SITE_CONTENT_KEY } });
  return stored ? siteContentSchema.parse(stored.value) : defaultSiteContent;
}
