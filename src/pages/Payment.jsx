export default function Payment({
  cart,
  orders,
  setOrders,
  setCart,
  setPage,
  setToast
}) {
  const subtotal = cart.reduce((s, i) => s + i.price, 0);
  const discount = subtotal >= 500 ? Math.round(subtotal * 0.1) : 0;
  const total = subtotal - discount;

  const payNow = () => {
    const newOrder = {
      id: Date.now(),
      items: cart,
      subtotal,
      discount,
      total,
      status: "Paid"
    };

    setOrders([...orders, newOrder]);
    setCart([]);
    setToast("🎉 Payment Successful");
    setTimeout(() => setToast(""), 2000);
    setPage("delivery");
  };

  return (
    <div className="page">
      <h3>💳 Payment</h3>

      <div className="payment-summary">
        <p>Subtotal: ₹{subtotal}</p>
        <p className="discount">Discount: −₹{discount}</p>
        <h4>Total Payable: ₹{total}</h4>
      </div>

      <button onClick={payNow}>Pay Now</button>
    </div>
  );
}
