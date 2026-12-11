import React, { useState } from 'react';

function ProductCard() {
  const [stock, setStock] = useState(3);
  const [isAdding, setIsAdding] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);

  const handleAddToCart = () => {
    if (stock === 0 || isAdding) return;

    setIsAdding(true);
    setTimeout(() => {
      setStock((prev) => prev - 1);
      setIsAdding(false);
    }, 600);
  };

  return (
    <div
      style={{
        width: '280px',
        padding: '20px',
        borderRadius: '10px',
        border: isFavorite ? '2px solid #f39c12' : '1px solid #ddd',
        fontFamily: 'sans-serif',
      }}
    >
      {/* 1. Toggle Icon / Favorite State */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h3 style={{ margin: 0 }}>Wireless Headphones</h3>
        <button
          onClick={() => setIsFavorite(!isFavorite)}
          style={{ background: 'none', border: 'none', fontSize: '20px', cursor: 'pointer' }}
        >
          {isFavorite ? '★' : '☆'}
        </button>
      </div>

      {/* 2. Chained Ternary (3-Way Status Check) */}
      <p
        style={{
          fontWeight: 'bold',
          color: stock === 0 ? '#e74c3c' : stock <= 2 ? '#e67e22' : '#27ae60',
        }}
      >
        {stock === 0
          ? 'Out of Stock'
          : stock <= 2
          ? `Hurry! Only ${stock} left`
          : `In Stock (${stock} available)`}
      </p>

      {/* 3. Combining Loading State + Disabled State */}
      <button
        onClick={handleAddToCart}
        disabled={stock === 0 || isAdding}
        style={{
          width: '100%',
          padding: '10px',
          borderRadius: '6px',
          border: 'none',
          color: 'white',
          backgroundColor: stock === 0 ? '#95a5a6' : isAdding ? '#3498db' : '#2c3e50',
          cursor: stock === 0 ? 'not-allowed' : 'pointer',
        }}
      >
        {stock === 0 ? 'Sold Out' : isAdding ? 'Adding to Cart...' : 'Add to Cart'}
      </button>

      {/* Reset button shown only when stock hits 0 */}
      {stock === 0 && (
        <button
          onClick={() => setStock(3)}
          style={{
            marginTop: '10px',
            width: '100%',
            padding: '6px',
            background: 'transparent',
            border: '1px solid #ccc',
            borderRadius: '4px',
            cursor: 'pointer',
          }}
        >
          Restock Item
        </button>
      )}
    </div>
  );
}

export default ProductCard;