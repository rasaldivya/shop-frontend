import { useState } from "react";
import { api, rs, fail, useData } from "./App";
export default function Billing() {
  const [products, load] = useData("/products");
  const [cart, setCart] = useState([]);
  const [c, setC] = useState({ paymentMode: "CASH" });
  const [q, setQ] = useState("");
  const add = (p) =>
    setCart((x) =>
      x.some((i) => i.id === p.id)
        ? x.map((i) =>
            i.id === p.id ? { ...i, qty: Math.min(i.qty + 1, p.stock) } : i,
          )
        : [...x, { ...p, qty: 1, discount: 0 }],
    );
  const edit = (id, k, v) =>
    setCart(cart.map((i) => (i.id === id ? { ...i, [k]: Number(v) } : i)));
  const total = cart.reduce(
    (s, i) => s + (i.sellingPrice * i.qty - i.discount) * (1 + i.gstRate / 100),
    0,
  );
  const sell = () =>
    api
      .post("/sales", {
        ...c,
        items: cart.map((i) => ({
          productId: i.id,
          quantity: i.qty,
          discount: i.discount,
        })),
      })
      .then((r) => {
        alert(`Saved ${r.data.invoiceNo}. Open Invoices to print it.`);
        setCart([]);
        setC({ paymentMode: "CASH" });
        load();
      })
      .catch(fail);
  return (
    <div className="bill">
      <section>
        <input
          className="search"
          placeholder="Search product, brand or code"
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
        <div className="grid">
          {products
            .filter(
              (p) =>
                p.active &&
                `${p.name} ${p.brand} ${p.sku}`
                  .toLowerCase()
                  .includes(q.toLowerCase()),
            )
            .map((p) => (
              <button
                key={p.id}
                className="card item"
                disabled={p.stock < 1}
                onClick={() => add(p)}
              >
                <b>{p.name}</b>
                <span>{rs(p.sellingPrice)}</span>
                <small>{p.stock} in stock</small>
              </button>
            ))}
        </div>
      </section>
      <aside className="card">
        <h3>Current bill</h3>
        {cart.map((i) => (
          <div key={i.id} className="line">
            <b>{i.name}</b>
            <label>
              Qty
              <input
                type="number"
                min="1"
                max={i.stock}
                value={i.qty}
                onChange={(e) => edit(i.id, "qty", e.target.value)}
              />
            </label>
            <label>
              Discount ₹
              <input
                type="number"
                min="0"
                value={i.discount}
                onChange={(e) => edit(i.id, "discount", e.target.value)}
              />
            </label>
            <button onClick={() => setCart(cart.filter((x) => x.id !== i.id))}>
              Remove
            </button>
          </div>
        ))}
        {[
          ["customerName", "Customer name"],
          ["customerMobile", "Mobile"],
          ["stateCode", "State code (blank = same state)"],
        ].map(([k, l]) => (
          <label key={k}>
            {l}
            <input
              value={c[k] || ""}
              onChange={(e) => setC({ ...c, [k]: e.target.value })}
            />
          </label>
        ))}
        <label>
          Payment
          <select
            value={c.paymentMode}
            onChange={(e) => setC({ ...c, paymentMode: e.target.value })}
          >
            <option>CASH</option>
            <option>UPI</option>
            <option>CARD</option>
          </select>
        </label>
        <h2>{rs(total)}</h2>
        <button className="primary" disabled={!cart.length} onClick={sell}>
          Save bill
        </button>
      </aside>
    </div>
  );
}
