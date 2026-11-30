import { useCart } from "../context/CartContext";

function ProductDetails({ product, onClose }) {
  const { addToCart } = useCart();
  if (!product) return null;
  return (
    <div className="details-overlay" onClick={onClose}>
      <section className="details-panel" onClick={(event) => event.stopPropagation()}>
        <button className="close-button details-close" onClick={onClose}>×</button>
        <img src={product.image} alt={product.name} />
        <div className="details-copy">
          <p className="eyebrow">{product.category}</p>
          <h2>{product.name}</h2>
          <p className="rating">★ {product.rating} / 5</p>
          <h3>₹{product.price.toLocaleString("en-IN")}</h3>
          <p>{product.description}</p>
          <button className="checkout-button" onClick={() => { addToCart(product); onClose(); }}>Add to bag</button>
        </div>
      </section>
    </div>
  );
}
export default ProductDetails;
