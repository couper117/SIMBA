export default function Header({ cartCount }) {
  return (
    <header className="header">
      <div className="header-content">
        <h2>🛒 Simba Supermarket</h2>
        <div className="cart-badge">Cart: {cartCount} items</div>
      </div>
    </header>
  );
}