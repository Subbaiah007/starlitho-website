import { GalleryClient } from "@/components/our-works/GalleryClient";

export const metadata = {
  title: "Our Works & Signage Gallery",
  description:
    "Explore Star Litho Digital Printing's ACP glow sign boards, backlit boards, banners, vinyl stickers, standees, posters, danglers, and corporate gifts.",
  alternates: { canonical: "/our-works/" },
};

export default function OurWorksPage() {
  return <GalleryClient />;
}
