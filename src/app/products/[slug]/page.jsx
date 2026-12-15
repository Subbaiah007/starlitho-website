import { notFound } from "next/navigation";
import { rawProducts } from "@/data/products";
import { productCategories } from "@/data/categories";
import { businessConfig } from "@/config/business";
import { ProductDetailClient } from "@/components/products/ProductDetailClient";

export function generateStaticParams() {
  return rawProducts.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = rawProducts.find((p) => p.slug === slug);
  if (!product) {
    return {
      title: "Product Not Found",
    };
  }
  const category = productCategories.find((c) => c.id === product.categoryId);
  const ogImage = product.images?.[0] || "/images/studio/hero-printing-studio.jpg";

  return {
    title: `${product.name} in Chennai`,
    description: `${product.shortDescription} Custom printing & signage by Star Litho Digital Printing across Tamil Nadu, Karnataka & Hyderabad.`,
    alternates: {
      canonical: `/products/${product.slug}/`,
    },
    openGraph: {
      title: `${product.name} | ${businessConfig.officialName}`,
      description: product.shortDescription,
      type: "website",
      images: [
        {
          url: ogImage,
          alt: product.name,
        },
      ],
    },
    other: category ? { "product:category": category.name } : undefined,
  };
}

export default async function ProductDetailPage({ params }) {
  const { slug } = await params;
  const product = rawProducts.find((p) => p.slug === slug);

  if (!product) {
    notFound();
  }

  const baseUrl =
    businessConfig.deployment.productionDomain || "https://www.starlitho.in";
  const category = productCategories.find((c) => c.id === product.categoryId);

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.fullDescription,
    image: (product.images || []).map((img) => `${baseUrl}${img}`),
    category: category?.name || product.indiamartCategory,
    brand: {
      "@type": "Brand",
      name: businessConfig.officialName,
    },
    ...(typeof product.price === "number"
      ? {
          offers: {
            "@type": "Offer",
            priceCurrency: "INR",
            price: String(product.price),
            availability: "https://schema.org/InStock",
            url: `${baseUrl}/products/${product.slug}/`,
          },
        }
      : {}),
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: `${baseUrl}/`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Products & Services",
        item: `${baseUrl}/products/`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: product.name,
        item: `${baseUrl}/products/${product.slug}/`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <ProductDetailClient initialProduct={product} />
    </>
  );
}
