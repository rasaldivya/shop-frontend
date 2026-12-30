import { useEffect, useState } from "react";
import axios from "axios";
import Crud from "./Crud";
import Billing from "./Billing";
export const api = axios.create({ baseURL: "/api" });
export const rs = (n) =>
  "₹" + Number(n || 0).toLocaleString("en-IN", { minimumFractionDigits: 2 });
export const fail = (e) =>
  alert(e.response?.data?.message || "Could not reach the server");
export function useData(url, start = []) {
  const [data, set] = useState(start);
  const load = () =>
    api
      .get(url)
      .then((r) => set(r.data))
      .catch(fail);
  useEffect(() => {
    load();
  }, [url]);
  return [data, load, set];
}
function Dashboard() {
  const [d] = useData("/dashboard", { lowStock: [] });
  return (
    <>
      <div className="stats">
        <div className="card hero">
          <span>Today’s sales</span>
          <b>{rs(d.revenue)}</b>
        </div>
        <div className="card">
          <span>Bills today</span>
          <b>{d.bills ?? 0}</b>
        </div>
        <div className="card">
          <span>Products</span>
          <b>{d.products ?? 0}</b>
        </div>
      </div>
      <div className="card">
        <h3>Low stock</h3>
        {d.lowStock.length === 0 ? (
          <p>All products are well stocked.</p>
        ) : (
          d.lowStock.map((p) => (
            <p key={p.id} className="row">
              {p.name}
              <em>{p.stock} left</em>
            </p>
          ))
        )}
      </div>
    </>
  );
}
// function Invoices() {
//   const [list, load] = useData("/invoices");
//   const [shop] = useData("/settings", {});
//   const [open, setOpen] = useState(null);
//   const cancel = (id) =>
//     confirm("Cancel this invoice and return the stock?") &&
//     api
//       .post(`/invoices/${id}/cancel`)
//       .then(() => {
//         setOpen(null);
//         load();
//       })
//       .catch(fail);
//   return (
//     <>
//       <div className="card scroll">
//         <table>
//           <thead>
//             <tr>
//               <th>Invoice</th>
//               <th>Date</th>
//               <th>Customer</th>
//               <th>Total</th>
//               <th>Status</th>
//               <th />
//             </tr>
//           </thead>
//           <tbody>
//             {list.map((i) => (
//               <tr key={i.id}>
//                 <td>{i.invoiceNo}</td>
//                 <td>{new Date(i.createdAt).toLocaleString("en-IN")}</td>
//                 <td>{i.customerName || "Walk-in"}</td>
//                 <td>{rs(i.grandTotal)}</td>
//                 <td>{i.status}</td>
//                 <td>
//                   <button onClick={() => setOpen(i)}>View</button>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//       {open && (
//         <div className="card print">
//           <h2>{shop.shopName}</h2>
//           <p>
//             {shop.address} | GSTIN: {shop.gstin}
//           </p>
//           <p>
//             <b>{open.invoiceNo}</b> {open.status} |{" "}
//             {new Date(open.createdAt).toLocaleString("en-IN")} |{" "}
//             {open.customerName} {open.customerMobile}
//           </p>
//           <table>
//             <thead>
//               <tr>
//                 <th>Item</th>
//                 <th>Qty</th>
//                 <th>Rate</th>
//                 <th>Discount</th>
//                 <th>GST %</th>
//                 <th>Amount</th>
//               </tr>
//             </thead>
//             <tbody>
//               {open.items.map((t) => (
//                 <tr key={t.id}>
//                   <td>{t.productName}</td>
//                   <td>{t.quantity}</td>
//                   <td>{rs(t.price)}</td>
//                   <td>{rs(t.discount)}</td>
//                   <td>{t.gstRate}</td>
//                   <td>{rs(t.total)}</td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//           <p>
//             Taxable {rs(open.taxable)} | CGST {rs(open.cgst)} | SGST{" "}
//             {rs(open.sgst)} | IGST {rs(open.igst)}
//           </p>
//           <h3>Total {rs(open.grandTotal)}</h3>
//           <div className="noprint">
//             <button className="primary" onClick={() => print()}>
//               Print
//             </button>{" "}
//             {open.status === "COMPLETED" && (
//               <button onClick={() => cancel(open.id)}>Cancel invoice</button>
//             )}
//           </div>
//         </div>
//       )}
//     </>
//   );
// }


