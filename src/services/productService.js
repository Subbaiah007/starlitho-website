import { rawProducts } from "@/data/products";
import { productCategories } from "@/data/categories";

export function getAllProducts() {
  return rawProducts.filter((p) => p.visible !== false);
}

export function getFeaturedProducts() {
  return getAllProducts().filter((p) => p.featured);
}

export function getProductBySlug(slug) {
  return rawProducts.find((p) => p.slug === slug) || null;
}

export function getRelatedProducts(product, limit = 3) {
  if (!product) return [];
  const all = getAllProducts();
  const sameCategory = all.filter(
    (p) => p.id !== product.id && p.categoryId === product.categoryId
  );
  const others = all.filter(
    (p) => p.id !== product.id && p.categoryId !== product.categoryId && p.featured
  );
  return [...sameCategory, ...others].slice(0, limit);
}

export function getCategoryById(categoryId) {
  return productCategories.find((c) => c.id === categoryId) || null;
}
