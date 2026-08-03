import { ProductCard } from "./ProductCard";
import { FiSearch } from "react-icons/fi";

export function ProductList({ products, searchText, category, setCategory, dispatch }) {
  // Extract unique categories dynamically from products array
  const categories = ["All", ...new Set(products.map((p) => p.category))];

  // Filter products based on selected category and search text (using standard JS .filter)
  const filteredProducts = products.filter((product) => {
    const matchesCategory = category === "All" || product.category === category;
    const matchesSearch =
      product.name.toLowerCase().includes(searchText.toLowerCase()) ||
      product.description.toLowerCase().includes(searchText.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <main className="product-list-container">
      {/* Category Filter Pills */}
      <section className="category-filter-section">
        <h2 className="section-title">Explore Products</h2>
        <div className="category-buttons">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`category-btn ${category === cat ? "active" : ""}`}
              onClick={() => setCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Product Grid or Empty State */}
      {filteredProducts.length > 0 ? (
        <div className="product-grid">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} dispatch={dispatch} />
          ))}
        </div>
      ) : (
        <div className="empty-products-state">
          <div className="empty-icon">
            <FiSearch />
          </div>
          <h3>No products found</h3>
          <p>Try searching for something else or clearing your category filters.</p>
          <button
            className="reset-filters-btn"
            onClick={() => {
              setCategory("All");
            }}
          >
            Reset Filters
          </button>
        </div>
      )}
    </main>
  );
}
