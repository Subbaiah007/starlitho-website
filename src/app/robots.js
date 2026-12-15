export const dynamic = "force-static";

export default function robots() {
  const baseUrl =
    process.env.NEXT_PUBLIC_PRODUCTION_DOMAIN || "https://www.starlitho.in";

  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
