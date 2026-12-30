import type { MetadataRoute } from "next";
import { courses } from "@/content/courses.config";
import { resources } from "@/content/resources.config";
import { skills } from "@/content/skills.config";

const siteUrl = "https://elevo-platform.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl, changeFrequency: "weekly", priority: 1 },
    { url: `${siteUrl}/library`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${siteUrl}/lectures`, changeFrequency: "monthly", priority: 0.9 },
    ...resources.map((resource) => ({
      url: `${siteUrl}/library/resources/${resource.slug}`,
      lastModified: resource.addedAt,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    { url: `${siteUrl}/library/skills`, changeFrequency: "monthly", priority: 0.7 },
    ...skills.map((skill) => ({
      url: `${siteUrl}/library/skills/${skill.slug}`,
      lastModified: skill.addedAt,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...courses
      .filter((course) => course.status === "active")
      .map((course) => ({
        url: `${siteUrl}/courses/${course.slug}`,
        changeFrequency: "monthly" as const,
        priority: 0.7,
      })),
  ];
}
