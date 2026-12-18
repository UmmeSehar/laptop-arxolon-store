import { Link } from "react-router-dom";
import { ShoppingCart, Star } from "lucide-react";
import type { Product } from "../types";
import { formatPKR, salePriceOf } from "../lib/format";
import { useCart } from "../store/cart";
import { useToast } from "../store/toast";
import { useUI } from "../store/ui";

interface ProductCardProps {
  product: Product;
  openDrawerOnAdd?: boolean;
}

export function ProductCard({ product, openDrawerOnAdd = false }: ProductCardProps) {
  const add = useCart((s) => s.add);
  const pushToast = useToast((s) => s.push);
  const setCartOpen = useUI((s) => s.setCartOpen);

  const salePrice = salePriceOf(product.price, product.discount);
  const outOfStock = product.stock <= 0;

  const handleAdd = () => {
    const result = add(product, 1);
    pushToast(result.message, result.ok ? "success" : "error");
    if (result.ok && openDrawerOnAdd) setCartOpen(true);
  };

  return (
    <div className="group relative flex flex-col overflow-hidden rounded-2xl border border-ink/8 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-accent/30 hover:shadow-[0_18px_40px_-18px_rgba(47,107,255,0.35)]">
      {/* Badges */}
      <div className="absolute left-3 top-3 z-10 flex flex-col gap-1.5">
        {product.discount > 0 && (
          <span className="badge bg-deal text-white shadow-lg shadow-deal/30">
            -{product.discount}%
          </span>
        )}
        {product.deal && (
          <span className="badge bg-gold text-ink shadow-lg shadow-gold/30">Hot Deal</span>
        )}
      </div>
      {outOfStock && (
        <div className="absolute inset-0 z-10 grid place-items-center bg-white/70 backdrop-blur-[2px]">
          <span className="badge bg-ink text-white">Out of Stock</span>
        </div>
      )}

      <Link to={`/product/${product.id}`} className="relative block aspect-[4/3] overflow-hidden bg-gradient-to-b from-white to-paper">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </Link>

      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-bold uppercase tracking-widest text-accent">
            {product.brand}
          </span>
          {product.rating && (
            <span className="flex items-center gap-1 text-xs font-semibold text-ink/55">
              <Star size={12} className="fill-gold text-gold" />
              {product.rating.toFixed(1)}
              <span className="text-ink/35">({product.reviews ?? 0})</span>
            </span>
          )}
        </div>

        <Link
          to={`/product/${product.id}`}
          className="mt-1.5 text-clamp-2 min-h-[2.75rem] text-[15px] font-bold leading-snug transition hover:text-accent"
        >
          {product.name}
        </Link>

        <p className="mt-1 text-xs text-ink/50">
          {[product.specs.ram, product.specs.storage].filter(Boolean).join(" · ")}
        </p>

        <div className="mt-3 flex items-end gap-2">
          <span className="font-display text-lg font-bold">{formatPKR(salePrice)}</span>
          {product.discount > 0 && (
            <span className="pb-0.5 text-sm text-ink/40 line-through">
              {formatPKR(product.price)}
            </span>
          )}
        </div>
        <p className="mt-0.5 text-[11px] font-semibold text-success">
          {product.discount > 0
            ? `You save ${formatPKR(product.price - salePrice)}`
            : "Best market price"}
        </p>

        <div className="mt-auto pt-3.5">
          <button
            onClick={handleAdd}
            disabled={outOfStock}
            className="btn-dark w-full py-2.5 text-sm"
          >
            <ShoppingCart size={15} />
            {outOfStock ? "Out of Stock" : "Add to Cart"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