function Invoices() {
  const [list, load] = useData("/invoices");
  const [shop] = useData("/settings", {});
  const [open, setOpen] = useState(null);

  const cancel = (id) =>
    confirm("Cancel this invoice and return the stock?") &&
    api
      .post(`/invoices/${id}/cancel`)
      .then(() => {
        setOpen(null);
        load();
      })
      .catch(fail);

  return (
    <>
      <div className="card scroll">
        <table>
          <thead>
            <tr>
              <th>Invoice</th>
              <th>Date</th>
              <th>Customer</th>
              <th>Total</th>
              <th>Status</th>
              <th />
            </tr>
          </thead>

          <tbody>
            {list.map((i) => (
              <tr key={i.id}>
                <td>{i.invoiceNo}</td>
                <td>{new Date(i.createdAt).toLocaleString("en-IN")}</td>
                <td>{i.customerName || "Walk-in"}</td>
                <td>{rs(i.grandTotal)}</td>
                <td>{i.status}</td>
                <td>
                  <button
                    type="button"
                    onClick={() => setOpen(i)}
                  >
                    View
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* INVOICE POPUP */}
      {open && (
        <div
          className="invoice-modal-overlay"
          onClick={() => setOpen(null)}
        >
          <div
            className="invoice-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="invoice-modal-header noprint">
              <h3>Invoice Details</h3>

              <button
                type="button"
                className="billing-close-btn"
                onClick={() => setOpen(null)}
              >
                ✕
              </button>
            </div>

            <div className="print invoice-print">
              <h2>{shop.shopName}</h2>

              <p>
                {shop.address} | GSTIN: {shop.gstin}
              </p>

              <hr />

              <p>
                <b>Invoice:</b> {open.invoiceNo}
              </p>

              <p>
                <b>Status:</b> {open.status}
              </p>

              <p>
                <b>Date:</b>{" "}
                {new Date(open.createdAt).toLocaleString("en-IN")}
              </p>

              <p>
                <b>Customer:</b> {open.customerName || "Walk-in"}
              </p>

              <p>
                <b>Mobile:</b> {open.customerMobile || "-"}
              </p>

              <div className="scroll">
                <table>
                  <thead>
                    <tr>
                      <th>Item</th>
                      <th>Qty</th>
                      <th>Rate</th>
                      <th>Discount</th>
                      <th>GST %</th>
                      <th>Amount</th>
                    </tr>
                  </thead>

                  <tbody>
                    {open.items.map((t) => (
                      <tr key={t.id}>
                        <td>{t.productName}</td>
                        <td>{t.quantity}</td>
                        <td>{rs(t.price)}</td>
                        <td>{rs(t.discount)}</td>
                        <td>{t.gstRate}</td>
                        <td>{rs(t.total)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="invoice-summary">
                <p>Taxable: {rs(open.taxable)}</p>
                <p>CGST: {rs(open.cgst)}</p>
                <p>SGST: {rs(open.sgst)}</p>
                <p>IGST: {rs(open.igst)}</p>
                <h3>Total: {rs(open.grandTotal)}</h3>
              </div>
            </div>

            <div className="invoice-modal-actions noprint">
              <button
                type="button"
                className="primary"
                onClick={() => window.print()}
              >
                Print Invoice
              </button>

              {open.status === "COMPLETED" && (
                <button
                  type="button"
                  onClick={() => cancel(open.id)}
                >
                  Cancel Invoice
                </button>
              )}

              <button
                type="button"
                onClick={() => setOpen(null)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function Settings() {
  const [s, , set] = useData("/settings", {});
  const save = (e) => {
    e.preventDefault();
    api
      .put("/settings", s)
      .then(() => alert("Settings saved"))
      .catch(fail);
  };
  return (
    <form className="card form" onSubmit={save}>
      {[
        ["shopName", "Shop name"],
        ["address", "Address"],
        ["gstin", "GSTIN"],
        ["stateCode", "State code"],
        ["invoicePrefix", "Invoice prefix"],
      ].map(([k, l]) => (
        <label key={k}>
          {l}
          <input
            required={k !== "gstin"}
            value={s[k] || ""}
            onChange={(e) => set({ ...s, [k]: e.target.value })}
          />
        </label>
      ))}
      <button className="primary">Save settings</button>
    </form>
  );
}
const contact = [
  ["name", "Name"],
  ["mobile", "Mobile"],
  ["address", "Address"],
  ["gstin", "GSTIN"],
];
const pages = {
  Dashboard: <Dashboard />,
  Billing: <Billing />,
  Products: (
    <Crud
      key="p"
      url="/products"
      stock
      fields={[
        ["sku", "Code"],
        ["name", "Name"],
        ["brand", "Brand"],
        ["model", "Model"],
        ["categoryId", "Category", "category"],
        ["purchasePrice", "Buy price", "number"],
        ["sellingPrice", "Sell price (before GST)", "number"],
        ["gstRate", "GST %", "number"],
        ["stock", "Stock", "number"],
        ["lowStockLevel", "Low stock at", "number"],
      ]}
    />
  ),
  Categories: <Crud key="c" url="/categories" fields={[["name", "Name"]]} />,
  Customers: (
    <Crud
      key="u"
      url="/customers"
      fields={[...contact, ["stateCode", "State code"]]}
    />
  ),
  Suppliers: <Crud key="s" url="/suppliers" fields={contact} />,
  Invoices: <Invoices />,
  Settings: <Settings />,
};
export default function App() {
  const [page, setPage] = useState("Dashboard");
  return (
    <div className="app">
      <nav>
        <h1>Shop Manager</h1>
        {Object.keys(pages).map((p) => (
          <button
            key={p}
            className={p === page ? "on" : ""}
            onClick={() => setPage(p)}
          >
            {p}
          </button>
        ))}
      </nav>
      <main>
        <h2 className="noprint">{page}</h2>
        {pages[page]}
      </main>
    </div>
  );
}
