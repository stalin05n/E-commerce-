import { useState, useEffect } from "react";
import Login from "./pages/Login";
import Home from "./pages/Home";
import Categories from "./pages/Categories";
import Cart from "./pages/Cart";
import Payment from "./pages/Payment";
import Delivery from "./pages/Delivery";
import Orders from "./pages/Orders";
import Profile from "./pages/Profile";
import Navbar from "./components/Navbar";

export default function App() {
  /* 🔐 LOGIN PERSISTENCE */
  const [page, setPage] = useState(() => {
    return localStorage.getItem("localcart_logged")
      ? "home"
      : "login";
  });

  /* 🛒 CART – localStorage */
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem("localcart_cart");
    return saved ? JSON.parse(saved) : [];
  });

  /* 📦 ORDERS – localStorage */
  const [orders, setOrders] = useState(() => {
    const saved = localStorage.getItem("localcart_orders");
    return saved ? JSON.parse(saved) : [];
  });

  const [toast, setToast] = useState("");

  /* 💾 SAVE CART */
  useEffect(() => {
    localStorage.setItem(
      "localcart_cart",
      JSON.stringify(cart)
    );
  }, [cart]);

  /* 💾 SAVE ORDERS */
  useEffect(() => {
    localStorage.setItem(
      "localcart_orders",
      JSON.stringify(orders)
    );
  }, [orders]);

  return (
    <>
      {/* NAVBAR */}
      {page !== "login" && (
        <Navbar setPage={setPage} cartCount={cart.length} />
      )}

      {/* TOAST */}
      {toast && <div className="toast">{toast}</div>}

      {/* ROUTING */}
      {page === "login" && (
        <Login setPage={setPage} />
      )}

      {/* HOME – view only */}
      {page === "home" && <Home />}

      {/* CATEGORIES – add to cart */}
      {page === "categories" && (
        <Categories
          cart={cart}
          setCart={setCart}
          setToast={setToast}
        />
      )}

      {/* CART */}
      {page === "cart" && (
        <Cart
          cart={cart}
          setCart={setCart}
          setPage={setPage}
        />
      )}

      {/* PAYMENT */}
      {page === "payment" && (
        <Payment
          cart={cart}
          orders={orders}
          setOrders={setOrders}
          setCart={setCart}
          setPage={setPage}
          setToast={setToast}
        />
      )}

      {/* 🚚 DELIVERY – map + ETA */}
      {page === "delivery" && (
        <Delivery
          orders={orders}
          setPage={setPage}
        />
      )}

      {/* 📦 ORDERS */}
      {page === "orders" && (
        <Orders orders={orders} />
      )}

      {/* 👤 PROFILE */}
      {page === "profile" && <Profile />}
    </>
  );
}
