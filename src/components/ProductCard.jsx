import { formatRupiah } from "../utils/whatsapp";

export function ProductCard({ product, onOrderClick }) {
  return (
    <article className="h-full p-gutter-sm rounded-lg bg-surface-container-lowest border border-outline-variant shadow-sm flex flex-col justify-between gap-gutter-sm">
      <div className="flex flex-col gap-gutter-sm">
        <div className="aspect-square w-full rounded-md bg-surface-container-low overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="flex items-start">
          <span className="inline-flex items-center px-2 py-0.5 rounded-sm bg-badge-container text-on-badge-container font-label text-[12px] font-bold tracking-[0.2px]">
            Min. {product.minOrder} {product.unit}
          </span>
        </div>

        <header className="flex flex-col gap-gutter-xs">
          <h2 className="font-title text-[14px] font-semibold text-on-surface leading-snug">
            {product.name}
          </h2>
          <p className="font-body text-[12px] text-on-surface-variant line-clamp-1">
            {product.description}
          </p>
        </header>
      </div>

      <footer className="flex flex-col gap-gutter-sm pt-1">
        <div className="flex items-baseline gap-1 flex-wrap">
          <span className="font-title text-[16px] text-on-surface font-bold tabular-nums">
            {formatRupiah(product.price)}
          </span>
          <span className="font-body text-[12px] text-on-surface-variant">
            / {product.unit}
          </span>
        </div>

        <button
          type="button"
          onClick={() => onOrderClick(product)}
          className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-md bg-secondary text-on-secondary hover:opacity-90 active:scale-95 transition-transform cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2"
        >
          <svg
            className="w-4 h-4 shrink-0 fill-current"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.375c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.531.078-1.203.109-1.938-.125-.453-.141-1.031-.344-1.766-.656-3.078-1.328-5.094-4.438-5.25-4.641-.156-.203-1.25-1.672-1.25-3.188s.797-2.266 1.078-2.578c.281-.313.609-.391.813-.391.203 0 .406.016.578.016.188 0 .438-.078.688.516.25.609.859 2.094.938 2.25.078.156.125.344.016.547-.109.203-.156.344-.313.516-.156.188-.328.406-.469.547-.156.156-.313.328-.141.641.188.313.813 1.344 1.75 2.172 1.203 1.078 2.219 1.406 2.531 1.563.313.156.484.125.672-.078.188-.203.781-.906.984-1.219.203-.313.422-.266.703-.156.281.109 1.797.844 2.109 1 .313.156.516.234.594.359.078.141.078.797-.172 1.5z" />
          </svg>
          <span className="font-label text-[12px] font-bold tracking-[0.2px]">
            Pesan via WA
          </span>
        </button>
      </footer>
    </article>
  );
}