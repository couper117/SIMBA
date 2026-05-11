export default function Cart({ cartItems, onRemove }) {
  // Calculate total price
  const total = cartItems.reduce((sum, item) => sum + item.priceRwf, 0);

  const formatCurrency = (amount) => 
    new Intl.NumberFormat('en-RW', { style: 'currency', currency: 'RWF' }).format(amount);

  return (
    <div className="cart-container">
      <h2>Your Shopping Cart</h2>
      {cartItems.length === 0 ? (
        <p>Your cart is empty. Start shopping!</p>
      ) : (
        <>
          <ul className="cart-list">
            {cartItems.map((item, index) => (
              <li key={index} className="cart-item">
                <span>{item.name}</span>
                <div className="cart-item-right">
                  <span>{formatCurrency(item.priceRwf)}</span>
                  <button className="remove-btn" onClick={() => onRemove(index)}>Remove</button>
                </div>
              </li>
            ))}
          </ul>
          <div className="cart-total">
            <h3>Total: {formatCurrency(total)}</h3>
            <button className="checkout-btn">Proceed to Checkout</button>
          </div>
        </>
      )}
    </div>
  );
}