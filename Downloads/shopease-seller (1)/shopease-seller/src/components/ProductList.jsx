function ProductList({ products, addToCart }) {
  return (
    <div className="product-list">
      {products.map(item => (
        <div className="product-card" key={item.id}>
          <img src={item.image} alt={item.title} />
          <h3>{item.title}</h3>
          <p className="price">₹{(item.price * 85).toFixed(0)}</p>
          <button onClick={() => addToCart(item)}>Add to Cart</button>
        </div>
      ))}
    </div>
  );
}

export default ProductList;
