import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Title, Text, Label } from "@/components/ui/typography";
import { productHref, productStatusLabel, type Product } from "@/lib/products";

/**
 * Grid card used on /products and in each product's "more concepts" row —
 * two grids with different column counts, so `sizes` must match whichever
 * one is rendering it rather than assuming a fixed width.
 */
export function ProductCard({
  product,
  sizes = "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw",
}: {
  product: Product;
  sizes?: string;
}) {
  return (
    <Card
      as={Link}
      href={productHref(product.slug)}
      tone="dark"
      padding="none"
      className="group flex h-full flex-col overflow-hidden transition-colors hover:border-white/25"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-ink">
        <Image
          src={product.thumb.src}
          alt={product.thumb.alt}
          fill
          sizes={sizes}
          className="object-cover transition-transform duration-500 ease-out-expo group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 items-end justify-between gap-4 p-6">
        <div>
          <Title as="h3" size="sm" weight="medium">
            {product.name}
          </Title>
          <Text size="body-sm" tone="muted" className="mt-1.5">
            {product.category}
          </Text>
        </div>
        <div className="shrink-0 text-right">
          <Label className="text-white/45">{productStatusLabel(product)}</Label>
          <Label as="p" className="mt-1 flex items-center justify-end gap-1.5">
            View product
            <ArrowRight className="h-3.5 w-3.5" aria-hidden />
          </Label>
        </div>
      </div>
    </Card>
  );
}
