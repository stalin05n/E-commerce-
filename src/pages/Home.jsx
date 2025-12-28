import products from "../data/products";

export default function Home() {
  return (
    <div className="page">
      <h3>Featured Products</h3>

      <div className="grid">
        {products.map((p) => (
          <div className="card" key={p.id}>
            <img
              src={p.image}
              alt={p.name}
              className="product-img"
            />
            <h4>{p.name}</h4>
            <p>₹{p.price}</p>
            {/* ❌ Add to Cart REMOVED */}
          </div>
        ))}
      </div>
    </div>
  );
}
