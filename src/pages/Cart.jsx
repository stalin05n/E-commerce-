import { useState } from "react";

export default function Cart({ cart, setCart, setPage }) {
  const [coupon, setCoupon] = useState("");
  const [discount, setDiscount] = useState(0);
  const [error, setError] = useState("");
  const [showCoupons, setShowCoupons] = useState(false);
  const [celebrate, setCelebrate] = useState(false);

  const subtotal = cart.reduce((sum, item) => sum + item.price, 0);
  const total = Math.max(subtotal - discount, 0);

  // 🎟️ APPLY COUPON (OPTIONAL + AUTO BEST)
  const applyCoupon = () => {
    setError("");

    // 👉 If no coupon entered → auto apply best
    if (!coupon.trim()) {
      const save10 = Math.round(subtotal * 0.1);
      const local50 = 50;
      const best = save10 > local50 ? save10 : local50;

      setDiscount(best);

      if (best >= 100) triggerConfetti();
      return;
    }

    if (coupon === "SAVE10") {
      const d = Math.round(subtotal * 0.1);
      setDiscount(d);
      if (d >= 100) triggerConfetti();
    } else if (coupon === "LOCAL50") {
      setDiscount(50);
    } else {
      setDiscount(0);
      setError("❌ Invalid coupon code");
    }
  };

  const triggerConfetti = () => {
    setCelebrate(true);
    setTimeout(() => setCelebrate(false), 2500);
  };

  const removeItem = (index) => {
    setCart(cart.filter((_, i) => i !== index));
  };

  return (
    <div className="page">
      {/* 🎉 CONFETTI */}
      {celebrate && <div className="confetti"></div>}

      {/* HEADER */}
      <div className="cart-header">
        <h3>🛒 Your Cart</h3>
        <span>{cart.length} Items</span>
      </div>

      {/* EMPTY CART */}
      {cart.length === 0 && (
        <p className="cart-empty">Your cart is empty</p>
      )}

      {/* CART ITEMS */}
      {cart.map((item, i) => (
        <div className="cart-item" key={i}>
          <span>
            {item.name} – ₹{item.price}
          </span>
          <button onClick={() => removeItem(i)}>Remove</button>
        </div>
      ))}

      {/* 🎟️ COUPON SECTION */}
      {cart.length > 0 && (
        <>
          <div className="coupon-box">
            <input
              type="text"
              placeholder="Have a coupon? (Optional)"
              value={coupon}
              onChange={(e) =>
                setCoupon(e.target.value.toUpperCase())
              }
            />
            <button onClick={applyCoupon}>Apply</button>
            <button
              className="view-coupon"
              onClick={() => setShowCoupons(true)}
            >
              View Coupons
            </button>
          </div>

          {error && <p className="coupon-error">{error}</p>}
        </>
      )}

      {/* 🧾 COUPON LIST MODAL */}
      {showCoupons && (
        <div className="coupon-modal">
          <div className="coupon-modal-box">
            <h3>Available Coupons</h3>

            <div
              onClick={() => {
                setCoupon("SAVE10");
                setShowCoupons(false);
              }}
            >
              SAVE10 – 10% OFF
            </div>

            <div
              onClick={() => {
                setCoupon("LOCAL50");
                setShowCoupons(false);
              }}
            >
              LOCAL50 – ₹50 OFF
            </div>

            <button onClick={() => setShowCoupons(false)}>
              Close
            </button>
          </div>
        </div>
      )}

      {/* 🔽 STICKY TOTAL BAR */}
      {cart.length > 0 && (
        <div className="cart-sticky">
          <div className="cart-total">
            <span>Subtotal: ₹{subtotal}</span>

            {discount > 0 && (
              <span className="discount">
                Discount: −₹{discount}
              </span>
            )}

            <b>Total: ₹{total}</b>
          </div>

          <button
            className="checkout-btn"
            onClick={() => setPage("payment")}
          >
            Proceed to Payment
          </button>
        </div>
      )}
    </div>
  );
}
