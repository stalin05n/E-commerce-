import { useEffect, useState } from "react";

export default function Delivery({ orders, setPage }) {
  const steps = [
    "Order Placed",
    "Shipped",
    "Out for Delivery",
    "Delivered"
  ];

  const [statusIndex, setStatusIndex] = useState(0);
  const [eta, setEta] = useState(30); // minutes

  useEffect(() => {
    if (statusIndex < steps.length - 1) {
      const timer = setTimeout(() => {
        setStatusIndex((prev) => prev + 1);
        setEta((prev) => Math.max(prev - 10, 5));
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, [statusIndex]);

  if (orders.length === 0) {
    return (
      <div className="page">
        <h3>Delivery</h3>
        <p>No active deliveries</p>
      </div>
    );
  }

  const order = orders[orders.length - 1];

  return (
    <div className="page">
      <h3>🚚 Live Delivery Tracking</h3>

      {/* 📍 MAP */}
      <div className="map-box">
        <iframe
          title="map"
          src="https://maps.google.com/maps?q=chennai&t=&z=13&ie=UTF8&iwloc=&output=embed"
        />
      </div>

      {/* ⏰ ETA */}
      <div className="eta-box">
        ⏰ Estimated Delivery Time: <b>{eta} mins</b>
      </div>

      {/* STATUS */}
      <div className="delivery-card">
        <p><b>Order ID:</b> #{order.id}</p>

        <div className="delivery-steps">
          {steps.map((step, i) => (
            <div
              key={i}
              className={`step ${i <= statusIndex ? "active" : ""}`}
            >
              {i <= statusIndex ? "🟢" : "⚪"} {step}
            </div>
          ))}
        </div>

        {statusIndex === steps.length - 1 && (
          <button onClick={() => setPage("orders")}>
            View Orders
          </button>
        )}
      </div>
    </div>
  );
}
