import { useEffect, useMemo, useState } from "react";
import {
  Routes,
  Route,
  Navigate,
  NavLink,
  useNavigate,
} from "react-router-dom";
import {
  LayoutDashboard,
  ShoppingCart,
  Package,
  Receipt,
  LogOut,
  Search,
  Plus,
  Minus,
  Trash2,
  Menu,
  X,
  Store,
  TrendingUp,
  Boxes,
  Wallet,
  AlertTriangle,
  ChevronRight,
  RefreshCw,
  UserRound,
  Lock,
  Mail,
  CheckCircle2,
} from "lucide-react";
import { useAuth } from "./context/AuthContext";
import api from "./services/api";
const money = (n) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(n || 0);
const date = (s) =>
  new Date(s).toLocaleString("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
  });
function Login() {
  const { login } = useAuth(),
    nav = useNavigate();
  const [email, setEmail] = useState("admin@posdemo.com"),
    [password, setPassword] = useState("Admin123!"),
    [error, setError] = useState(""),
    [busy, setBusy] = useState(false);
  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      await login({ email, password });
      nav("/");
    } catch (err) {
      setError(err.response?.data?.message || "Unable to sign in");
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className="login-wrap">
      <div className="login-art">
        <div className="brand light">
          <span className="brand-icon">
            <Store />
          </span>{" "}
          StoreDesk
        </div>
        <div className="art-copy">
          <span className="eyebrow">SMARTER RETAIL OPERATIONS</span>
          <h1>
            Your store.
            <br />
            In control.
          </h1>
          <p>
            A simple, powerful point of sale to keep sales moving and stock in
            check.
          </p>
          <div className="art-stats">
            <div>
              <b>01</b>
              <span>Fast checkout</span>
            </div>
            <div>
              <b>02</b>
              <span>Live inventory</span>
            </div>
            <div>
              <b>03</b>
              <span>Clear insights</span>
            </div>
          </div>
        </div>
        <div className="art-foot">BUILT FOR EVERYDAY BUSINESS</div>
      </div>
      <div className="login-panel">
        <form className="login-form" onSubmit={submit}>
          <div className="mobile-brand brand">
            <span className="brand-icon">
              <Store />
            </span>{" "}
            StoreDesk
          </div>
          <span className="eyebrow">WELCOME BACK</span>
          <h2>Sign in to your store</h2>
          <p className="muted">Enter your account details to continue.</p>
          {error && <div className="alert">{error}</div>}
          <label>Email address</label>
          <div className="field">
            <Mail size={18} />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <label>Password</label>
          <div className="field">
            <Lock size={18} />
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <button className="primary full" disabled={busy}>
            {busy ? "Signing in…" : "Sign in"} <ChevronRight size={17} />
          </button>
          <div className="demo-note">
            <CheckCircle2 size={17} />
            <span>
              <b>Demo account</b>
              <br />
              admin@posdemo.com · Admin123!
            </span>
          </div>
        </form>
        <span className="login-copyright">© 2026 StoreDesk POS</span>
      </div>
    </div>
  );
}
function Shell({ children }) {
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const nav = [
    ["/", "Overview", LayoutDashboard],
    ["/pos", "Point of sale", ShoppingCart],
    ["/products", "Products", Package],
    ["/sales", "Sales history", Receipt],
  ];
  return (
    <div className="app-shell">
      <aside className={`sidebar ${open ? "show" : ""}`}>
        <div className="brand">
          <span className="brand-icon">
            <Store />
          </span>{" "}
          StoreDesk
        </div>
        <div className="side-label">WORKSPACE</div>
        <nav>
          {nav.map(([to, label, Icon]) => (
            <NavLink
              key={to}
              to={to}
              end={to === "/"}
              onClick={() => setOpen(false)}
            >
              <Icon size={19} />
              {label}
              {to === "/pos" && <span className="nav-dot" />}
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="store-card">
            <div className="store-avatar">
              <Store size={17} />
            </div>
            <div>
              <b>My Store</b>
              <small>Retail workspace</small>
            </div>
          </div>
          <button className="user-row" onClick={logout}>
            <div className="user-avatar">
              {user?.name?.[0]?.toUpperCase() || "A"}
            </div>
            <div className="user-info">
              <b>{user?.name}</b>
              <small>{user?.role || "Admin"}</small>
            </div>
            <LogOut size={17} />
          </button>
        </div>
      </aside>
      {open && <div className="scrim" onClick={() => setOpen(false)} />}
      <main className="main">
        <header className="topbar">
          <button
            className="icon-btn mobile-menu"
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
          <div>
            <span className="crumb">WORKSPACE</span>
            <span className="crumb-sep">/</span>
            <span className="crumb-current">
              {nav.find((n) => n[0] === location.pathname)?.[1] || "Overview"}
            </span>
          </div>
          <div className="top-right">
            <span className="status-dot" /> <span>System operational</span>
            <div className="top-avatar">
              {user?.name?.[0]?.toUpperCase() || "A"}
            </div>
          </div>
        </header>
        <div className="page">{children}</div>
      </main>
    </div>
  );
}
function Dashboard() {
  const [data, setData] = useState(null),
    [err, setErr] = useState("");
  const load = () =>
    api
      .get("/sales/stats")
      .then((r) => setData(r.data))
      .catch((e) =>
        setErr(e.response?.data?.message || "Could not load dashboard"),
      );
  useEffect(() => {
    load();
  }, []);
  if (err) return <div className="alert">{err}</div>;
  if (!data) return <div className="loading">Loading overview…</div>;
  return (
    <>
      <div className="page-heading">
        <div>
          <span className="eyebrow">MONDAY, YOUR BUSINESS AT A GLANCE</span>
          <h1>Good to see you.</h1>
          <p>Here’s what’s happening with your store today.</p>
        </div>
        <button className="secondary" onClick={load}>
          <RefreshCw size={16} /> Refresh
        </button>
      </div>
      <div className="metric-grid">
        <Metric
          icon={Wallet}
          label="Today's revenue"
          value={money(data.todayRevenue)}
          note="Sales collected today"
        />
        <Metric
          icon={Receipt}
          label="Orders today"
          value={data.todayOrders}
          note="Completed transactions"
        />
        <Metric
          icon={TrendingUp}
          label="Total revenue"
          value={money(data.totalRevenue)}
          note={`${data.totalOrders} orders all time`}
        />
        <Metric
          icon={Boxes}
          label="Active products"
          value={data.products}
          note={`${data.lowStock} items running low`}
          warning={data.lowStock > 0}
        />
      </div>
      <div className="dash-grid">
        <section className="panel">
          <div className="panel-head">
            <div>
              <h3>Recent transactions</h3>
              <p>Your latest completed sales</p>
            </div>
            <NavLink className="text-link" to="/sales">
              View all <ChevronRight size={15} />
            </NavLink>
          </div>
          {data.recent.length ? (
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>RECEIPT</th>
                    <th>DATE</th>
                    <th>PAYMENT</th>
                    <th className="right">TOTAL</th>
                  </tr>
                </thead>
                <tbody>
                  {data.recent.map((s) => (
                    <tr key={s._id}>
                      <td className="mono">{s.receiptNumber}</td>
                      <td>{date(s.createdAt)}</td>
                      <td>
                        <span className="pill">{s.paymentMethod}</span>
                      </td>
                      <td className="right strong">{money(s.total)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <Empty
              title="No sales yet"
              text="Your completed transactions will appear here."
            />
          )}
        </section>
        <section className="panel quick-panel">
          <div className="panel-head">
            <div>
              <h3>Quick actions</h3>
              <p>Jump back into your workflow</p>
            </div>
          </div>
          <NavLink to="/pos" className="quick-action">
            <span className="quick-icon purple">
              <ShoppingCart />
            </span>
            <span>
              <b>Start a sale</b>
              <small>Open the checkout terminal</small>
            </span>
            <ChevronRight />
          </NavLink>
          <NavLink to="/products" className="quick-action">
            <span className="quick-icon blue">
              <Package />
            </span>
            <span>
              <b>Manage products</b>
              <small>Update prices and stock</small>
            </span>
            <ChevronRight />
          </NavLink>
          <NavLink to="/sales" className="quick-action">
            <span className="quick-icon green">
              <Receipt />
            </span>
            <span>
              <b>Sales history</b>
              <small>Review previous transactions</small>
            </span>
            <ChevronRight />
          </NavLink>
          <div className={`stock-alert ${data.lowStock ? "" : "all-good"}`}>
            {data.lowStock ? (
              <AlertTriangle size={18} />
            ) : (
              <CheckCircle2 size={18} />
            )}
            <span>
              <b>
                {data.lowStock
                  ? `${data.lowStock} products need attention`
                  : "Stock looks healthy"}
              </b>
              <small>
                {data.lowStock
                  ? "Check inventory levels before your next sale."
                  : "No products are at or below the low-stock threshold."}
              </small>
            </span>
          </div>
        </section>
      </div>
    </>
  );
}
function Metric({ icon: Icon, label, value, note, warning }) {
  return (
    <div className="metric">
      <div className="metric-top">
        <span>{label}</span>
        <span className={`metric-icon ${warning ? "warn" : ""}`}>
          <Icon size={19} />
        </span>
      </div>
      <strong>{value}</strong>
      <small>{note}</small>
    </div>
  );
}
function Empty({ title, text }) {
  return (
    <div className="empty">
      <span>
        <Receipt size={22} />
      </span>
      <b>{title}</b>
      <p>{text}</p>
    </div>
  );
}
function Products() {
  const [items, setItems] = useState([]),
    [q, setQ] = useState(""),
    [modal, setModal] = useState(false),
    [edit, setEdit] = useState(null),
    [error, setError] = useState("");
  const blank = {
    name: "",
    sku: "",
    category: "General",
    price: "",
    cost: "",
    stock: "",
    barcode: "",
    description: "",
  };
  const [form, setForm] = useState(blank);
  const load = () =>
    api.get("/products", { params: { q } }).then((r) => setItems(r.data));
  useEffect(() => {
    load();
  }, [q]);
  function openForm(p = null) {
    setEdit(p);
    setForm(p ? { ...p, price: p.price, cost: p.cost, stock: p.stock } : blank);
    setError("");
    setModal(true);
  }
  async function save(e) {
    e.preventDefault();
    try {
      if (edit) await api.put(`/products/${edit._id}`, form);
      else await api.post("/products", form);
      setModal(false);
      load();
    } catch (e) {
      setError(e.response?.data?.message || "Could not save product");
    }
  }
  async function archive(p) {
    if (confirm(`Archive ${p.name}?`)) {
      await api.delete(`/products/${p._id}`);
      load();
    }
  }
  return (
    <>
      <div className="page-heading">
        <div>
          <span className="eyebrow">CATALOGUE</span>
          <h1>Products</h1>
          <p>Keep your catalogue, pricing and stock up to date.</p>
        </div>
        <button className="primary" onClick={() => openForm()}>
          <Plus size={17} /> Add product
        </button>
      </div>
      <section className="panel">
        <div className="toolbar">
          <div className="searchbox">
            <Search size={18} />
            <input
              placeholder="Search name, SKU or barcode…"
              value={q}
              onChange={(e) => setQ(e.target.value)}
            />
          </div>
          <span className="result-count">{items.length} products</span>
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>PRODUCT</th>
                <th>SKU</th>
                <th>CATEGORY</th>
                <th>PRICE</th>
                <th>IN STOCK</th>
                <th>STATUS</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {items.map((p) => (
                <tr key={p._id}>
                  <td>
                    <div className="product-name">
                      <span className="product-thumb">
                        <Package size={17} />
                      </span>
                      <b>{p.name}</b>
                    </div>
                  </td>
                  <td className="mono">{p.sku}</td>
                  <td>{p.category}</td>
                  <td className="strong">{money(p.price)}</td>
                  <td>{p.stock}</td>
                  <td>
                    <span
                      className={`stock-pill ${p.stock <= 5 ? "low" : p.stock <= 10 ? "medium" : "in"}`}
                    >
                      {p.stock <= 5
                        ? "Low stock"
                        : p.stock <= 10
                          ? "Running low"
                          : "In stock"}
                    </span>
                  </td>
                  <td>
                    <div className="row-actions">
                      <button className="tiny-btn" onClick={() => openForm(p)}>
                        Edit
                      </button>
                      <button
                        className="tiny-btn danger-text"
                        onClick={() => archive(p)}
                      >
                        Archive
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {!items.length && (
            <Empty
              title="No products found"
              text="Add your first product or try a different search."
            />
          )}
        </div>
      </section>
      {modal && (
        <Modal
          title={edit ? "Edit product" : "Add a product"}
          close={() => setModal(false)}
        >
          <form onSubmit={save} className="form-grid">
            {error && <div className="alert span-2">{error}</div>}
            <Field label="Product name">
              <input
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
            </Field>
            <Field label="SKU">
              <input
                required
                value={form.sku}
                onChange={(e) => setForm({ ...form, sku: e.target.value })}
              />
            </Field>
            <Field label="Category">
              <input
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
              />
            </Field>
            <Field label="Barcode">
              <input
                value={form.barcode || ""}
                onChange={(e) => setForm({ ...form, barcode: e.target.value })}
              />
            </Field>
            <Field label="Selling price (₹)">
              <input
                type="number"
                min="0"
                step="0.01"
                required
                value={form.price}
                onChange={(e) => setForm({ ...form, price: e.target.value })}
              />
            </Field>
            <Field label="Cost price (₹)">
              <input
                type="number"
                min="0"
                step="0.01"
                value={form.cost}
                onChange={(e) => setForm({ ...form, cost: e.target.value })}
              />
            </Field>
            <Field label="Stock quantity">
              <input
                type="number"
                min="0"
                step="1"
                value={form.stock}
                onChange={(e) => setForm({ ...form, stock: e.target.value })}
              />
            </Field>
            <div className="span-2 modal-actions">
              <button
                type="button"
                className="secondary"
                onClick={() => setModal(false)}
              >
                Cancel
              </button>
              <button className="primary">
                {edit ? "Save changes" : "Create product"}
              </button>
            </div>
          </form>
        </Modal>
      )}
    </>
  );
}
function Field({ label, children }) {
  return (
    <label className="field-label">
      {label}
      {children}
    </label>
  );
}
function Modal({ title, close, children }) {
  return (
    <div
      className="modal-backdrop"
      onMouseDown={(e) => e.target === e.currentTarget && close()}
    >
      <div className="modal">
        <div className="modal-head">
          <h3>{title}</h3>
          <button className="icon-btn" onClick={close}>
            <X size={19} />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
function POS() {
  const [products, setProducts] = useState([]),
    [q, setQ] = useState(""),
    [cart, setCart] = useState([]),
    [discount, setDiscount] = useState(0),
    [tax, setTax] = useState(0),
    [payment, setPayment] = useState("cash"),
    [paid, setPaid] = useState(""),
    [customer, setCustomer] = useState(""),
    [message, setMessage] = useState(""),
    [busy, setBusy] = useState(false);
  useEffect(() => {
    api.get("/products").then((r) => setProducts(r.data));
  }, []);
  const filtered = useMemo(
    () =>
      products.filter(
        (p) =>
          p.stock > 0 &&
          `${p.name} ${p.sku} ${p.barcode || ""}`
            .toLowerCase()
            .includes(q.toLowerCase()),
      ),
    [products, q],
  );
  const subtotal = cart.reduce((s, i) => s + i.price * i.quantity, 0),
    total = Math.max(0, subtotal - Number(discount || 0) + Number(tax || 0));
  function add(p) {
    setCart((old) => {
      const found = old.find((i) => i._id === p._id);
      if (found)
        return old.map((i) =>
          i._id === p._id
            ? { ...i, quantity: Math.min(i.quantity + 1, p.stock) }
            : i,
        );
      return [...old, { ...p, quantity: 1 }];
    });
    setMessage("");
  }
  function qty(id, n) {
    setCart((old) =>
      old.map((i) =>
        i._id === id
          ? { ...i, quantity: Math.max(1, Math.min(i.stock, n)) }
          : i,
      ),
    );
  }
  async function checkout() {
    if (!cart.length) return;
    setBusy(true);
    setMessage("");
    try {
      const res = await api.post("/sales", {
        items: cart.map((i) => ({ product: i._id, quantity: i.quantity })),
        discount: Number(discount || 0),
        tax: Number(tax || 0),
        paymentMethod: payment,
        amountPaid: Number(paid || total),
        customerName: customer || "Walk-in customer",
      });
      setMessage(
        `Sale completed · ${res.data.receiptNumber} · Change ${money(res.data.change)}`,
      );
      setCart([]);
      setDiscount(0);
      setTax(0);
      setPaid("");
      setCustomer("");
      api.get("/products").then((r) => setProducts(r.data));
    } catch (e) {
      setMessage(e.response?.data?.message || "Checkout failed");
    } finally {
      setBusy(false);
    }
  }
  return (
    <>
      <div className="page-heading">
        <div>
          <span className="eyebrow">CHECKOUT TERMINAL</span>
          <h1>Point of sale</h1>
          <p>Find products, build a cart and complete a sale.</p>
        </div>
        <div className="live-chip">
          <span className="status-dot" /> Ready to sell
        </div>
      </div>
      {message && (
        <div
          className={`notice ${message.startsWith("Sale completed") ? "success" : ""}`}
        >
          {message}
        </div>
      )}
      <div className="pos-layout">
        <section className="panel catalog-panel">
          <div className="panel-head">
            <div>
              <h3>Product catalogue</h3>
              <p>{filtered.length} items available</p>
            </div>
          </div>
          <div className="searchbox pos-search">
            <Search size={18} />
            <input
              placeholder="Search products or scan barcode…"
              value={q}
              onChange={(e) => setQ(e.target.value)}
            />
          </div>
          <div className="product-grid">
            {filtered.map((p) => (
              <button
                className="product-card"
                key={p._id}
                onClick={() => add(p)}
              >
                <span className="product-card-icon">
                  <Package size={21} />
                </span>
                <span className="product-card-name">{p.name}</span>
                <span className="product-card-sku">
                  {p.sku} · {p.stock} left
                </span>
                <span className="product-card-bottom">
                  <b>{money(p.price)}</b>
                  <span>
                    <Plus size={16} />
                  </span>
                </span>
              </button>
            ))}
          </div>
          {!filtered.length && (
            <Empty
              title="No matching products"
              text="Try another product name or SKU."
            />
          )}
        </section>
        <section className="panel cart-panel">
          <div className="panel-head">
            <div>
              <h3>Current order</h3>
              <p>{cart.reduce((s, i) => s + i.quantity, 0)} items in cart</p>
            </div>
            <button
              className="icon-btn"
              title="Clear cart"
              onClick={() => setCart([])}
            >
              <Trash2 size={17} />
            </button>
          </div>
          <div className="cart-items">
            {cart.map((i) => (
              <div className="cart-item" key={i._id}>
                <span className="cart-thumb">
                  <Package size={17} />
                </span>
                <div className="cart-item-main">
                  <b>{i.name}</b>
                  <small>{money(i.price)} each</small>
                  <div className="qty-control">
                    <button onClick={() => qty(i._id, i.quantity - 1)}>
                      <Minus size={13} />
                    </button>
                    <span>{i.quantity}</span>
                    <button onClick={() => qty(i._id, i.quantity + 1)}>
                      <Plus size={13} />
                    </button>
                  </div>
                </div>
                <b className="cart-line-total">{money(i.price * i.quantity)}</b>
                <button
                  className="remove-item"
                  onClick={() =>
                    setCart((old) => old.filter((x) => x._id !== i._id))
                  }
                >
                  <X size={15} />
                </button>
              </div>
            ))}
            {!cart.length && (
              <div className="cart-empty">
                <span>
                  <ShoppingCart size={25} />
                </span>
                <b>Your cart is empty</b>
                <p>Select a product to add it to this order.</p>
              </div>
            )}
          </div>
          <div className="checkout-fields">
            <Field label="Customer name (optional)">
              <input
                placeholder="Walk-in customer"
                value={customer}
                onChange={(e) => setCustomer(e.target.value)}
              />
            </Field>
            <div className="inline-fields">
              <Field label="Discount (₹)">
                <input
                  type="number"
                  min="0"
                  max={subtotal}
                  value={discount}
                  onChange={(e) => setDiscount(e.target.value)}
                />
              </Field>
              <Field label="Tax (₹)">
                <input
                  type="number"
                  min="0"
                  value={tax}
                  onChange={(e) => setTax(e.target.value)}
                />
              </Field>
            </div>
            <Field label="Payment method">
              <select
                value={payment}
                onChange={(e) => setPayment(e.target.value)}
              >
                <option value="cash">Cash</option>
                <option value="card">Card</option>
                <option value="upi">UPI</option>
              </select>
            </Field>
            <div className="totals">
              <div>
                <span>Subtotal</span>
                <b>{money(subtotal)}</b>
              </div>
              <div>
                <span>Discount</span>
                <b>− {money(discount)}</b>
              </div>
              <div>
                <span>Tax</span>
                <b>{money(tax)}</b>
              </div>
              <div className="grand-total">
                <span>Total due</span>
                <strong>{money(total)}</strong>
              </div>
            </div>
            <Field label="Amount received (₹)">
              <input
                type="number"
                min={total}
                step="0.01"
                placeholder={total.toFixed(2)}
                value={paid}
                onChange={(e) => setPaid(e.target.value)}
              />
            </Field>
            <button
              className="primary full checkout-btn"
              disabled={
                !cart.length ||
                busy ||
                total < 0 ||
                Number(paid || total) < total
              }
              onClick={checkout}
            >
              {busy ? (
                "Processing…"
              ) : (
                <>
                  Complete sale <ChevronRight size={17} />
                </>
              )}
            </button>
            <p className="checkout-hint">
              Stock is updated automatically after a successful sale.
            </p>
          </div>
        </section>
      </div>
    </>
  );
}
function Sales() {
  const [items, setItems] = useState([]),
    [q, setQ] = useState(""),
    [selected, setSelected] = useState(null);
  const load = () =>
    api.get("/sales", { params: { q } }).then((r) => setItems(r.data));
  useEffect(() => {
    load();
  }, [q]);
  return (
    <>
      <div className="page-heading">
        <div>
          <span className="eyebrow">TRANSACTION RECORDS</span>
          <h1>Sales history</h1>
          <p>Review completed orders and payment details.</p>
        </div>
        <button className="secondary" onClick={load}>
          <RefreshCw size={16} /> Refresh
        </button>
      </div>
      <section className="panel">
        <div className="toolbar">
          <div className="searchbox">
            <Search size={18} />
            <input
              placeholder="Search receipt number…"
              value={q}
              onChange={(e) => setQ(e.target.value)}
            />
          </div>
          <span className="result-count">{items.length} transactions</span>
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>RECEIPT</th>
                <th>DATE & TIME</th>
                <th>ITEMS</th>
                <th>CASHIER</th>
                <th>PAYMENT</th>
                <th className="right">TOTAL</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {items.map((s) => (
                <tr key={s._id}>
                  <td className="mono">{s.receiptNumber}</td>
                  <td>{date(s.createdAt)}</td>
                  <td>{s.items.reduce((n, i) => n + i.quantity, 0)}</td>
                  <td>{s.cashier?.name || "—"}</td>
                  <td>
                    <span className="pill">{s.paymentMethod}</span>
                  </td>
                  <td className="right strong">{money(s.total)}</td>
                  <td>
                    <button className="tiny-btn" onClick={() => setSelected(s)}>
                      Details
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {!items.length && (
            <Empty
              title="No transactions yet"
              text="Completed sales will show up here."
            />
          )}
        </div>
      </section>
      {selected && (
        <Modal title="Sale details" close={() => setSelected(null)}>
          <div className="receipt-head">
            <span className="eyebrow">RECEIPT</span>
            <h2>{selected.receiptNumber}</h2>
            <p>{date(selected.createdAt)}</p>
          </div>
          <div className="receipt-items">
            {selected.items.map((i, n) => (
              <div key={n}>
                <span>
                  {i.name} <small>× {i.quantity}</small>
                </span>
                <b>{money(i.total)}</b>
              </div>
            ))}
          </div>
          <div className="totals receipt-totals">
            <div>
              <span>Subtotal</span>
              <b>{money(selected.subtotal)}</b>
            </div>
            <div>
              <span>Discount</span>
              <b>− {money(selected.discount)}</b>
            </div>
            <div>
              <span>Tax</span>
              <b>{money(selected.tax)}</b>
            </div>
            <div className="grand-total">
              <span>Total</span>
              <strong>{money(selected.total)}</strong>
            </div>
            <div>
              <span>Paid ({selected.paymentMethod})</span>
              <b>{money(selected.amountPaid)}</b>
            </div>
            <div>
              <span>Change</span>
              <b>{money(selected.change)}</b>
            </div>
          </div>
          <button className="secondary full" onClick={() => window.print()}>
            Print receipt
          </button>
        </Modal>
      )}
    </>
  );
}
function Protected({ children }) {
  const { user, loading } = useAuth();
  if (loading) return <div className="loading">Loading…</div>;
  return user ? <Shell>{children}</Shell> : <Navigate to="/login" replace />;
}
export default function App() {
  const { user } = useAuth();
  return (
    <Routes>
      <Route
        path="/login"
        element={user ? <Navigate to="/" replace /> : <Login />}
      />
      <Route
        path="/"
        element={
          <Protected>
            <Dashboard />
          </Protected>
        }
      />
      <Route
        path="/pos"
        element={
          <Protected>
            <POS />
          </Protected>
        }
      />
      <Route
        path="/products"
        element={
          <Protected>
            <Products />
          </Protected>
        }
      />
      <Route
        path="/sales"
        element={
          <Protected>
            <Sales />
          </Protected>
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
