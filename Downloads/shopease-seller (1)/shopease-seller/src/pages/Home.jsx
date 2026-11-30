import { useMemo, useState } from "react";
import { products } from "../services/productApi";
import ProductCard from "../components/ProductCard";
import CategoryFilter from "../components/CategoryFilter";
import SearchBar from "../components/SearchBar";

function Home({ onView }) {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory = category === "All" || product.category === category;
      const matchesSearch = product.name.toLowerCase().includes(search.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [category, search]);

  return (
    <section className="shop-section" id="products">
      <div className="shop-heading">
        <div><p className="eyebrow">THE MORROW EDIT</p><h2>Little things. Big joy.</h2><p className="shop-subtitle">Thoughtful finds picked just for you.</p></div>
        <SearchBar value={search} onChange={setSearch} />
      </div>
      <CategoryFilter selected={category} onSelect={setCategory} />
      {filteredProducts.length > 0 ? (
        <div className="product-grid">
          {filteredProducts.map((product) => <ProductCard key={product.id} product={product} onView={onView} />)}
        </div>
      ) : (
        <div className="no-products"><h3>No products found</h3><p>Try another search or category.</p><button onClick={() => { setSearch(""); setCategory("All"); }}>Clear filters</button></div>
      )}
    </section>
  );
}
export default Home;
