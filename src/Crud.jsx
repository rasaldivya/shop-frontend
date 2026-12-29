import { useState } from "react";
import { api, fail, useData } from "./App";
export default function Crud({ url, fields, stock }) {
  const [rows, load] = useData(url);
  const [cats] = useData("/categories");
  const [form, setForm] = useState({});
  const [q, setQ] = useState("");
  const done = () => {
    setForm({});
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
  return (
    <>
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
                  ["name", "sku", "mobile", "sellingPrice", "gstRate"].includes(
                    k,
                  ) && !(url === "/suppliers" && k === "mobile")
                }
                disabled={k === "stock" && !!form.id}
                value={form[k] ?? ""}
                onChange={(e) => setForm({ ...form, [k]: e.target.value })}
              />
            )}
          </label>
        ))}
        <button className="primary">{form.id ? "Save changes" : "Add"}</button>
        {form.id && (
          <button type="button" onClick={() => setForm({})}>
            Discard
          </button>
        )}
      </form>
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
                  JSON.stringify(r).toLowerCase().includes(q.toLowerCase()),
              )
              .map((r) => (
                <tr key={r.id}>
                  {fields.map((f) => (
                    <td key={f[0]}>{show(r, f)}</td>
                  ))}
                  <td>
                    <button onClick={() => setForm(r)}>Edit</button>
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
