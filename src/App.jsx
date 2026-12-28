import { useState } from "react";
import { Provider, useSelector, useDispatch } from "react-redux";
import { BrowserRouter, Routes, Route, Link, Navigate, useNavigate } from "react-router";
import { store, loggedIn, loggedOut, remove, clear, placed } from "./store.js";
import Shop from "./Shop.jsx";

// Task 1: log in through the backend API
function Login() {
  const [message, setMessage] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();

  async function submit(event) {
    event.preventDefault();
    const body = JSON.stringify(Object.fromEntries(new FormData(event.target)));
    const res = await fetch("/api/login", {
      method: "POST", headers: { "Content-Type": "application/json" }, body,
    });
    if (!res.ok) return setMessage("Login failed");
    dispatch(loggedIn((await res.json()).token));
    navigate("/cart");
  }

  return (
    <form onSubmit={submit}>
      <input name="email" type="email" placeholder="Email" required />{" "}
      <input name="password" type="password" placeholder="Password" required />{" "}
      <button>Sign in</button>
      <p>{message}</p>
    </form>
  );
}

// Task 2: protected routes
function Private({ children }) {
  const token = useSelector((s) => s.auth.token);
  return token ? children : <Navigate to="/login" replace />;
}

// Task 3: checkout with a mock payment
function Cart() {
  const items = useSelector((s) => s.cart);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [paying, setPaying] = useState(false);
  const total = items.reduce((sum, i) => sum + i.price * i.quantity, 0);

  async function checkout() {
    setPaying(true);
    await new Promise((done) => setTimeout(done, 1500)); // fake payment
    dispatch(placed({ id: Date.now(), total }));
    dispatch(clear());
    navigate("/orders");
  }

  return (
    <>
      <h2>Cart: ${total}</h2>
      {items.map((i) => (
        <p key={i.id}>{i.name} x {i.quantity} <button disabled={paying} onClick={() => dispatch(remove(i.id))}>Remove</button></p>
      ))}
      <button disabled={paying || !items.length} onClick={checkout}>
        {paying ? "Processing payment..." : "Pay now"}
      </button>
    </>
  );
}

function Orders() {
  const orders = useSelector((s) => s.orders);
  return (
    <>
      <h2>Orders</h2>
      {orders.map((o) => <p key={o.id}>Order {o.id}: ${o.total} (paid)</p>)}
    </>
  );
}

function Nav() {
  const token = useSelector((s) => s.auth.token);
  const dispatch = useDispatch();
  return (
    <nav>
      <Link to="/">Shop</Link> | <Link to="/cart">Cart</Link> | <Link to="/orders">Orders</Link> |{" "}
      {token ? <button onClick={() => dispatch(loggedOut())}>Log out</button> : <Link to="/login">Login</Link>}
    </nav>
  );
}

export default function App() {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <Nav />
        <Routes>
          <Route path="/" element={<Shop />} />
          <Route path="/login" element={<Login />} />
          <Route path="/cart" element={<Private><Cart /></Private>} />
          <Route path="/orders" element={<Private><Orders /></Private>} />
        </Routes>
      </BrowserRouter>
    </Provider>
  );
}
