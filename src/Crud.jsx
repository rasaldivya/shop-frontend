// import { useState } from "react";
// import { api, fail, useData } from "./App";
// export default function Crud({ url, fields, stock }) {
//   const [rows, load] = useData(url);
//   const [cats] = useData("/categories");
//   const [form, setForm] = useState({});
//   const [q, setQ] = useState("");
//   const done = () => {
//     setForm({});
//     load();
//   };
//   const save = (e) => {
//     e.preventDefault();
//     (form.id ? api.put(`${url}/${form.id}`, form) : api.post(url, form))
//       .then(done)
//       .catch(fail);
//   };
//   const addStock = (r) => {
//     const n = prompt(`Units received for ${r.name}`);
//     if (n)
//       api
//         .post(`/products/${r.id}/stock-in?quantity=${n}`)
//         .then(load)
//         .catch(fail);
//   };
//   const show = (r, [k, , t]) =>
//     t === "category" ? cats.find((c) => c.id === r[k])?.name : r[k];
//   return (
//     <>
//       <form className="card form" onSubmit={save}>
//         {fields.map(([k, l, t]) => (
//           <label key={k}>
//             {l}
//             {t === "category" ? (
//               <select
//                 value={form[k] || ""}
//                 onChange={(e) =>
//                   setForm({ ...form, [k]: Number(e.target.value) || null })
//                 }
//               >
//                 <option value="">Select</option>
//                 {cats
//                   .filter((c) => c.active)
//                   .map((c) => (
//                     <option key={c.id} value={c.id}>
//                       {c.name}
//                     </option>
//                   ))}
//               </select>
//             ) : (
//               <input
//                 type={t || "text"}
//                 step="any"
//                 min="0"
//                 required={
//                   ["name", "sku", "mobile", "sellingPrice", "gstRate"].includes(
//                     k,
//                   ) && !(url === "/suppliers" && k === "mobile")
//                 }
//                 disabled={k === "stock" && !!form.id}
//                 value={form[k] ?? ""}
//                 onChange={(e) => setForm({ ...form, [k]: e.target.value })}
//               />
//             )}
//           </label>
//         ))}
//         <button className="primary">{form.id ? "Save changes" : "Add"}</button>
//         {form.id && (
//           <button type="button" onClick={() => setForm({})}>
//             Discard
//           </button>
//         )}
//       </form>
//       <input
//         className="search"
//         placeholder="Search"
//         value={q}
//         onChange={(e) => setQ(e.target.value)}
//       />
//       <div className="card scroll">
//         <table>
//           <thead>
//             <tr>
//               {fields.map((f) => (
//                 <th key={f[0]}>{f[1]}</th>
//               ))}
//               <th />
//             </tr>
//           </thead>
//           <tbody>
//             {rows
//               .filter(
//                 (r) =>
//                   r.active !== false &&
//                   JSON.stringify(r).toLowerCase().includes(q.toLowerCase()),
//               )
//               .map((r) => (
//                 <tr key={r.id}>
//                   {fields.map((f) => (
//                     <td key={f[0]}>{show(r, f)}</td>
//                   ))}
//                   <td>
//                     <button onClick={() => setForm(r)}>Edit</button>
//                     {stock && (
//                       <button onClick={() => addStock(r)}>Stock in</button>
//                     )}
//                     <button
//                       onClick={() =>
//                         confirm("Remove this record?") &&
//                         api.delete(`${url}/${r.id}`).then(done).catch(fail)
//                       }
//                     >
//                       Remove
//                     </button>
//                   </td>
//                 </tr>
//               ))}
//           </tbody>
//         </table>
//       </div>
//     </>
//   );
// }









import { useState } from "react";
import { api, fail, useData } from "./App";

