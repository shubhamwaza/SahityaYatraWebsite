import type { MetadataRoute } from "next";
import { getBooks } from "@/lib/shopify/queries";

export const revalidate = 3600;

const STATIC_PATHS = [
  "",
  "/shop",
  "/collections",
  "/about",
  "/contact",
  "/collections/marathi-books",
  "/collections/english-books",
  "/collections/poetry",
  "/collections/biography",
  "/collections/history",
  "/collections/fiction",
  "/collections/children",
  "/collections/classics",
  "/policies/shipping",
  "/policies/returns",
  "/policies/privacy",
  "/policies/terms",
  "/policies/cookies",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/+$/, "");
  const lastModified = new Date();

  const staticEntries: MetadataRoute.Sitemap = STATIC_PATHS.map((path) => ({
    url: `${baseUrl}${path || "/"}`,
    lastModified,
  }));

  const books = await getBooks();
  const productEntries: MetadataRoute.Sitemap = books.map((book) => ({
    url: `${baseUrl}/products/${book.handle}`,
    lastModified,
  }));

  return [...staticEntries, ...productEntries];
}
