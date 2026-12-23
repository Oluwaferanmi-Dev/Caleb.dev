import { DATA } from "@/data/resume";
import { allPosts } from "content-collections";
import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: DATA.url },
    { url: `${DATA.url}/blog` },
    ...allPosts.map((post) => ({
      url: `${DATA.url}/blog/${post._meta.path.replace(/\.mdx$/, "")}`,
      lastModified: post.publishedAt,
    })),
  ];
}
