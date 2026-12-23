import { Link } from "react-router";
import { Icons } from "@/components/icons";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { Product } from "@/types";

interface FeatureProductsProps {
  products: Product[];
}

export default function FeatureProducts({
  products,
}: FeatureProductsProps) {
  return (
    <section className="py-12 lg:py-16">
      <header className="mb-8 flex items-end justify-between gap-4 md:mb-10">
        <div>
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-orange-400">
            Our collection
          </p>
          <h2 className="text-3xl font-extrabold tracking-tight text-own md:text-4xl">
            Featured Products
          </h2>
        </div>
        <Link
          to="/products"
          className="shrink-0 text-sm font-bold text-own underline-offset-4 hover:underline"
        >
          View All
        </Link>
      </header>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {products.slice(0, 4).map((product) => (
          <Card
            key={product.id}
            className="overflow-hidden border-border/70 bg-card py-0 transition-transform duration-300 hover:-translate-y-1"
          >
            <Link
              to={`/products/${product.id}`}
              className="block aspect-square overflow-hidden bg-muted/40"
            >
              <img
                src={product.images[0]?.path}
                alt={product.name}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-contain p-6 transition-transform duration-300 hover:scale-105"
              />
            </Link>

            <CardHeader className="pb-2">
              <div className="flex items-center gap-1 text-orange-400">
                <Icons.star className="size-4 fill-current" />
                <span className="text-xs font-semibold text-muted-foreground">
                  {product.rating}
                </span>
              </div>
              <CardTitle className="line-clamp-1 text-lg">
                <Link
                  to={`/products/${product.id}`}
                  className="hover:text-orange-400"
                >
                  {product.name}
                </Link>
              </CardTitle>
            </CardHeader>

            <CardContent className="pb-5">
              <div className="mb-4 flex items-center gap-2">
                <span className="text-lg font-bold text-own">
                  ${product.price.toFixed(2)}
                </span>
                {product.discount > 0 && (
                  <span className="text-sm text-muted-foreground line-through">
                    ${product.discount.toFixed(2)}
                  </span>
                )}
              </div>
              <Button
                type="button"
                className="w-full rounded-full bg-orange-300 font-bold text-own hover:bg-orange-400"
              >
                <Icons.cart className="size-4" />
                Add to cart
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
