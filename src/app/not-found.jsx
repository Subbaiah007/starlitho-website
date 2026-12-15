import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center px-4 py-20 text-center sm:px-6">
      <p className="font-mono text-sm font-bold uppercase tracking-widest text-[#d95d24]">
        404 — Page Not Found
      </p>
      <h1 className="mt-3 font-heading text-3xl font-extrabold text-[#141923]">
        The requested page could not be found
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-[#4a5260]">
        The link may have changed or the product slug does not exist in the current catalogue.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/">
          <Button>Back to Homepage</Button>
        </Link>
        <Link href="/products/">
          <Button variant="outline">Browse Products</Button>
        </Link>
        <Link href="/quote/">
          <Button variant="accent">Request a Quote</Button>
        </Link>
      </div>
    </div>
  );
}
