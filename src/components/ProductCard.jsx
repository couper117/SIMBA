export default function ProductCard({ product, onAddToCart }) {
  const formattedPrice = new Intl.NumberFormat('en-RW', {
    style: 'currency',
    currency: 'RWF'
  }).format(product.priceRwf);

  return (
    <div className="product-card">
      <img src={product.image} alt={product.name} />
      <div className="product-info">
        <h3>{product.name}</h3>
        <p className="price">{formattedPrice}</p>
        
        {!product.inStock && <span className="out-of-stock">Out of stock</span>}
        
        <button 
          onClick={() => onAddToCart(product)}
          disabled={!product.inStock}
        >
          Add to cart
        </button>
      </div>
    </div>
  );
}