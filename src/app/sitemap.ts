import type { MetadataRoute } from "next";
import { donationCampaigns } from "@/data/donate";
import { blogPosts, communityEvents } from "@/data/community";
import { siteConfig } from "@/config/site";

const siteUrl = siteConfig.url;

const staticRoutes = [
  "",
  "/about",
  "/adoption",
  "/rescue",
  "/lost-found",
  "/lost-found/lost",
  "/lost-found/found",
  "/lost-found/report-lost",
  "/lost-found/report-found",
  "/donate",
  "/donate/campaigns",
  "/donate/history",
  "/community",
  "/community/volunteer",
  "/community/blogs",
  "/community/events",
  "/contact",
  "/contact/support",
  "/contact/faq",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const routes: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${siteUrl}${route}`,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.8,
  }));

  routes.push(
    ...donationCampaigns.map((campaign) => ({
      url: `${siteUrl}/donate/campaigns/${campaign.id}`,
      priority: 0.7,
    }))
  );

  routes.push(
    ...blogPosts.map((post) => ({
      url: `${siteUrl}/community/blogs/${post.slug}`,
      lastModified: post.publishedAt,
      priority: 0.6,
    }))
  );

  routes.push(
    ...communityEvents.map((event) => ({
      url: `${siteUrl}/community/events/${event.id}`,
      priority: 0.6,
    }))
  );

  return routes;
}