export default function Crud({ url, fields, stock }) {
  const [rows, load] = useData(url);
  const [cats] = useData("/categories");
  const [form, setForm] = useState({});
  const [q, setQ] = useState("");
  const [showPopup, setShowPopup] = useState(false);

  const isProduct = url === "/products";

  const done = () => {
    setForm({});
    setShowPopup(false);
    load();
  };

  const save = (e) => {
    e.preventDefault();
    (form.id ? api.put(`${url}/${form.id}`, form) : api.post(url, form))
      .then(done)
      .catch(fail);
  };

  const addStock = (r) => {
    const n = prompt(`Units received for ${r.name}`);
    if (n)
      api
        .post(`/products/${r.id}/stock-in?quantity=${n}`)
        .then(load)
        .catch(fail);
  };

  const show = (r, [k, , t]) =>
    t === "category" ? cats.find((c) => c.id === r[k])?.name : r[k];

  const openAdd = () => {
    setForm({});
    setShowPopup(true);
  };

  const openEdit = (r) => {
    setForm(r);
    setShowPopup(true);
  };

  return (
    <>
      {/* Products heading and Add Product button */}
      {isProduct && (
        <div className="products-header">
          <h3>Products</h3>
          <button className="primary" onClick={openAdd}>
          Add Product
          </button>
        </div>
      )}

      {/* Existing form for other pages */}
      {!isProduct && (
        <form className="card form" onSubmit={save}>
          {fields.map(([k, l, t]) => (
            <label key={k}>
              {l}
              {t === "category" ? (
                <select
                  value={form[k] || ""}
                  onChange={(e) =>
                    setForm({ ...form, [k]: Number(e.target.value) || null })
                  }
                >
                  <option value="">Select</option>
                  {cats
                    .filter((c) => c.active)
                    .map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                </select>
              ) : (
                <input
                  type={t || "text"}
                  step="any"
                  min="0"
                  required={
                    ["name", "sku", "mobile", "sellingPrice", "gstRate"].includes(k) &&
                    !(url === "/suppliers" && k === "mobile")
                  }
                  disabled={k === "stock" && !!form.id}
                  value={form[k] ?? ""}
                  onChange={(e) => setForm({ ...form, [k]: e.target.value })}
                />
              )}
            </label>
          ))}
          <button className="primary">
            {form.id ? "Save changes" : "Add"}
          </button>
          {form.id && (
            <button type="button" onClick={() => setForm({})}>
              Discard
            </button>
          )}
        </form>
      )}

      {/* Product popup with the same form */}
      {isProduct && showPopup && (
        <div className="product-modal-overlay">
          <div className="product-modal">
            <div className="product-modal-header">
              <h3>{form.id ? "Edit Product" : "Add Product"}</h3>
              <button
                type="button"
                onClick={() => {
                  setShowPopup(false);
                  setForm({});
                }}
              >
                ✕
              </button>
            </div>

            <form className="form product-popup-form" onSubmit={save}>
              {fields.map(([k, l, t]) => (
                <label key={k}>
                  {l}
                  {t === "category" ? (
                    <select
                      value={form[k] || ""}
                      onChange={(e) =>
                        setForm({ ...form, [k]: Number(e.target.value) || null })
                      }
                    >
                      <option value="">Select</option>
                      {cats
                        .filter((c) => c.active)
                        .map((c) => (
                          <option key={c.id} value={c.id}>
                            {c.name}
                          </option>
                        ))}
                    </select>
                  ) : (
                    <input
                      type={t || "text"}
                      step="any"
                      min="0"
                      required={["name", "sku", "sellingPrice", "gstRate"].includes(k)}
                      disabled={k === "stock" && !!form.id}
                      value={form[k] ?? ""}
                      onChange={(e) =>
                        setForm({ ...form, [k]: e.target.value })
                      }
                    />
                  )}
                </label>
              ))}

              <div className="product-popup-actions">
                <button
                  type="button"
                  onClick={() => {
                    setShowPopup(false);
                    setForm({});
                  }}
                >
                  Cancel
                </button>
                <button className="primary" type="submit">
                  {form.id ? "Save changes" : "Add Product"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <input
        className="search"
        placeholder="Search"
        value={q}
        onChange={(e) => setQ(e.target.value)}
      />

      <div className="card scroll">
        <table>
          <thead>
            <tr>
              {fields.map((f) => (
                <th key={f[0]}>{f[1]}</th>
              ))}
              <th />
            </tr>
          </thead>
          <tbody>
            {rows
              .filter(
                (r) =>
                  r.active !== false &&
                  JSON.stringify(r).toLowerCase().includes(q.toLowerCase())
              )
              .map((r) => (
                <tr key={r.id}>
                  {fields.map((f) => (
                    <td key={f[0]}>{show(r, f)}</td>
                  ))}
                  <td>
                    <button onClick={() => isProduct ? openEdit(r) : setForm(r)}>
                      Edit
                    </button>
                    {stock && (
                      <button onClick={() => addStock(r)}>Stock in</button>
                    )}
                    <button
                      onClick={() =>
                        confirm("Remove this record?") &&
                        api.delete(`${url}/${r.id}`).then(done).catch(fail)
                      }
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
