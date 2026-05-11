import ProductCard from "./ProductCard";

export default function ProductList({ products, onAddToCart, onClearSearch }) {
  if (products.length === 0) {
    return (
      <div className="empty-state">
        <p>No products match your search.</p>
        <button onClick={onClearSearch}>Clear Search</button>
      </div>
    );
  }

  return (
    <div className="product-grid">
      {products.map((product) => (
        <ProductCard 
          key={product.id} 
          product={product} 
          onAddToCart={onAddToCart} 
        />
      ))}
    </div>
  );
}