import { rawProducts } from "@/data/products";

export const dynamic = "force-static";

export default function sitemap() {
  const baseUrl =
    process.env.NEXT_PUBLIC_PRODUCTION_DOMAIN || "https://www.starlitho.in";
  const now = new Date().toISOString();

  const staticRoutes = [
    { path: "/", priority: 1.0, changeFrequency: "weekly" },
    { path: "/products/", priority: 0.9, changeFrequency: "weekly" },
    { path: "/quote/", priority: 0.9, changeFrequency: "monthly" },
    { path: "/bulk-orders/", priority: 0.85, changeFrequency: "monthly" },
    { path: "/our-works/", priority: 0.8, changeFrequency: "monthly" },
    { path: "/industries/", priority: 0.8, changeFrequency: "monthly" },
    { path: "/about/", priority: 0.75, changeFrequency: "monthly" },
    { path: "/contact/", priority: 0.8, changeFrequency: "monthly" },
    { path: "/privacy/", priority: 0.3, changeFrequency: "yearly" },
  ].map((route) => ({
    url: `${baseUrl}${route.path}`,
    lastModified: now,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  const productRoutes = rawProducts
    .filter((p) => p.visible !== false)
    .map((product) => ({
      url: `${baseUrl}/products/${product.slug}/`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: product.featured ? 0.85 : 0.7,
    }));

  return [...staticRoutes, ...productRoutes];
}
