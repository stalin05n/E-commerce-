export default function Orders({ orders }) {
  if (orders.length === 0) {
    return (
      <div className="page">
        <h3>My Orders</h3>
        <p>No orders placed yet.</p>
      </div>
    );
  }

  return (
    <div className="page">
      <h3>My Orders</h3>

      {orders.map(order => (
        <div className="order-card" key={order.id}>
          <p><b>Order ID:</b> #{order.id}</p>
          <p><b>Date:</b> {order.date}</p>
          <p><b>Status:</b> {order.status}</p>

          <div className="order-items">
            {order.items.map((item, index) => (
              <div className="order-item" key={index}>
                <img
                  src={item.image}
                  alt={item.name}
                  className="order-img"
                />
                <div>
                  <p>{item.name}</p>
                  <p>₹{item.price}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
