import { useState } from "react";
import products from "../data/products";

export default function Categories({ cart, setCart, setToast }) {
  const categories = [...new Set(products.map(p => p.category))];
  const [selected, setSelected] = useState(categories[0]);

  const filtered = products.filter(
    p => p.category === selected
  );

  const addToCart = (item) => {
    setCart([...cart, item]);

    setToast(`✅ ${item.name} added to cart`);
    setTimeout(() => setToast(""), 2000);
  };

  return (
    <div className="page">
      <h3>Categories</h3>

      {/* CATEGORY TABS */}
      <div className="category-tabs">
        {categories.map(cat => (
          <button
            key={cat}
            className={cat === selected ? "active" : ""}
            onClick={() => setSelected(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* CATEGORY ITEMS */}
      <div className="grid">
        {filtered.map(item => (
          <div className="card" key={item.id}>
            <img
              src={item.image}
              alt={item.name}
              className="product-img"
            />
            <h4>{item.name}</h4>
            <p>₹{item.price}</p>

            {/* ✅ Add to Cart ONLY HERE */}
            <button onClick={() => addToCart(item)}>
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
