import { useCart } from "../context/CartContext";

function ProductCard({ product, onView }) {
  const { addToCart } = useCart();
  return (
    <article className="product-card">
      <button className="product-image-button" onClick={() => onView(product)} aria-label={`View ${product.name}`}>
        <img src={product.image} alt={product.name} />
        {product.oldPrice > product.price && <span className="sale-tag">SALE</span>}
      </button>
      <div className="product-info">
        <p className="product-category">{product.category}</p>
        <button className="product-name" onClick={() => onView(product)}>{product.name}</button>
        <div className="product-bottom">
          <div>
            <strong>₹{product.price.toLocaleString("en-IN")}</strong>
            <del>₹{product.oldPrice.toLocaleString("en-IN")}</del>
          </div>
          <button className="add-button" onClick={() => addToCart(product)}>Add +</button>
        </div>
        <p className="rating">★ {product.rating} / 5</p>
      </div>
    </article>
  );
}
export default ProductCard;
