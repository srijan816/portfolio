import contentJson from "@/data/content.json";
import type { Content } from "@/data/types";
import { siteConfig } from "@/data/config";

/**
 * Single typed accessor for the entire content layer.
 * Importing components do `import { content } from "@/lib/content"`.
 */
export const content = contentJson as unknown as Content;
export { siteConfig };
