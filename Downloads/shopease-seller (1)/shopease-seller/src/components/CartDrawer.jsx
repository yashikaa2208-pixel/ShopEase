import { useCart } from "../context/CartContext";

function CartDrawer({ open, onClose }) {
  const { cart, total, changeQuantity, removeFromCart } = useCart();
  if (!open) return null;

  return (
    <div className="drawer-overlay" onClick={onClose}>
      <aside className="cart-drawer" onClick={(event) => event.stopPropagation()}>
        <div className="drawer-heading">
          <div><p className="eyebrow">YOUR SELECTION</p><h2>Your bag</h2></div>
          <button className="close-button" onClick={onClose}>×</button>
        </div>
        {cart.length === 0 ? (
          <div className="empty-cart"><span>♡</span><h3>Your bag is empty</h3><p>Find something you love and add it here.</p></div>
        ) : (
          <>
            <div className="cart-items">
              {cart.map((item) => (
                <div className="cart-item" key={item.id}>
                  <img src={item.image} alt={item.name} />
                  <div className="cart-item-info">
                    <h3>{item.name}</h3><strong>₹{item.price.toLocaleString("en-IN")}</strong>
                    <div className="quantity">
                      <button onClick={() => changeQuantity(item.id, -1)}>−</button>
                      <span>{item.quantity}</span>
                      <button onClick={() => changeQuantity(item.id, 1)}>+</button>
                      <button className="remove-button" onClick={() => removeFromCart(item.id)}>Remove</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="cart-total"><span>Total</span><strong>₹{total.toLocaleString("en-IN")}</strong></div>
            <button className="checkout-button" onClick={() => alert("Thanks! Checkout can be connected to a payment gateway.")}>Continue to checkout ↗</button>
            <p className="checkout-note">Demo checkout — no payment will be collected.</p>
          </>
        )}
      </aside>
    </div>
  );
}
export default CartDrawer;
