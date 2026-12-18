import { useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ChevronRight,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingCart,
  Star,
  Truck,
  Wallet,
  Zap,
} from "lucide-react";
import { getProduct, listProducts } from "../api/store";
import { useCart } from "../store/cart";
import { useToast } from "../store/toast";
import { useUI } from "../store/ui";
import { cx, formatPKR, salePriceOf } from "../lib/format";
import ProductCard from "../components/ProductCard";

const SPEC_LABELS: Record<string, string> = {
  cpu: "Processor",
  ram: "RAM",
  storage: "Storage",
  display: "Display",
  gpu: "Graphics",
  os: "Operating System",
  battery: "Battery Life",
  weight: "Weight",
  keyboard: "Keyboard",
  ports: "Ports",
  warranty: "Warranty",
};

export function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = id ? getProduct(id) : undefined;
  const add = useCart((s) => s.add);
  const pushToast = useToast((s) => s.push);
  const setCartOpen = useUI((s) => s.setCartOpen);
  const [qty, setQty] = useState(1);

  const related = useMemo(
    () =>
      product
        ? listProducts()
            .filter((p) => p.category === product.category && p.id !== product.id)
            .slice(0, 4)
        : [],
    [product]
  );

  if (!product) {
    return (
      <div className="container-x grid place-items-center py-28 text-center">
        <h1 className="font-display text-3xl font-bold">Product not found</h1>
        <p className="mt-2 text-ink/55">
          This laptop may have been removed by management.
        </p>
        <Link to="/shop" className="btn-primary mt-6 px-7 py-3">
          Browse all laptops
        </Link>
      </div>
    );
  }

  const salePrice = salePriceOf(product.price, product.discount);
  const outOfStock = product.stock <= 0;
  const specEntries = Object.entries(product.specs).filter(([, v]) => !!v);

  const handleAdd = (goCheckout = false) => {
    const result = add(product, qty);
    pushToast(result.message, result.ok ? "success" : "error");
    if (result.ok) {
      if (goCheckout) navigate("/checkout");
      else setCartOpen(true);
    }
  };

  return (
    <div className="container-x py-8 md:py-12">
      {/* Breadcrumb */}
      <nav className="flex flex-wrap items-center gap-1.5 text-xs font-semibold text-ink/45">
        <Link to="/" className="transition hover:text-accent">
          Home
        </Link>
        <ChevronRight size={12} />
        <Link to="/shop" className="transition hover:text-accent">
          Laptops
        </Link>
        <ChevronRight size={12} />
        <Link
          to={`/shop?category=${encodeURIComponent(product.category)}`}
          className="transition hover:text-accent"
        >
          {product.category}
        </Link>
        <ChevronRight size={12} />
        <span className="text-ink">{product.name}</span>
      </nav>

      <Link
        to="/shop"
        className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-ink/55 transition hover:text-accent"
      >
        <ArrowLeft size={15} /> Back to all laptops
      </Link>

      {/* Main */}
      <div className="mt-5 grid gap-8 lg:grid-cols-2 lg:gap-12">
        {/* Image */}
        <div className="relative">
          <div className="flex gap-3">
            <div className="group relative aspect-square flex-1 overflow-hidden rounded-3xl border border-ink/8 bg-gradient-to-b from-white to-paper">
              {product.discount > 0 && (
                <span className="badge absolute left-4 top-4 z-10 bg-deal text-white shadow-lg shadow-deal/30">
                  -{product.discount}%
                </span>
              )}
              {product.deal && (
                <span className="badge absolute right-4 top-4 z-10 bg-gold text-ink">
                  Hot Deal
                </span>
              )}
              <img
                src={product.image}
                alt={product.name}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
          </div>
          <div className="mt-4 grid grid-cols-3 gap-3">
            {[
              ["Zap", "Brand New Sealed"],
              ["ShieldCheck", "Official Warranty"],
              ["Truck", "Fast Delivery"],
            ].map(([Icon, label]) => {
              const I = Icon === "Zap" ? Zap : Icon === "ShieldCheck" ? ShieldCheck : Truck;
              return (
                <div
                  key={label}
                  className="flex items-center justify-center gap-2 rounded-xl border border-ink/8 bg-white px-3 py-3 text-center text-xs font-bold text-ink/65"
                >
                  <I size={15} className="shrink-0 text-accent" />
                  {label}
                </div>
              );
            })}
          </div>
        </div>

        {/* Info */}
        <div>
          <div className="flex items-center gap-3">
            <span className="badge bg-accent/10 text-accent">{product.brand}</span>
            <span className="badge bg-paper text-ink/60">{product.category}</span>
            {product.stock > 0 && product.stock <= 5 && (
              <span className="badge bg-deal/10 text-deal">
                Only {product.stock} left
              </span>
            )}
          </div>

          <h1 className="mt-3 font-display text-3xl font-bold leading-tight md:text-4xl">
            {product.name}
          </h1>

          <div className="mt-3 flex flex-wrap items-center gap-3">
            <span className="flex items-center gap-1 text-sm font-bold">
              <Star size={15} className="fill-gold text-gold" />
              {product.rating?.toFixed(1) ?? "4.7"}
            </span>
            <span className="text-sm text-ink/45">
              {product.reviews ?? 0} verified reviews
            </span>
            <span
              className={cx(
                "flex items-center gap-1.5 text-sm font-bold",
                outOfStock ? "text-deal" : "text-success"
              )}
            >
              <span
                className={cx(
                  "h-2 w-2 rounded-full",
                  outOfStock ? "bg-deal" : "bg-success"
                )}
              />
              {outOfStock ? "Out of stock" : "In stock"}
            </span>
          </div>

          {/* Price */}
          <div className="mt-5 rounded-2xl border border-ink/8 bg-white p-5">
            <div className="flex flex-wrap items-end gap-3">
              <span className="font-display text-4xl font-bold">
                {formatPKR(salePrice)}
              </span>
              {product.discount > 0 && (
                <>
                  <span className="pb-1.5 text-lg text-ink/40 line-through">
                    {formatPKR(product.price)}
                  </span>
                  <span className="badge mb-1.5 bg-success/10 text-success">
                    Save {formatPKR(product.price - salePrice)}
                  </span>
                </>
              )}
            </div>
            <p className="mt-1 text-xs font-semibold text-ink/45">
              Inclusive of all taxes · {product.discount > 0 ? `${product.discount}% off today` : "Best market price"}
            </p>

            {/* Qty + actions */}
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-1 rounded-full border border-ink/10 bg-paper">
                <button
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  disabled={outOfStock}
                  className="grid h-11 w-11 place-items-center rounded-full text-ink/60 transition hover:bg-white disabled:opacity-40"
                  aria-label="Decrease quantity"
                >
                  <Minus size={15} />
                </button>
                <span className="w-8 text-center font-display font-bold">{qty}</span>
                <button
                  onClick={() => setQty((q) => Math.min(product.stock, q + 1))}
                  disabled={outOfStock}
                  className="grid h-11 w-11 place-items-center rounded-full text-ink/60 transition hover:bg-white disabled:opacity-40"
                  aria-label="Increase quantity"
                >
                  <Plus size={15} />
                </button>
              </div>

              <button
                onClick={() => handleAdd(false)}
                disabled={outOfStock}
                className="btn-dark flex-1 px-6 py-3.5"
              >
                <ShoppingCart size={17} />
                {outOfStock ? "Out of Stock" : "Add to Cart"}
              </button>
              <button
                onClick={() => handleAdd(true)}
                disabled={outOfStock}
                className="btn-primary flex-1 px-6 py-3.5"
              >
                <Zap size={17} /> Buy Now
              </button>
            </div>
          </div>

          {/* Perks */}
          <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
            {[
              [Truck, "Free delivery over Rs 250,000"],
              [Wallet, "Cash on Delivery available"],
              [ShieldCheck, "7-day easy return"],
            ].map(([Icon, label], i) => {
              const I = Icon as typeof Truck;
              return (
                <div
                  key={i}
                  className="flex items-center gap-2.5 rounded-xl bg-white px-3.5 py-3 text-xs font-semibold text-ink/65 ring-1 ring-ink/8"
                >
                  <I size={16} className="shrink-0 text-accent" />
                  {label as string}
                </div>
              );
            })}
          </div>

          {/* Description */}
          <div className="mt-6">
            <h2 className="font-display text-lg font-bold">Description</h2>
            <p className="mt-2 text-sm leading-relaxed text-ink/65">
              {product.description}
            </p>
          </div>
        </div>
      </div>

      {/* Specs */}
      <section className="mt-14">
        <h2 className="font-display text-2xl font-bold">Technical Specifications</h2>
        <div className="mt-5 overflow-hidden rounded-2xl border border-ink/8 bg-white">
          <table className="w-full text-sm">
            <tbody>
              {specEntries.map(([key, value], i) => (
                <tr
                  key={key}
                  className={cx(
                    "border-b border-ink/6 last:border-0",
                    i % 2 === 1 && "bg-paper/60"
                  )}
                >
                  <th className="w-44 px-5 py-3.5 text-left font-bold text-ink/55 sm:w-56">
                    {SPEC_LABELS[key] ?? key}
                  </th>
                  <td className="px-5 py-3.5 font-semibold">{value}</td>
                </tr>
              ))}
              <tr className="bg-paper/60">
                <th className="px-5 py-3.5 text-left font-bold text-ink/55">
                  In the box
                </th>
                <td className="px-5 py-3.5 font-semibold">
                  Laptop, Charger, Original Box, Warranty Card
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Related */}
      {related.length > 0 && (
        <section className="mt-14">
          <div className="flex items-end justify-between gap-4">
            <h2 className="font-display text-2xl font-bold">
              Similar {product.category} laptops
            </h2>
            <Link
              to={`/shop?category=${encodeURIComponent(product.category)}`}
              className="text-sm font-bold text-accent hover:underline"
            >
              View all →
            </Link>
          </div>
          <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

export default ProductDetail;
