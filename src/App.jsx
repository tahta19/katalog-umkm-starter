import { useMemo, useState } from "react";
import { Header } from "./components/Header";
import { CategoryChips } from "./components/CategoryChips";
import { ProductCard } from "./components/ProductCard";
import { EmptyState } from "./components/EmptyState";
import { OrderModal } from "./components/OrderModal";
import { PRODUCTS } from "./data/products";

export function App() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("Semua");
  const [selectedProduct, setSelectedProduct] = useState(null);

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return PRODUCTS.filter((product) => {
      const matchesCategory =
        activeCategory === "Semua" || product.category === activeCategory;
      const matchesQuery =
        !query ||
        product.name.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query);

      return matchesCategory && matchesQuery;
    });
  }, [searchQuery, activeCategory]);

  return (
    <div className="min-h-screen flex flex-col bg-surface">
      <Header searchQuery={searchQuery} onSearchChange={setSearchQuery} />

      <main className="flex-1 w-full max-w-4xl mx-auto px-page-margin md:px-gutter-lg py-gutter-md md:py-gutter-lg flex flex-col gap-gutter-md">
        <CategoryChips
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
        />

        <section aria-label="Daftar paket catering">
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-gutter-sm md:gap-gutter-md items-stretch">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onOrderClick={setSelectedProduct}
                />
              ))}
            </div>
          ) : (
            <EmptyState />
          )}
        </section>
      </main>

      <OrderModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </div>
  );
}

export default App;