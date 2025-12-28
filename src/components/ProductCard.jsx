export default function ProductCard({
  product,
  cart,
  setCart,
  setToast
}) {
  const addToCart = () => {
    setCart([...cart, product]);

    setToast(`✅ ${product.name} added to cart`);

    setTimeout(() => {
      setToast("");
    }, 2000);
  };

  return (
    <div className="card">
      <img
        src={product.image}
        alt={product.name}
        className="product-img"
      />

      <h4>{product.name}</h4>
      <p>₹{product.price}</p>

      <button onClick={addToCart}>Add to Cart</button>
    </div>
  );
}
