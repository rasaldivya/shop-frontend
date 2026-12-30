// // // import { useState } from "react";
// // // import { api, rs, fail, useData } from "./App";
// // // export default function Billing() {
// // //   const [products, load] = useData("/products");
  
// // //   const [cart, setCart] = useState([]);
// // //   const [c, setC] = useState({ paymentMode: "CASH" });
// // //   const [q, setQ] = useState("");
// // //   const add = (p) =>
// // //     setCart((x) =>
// // //       x.some((i) => i.id === p.id)
// // //         ? x.map((i) =>
// // //             i.id === p.id ? { ...i, qty: Math.min(i.qty + 1, p.stock) } : i,
// // //           )
// // //         : [...x, { ...p, qty: 1, discount: 0 }],
// // //     );
// // //   const edit = (id, k, v) =>
// // //     setCart(cart.map((i) => (i.id === id ? { ...i, [k]: Number(v) } : i)));
// // //   const total = cart.reduce(
// // //     (s, i) => s + (i.sellingPrice * i.qty - i.discount) * (1 + i.gstRate / 100),
// // //     0,
// // //   );
// // //   const sell = () =>
// // //     api
// // //       .post("/sales", {
// // //         ...c,
// // //         items: cart.map((i) => ({
// // //           productId: i.id,
// // //           quantity: i.qty,
// // //           discount: i.discount,
// // //         })),
// // //       })
// // //       .then((r) => {
// // //         alert(`Saved ${r.data.invoiceNo}. Open Invoices to print it.`);
// // //         setCart([]);
// // //         setC({ paymentMode: "CASH" });
// // //         load();
// // //       })
// // //       .catch(fail);

// // //   return (
// // //     <div className="bill">
// // //       <section>
// // //         <input
// // //           className="search"
// // //           placeholder="Search product, brand or code"
// // //           value={q}
// // //           onChange={(e) => setQ(e.target.value)}
// // //         />
// // //         <div className="grid">
// // //           {products
// // //             .filter(
// // //               (p) =>
// // //                 p.active &&
// // //                 `${p.name} ${p.brand} ${p.sku}`
// // //                   .toLowerCase()
// // //                   .includes(q.toLowerCase()),
// // //             )
// // //             .map((p) => (
// // //               <button
// // //                 key={p.id}
// // //                 className="card item"
// // //                 disabled={p.stock < 1}
// // //                 onClick={() => add(p)}
// // //               >
// // //                 <b>{p.name}</b>
// // //                 <span>{rs(p.sellingPrice)}</span>
// // //                 <small>{p.stock} in stock</small>
// // //               </button>
// // //             ))}
// // //         </div>
// // //       </section>
// // //       <aside className="card">
// // //         <h3>Current bill</h3>
// // //         {cart.map((i) => (
// // //           <div key={i.id} className="line">
// // //             <b>{i.name}</b>
// // //             <label>
// // //               Qty
// // //               <input
// // //                 type="number"
// // //                 min="1"
// // //                 max={i.stock}
// // //                 value={i.qty}
// // //                 onChange={(e) => edit(i.id, "qty", e.target.value)}
// // //               />
// // //             </label>
// // //             <label>
// // //               Discount ₹
// // //               <input
// // //                 type="number"
// // //                 min="0"
// // //                 value={i.discount}
// // //                 onChange={(e) => edit(i.id, "discount", e.target.value)}
// // //               />
// // //             </label>
// // //             <button onClick={() => setCart(cart.filter((x) => x.id !== i.id))}>
// // //               Remove
// // //             </button>
// // //           </div>
// // //         ))}
// // //         {[
// // //           ["customerName", "Customer name"],
// // //           ["customerMobile", "Mobile"],
// // //           ["stateCode", "State code (blank = same state)"],
// // //         ].map(([k, l]) => (
// // //           <label key={k}>
// // //             {l}
// // //             <input
// // //               value={c[k] || ""}
// // //               onChange={(e) => setC({ ...c, [k]: e.target.value })}
// // //             />
// // //           </label>
// // //         ))}
// // //         <label>
// // //           Payment
// // //           <select
// // //             value={c.paymentMode}
// // //             onChange={(e) => setC({ ...c, paymentMode: e.target.value })}
// // //           >
// // //             <option>CASH</option>
// // //             <option>UPI</option>
// // //             <option>CARD</option>
// // //           </select>
// // //         </label>
// // //         <h2>{rs(total)}</h2>
// // //         <button className="primary" disabled={!cart.length} onClick={sell}>
// // //           Save bill
// // //         </button>
// // //       </aside>
// // //     </div>
// // //   );
// // // }












// // import { useState } from "react";
// // import { api, rs, fail, useData } from "./App";

// // export default function Billing() {
// //   const [products, load] = useData("/products");
// //   const [cart, setCart] = useState([]);
// //   const [c, setC] = useState({ paymentMode: "CASH" });
// //   const [q, setQ] = useState("");
// //   const [showPopup, setShowPopup] = useState(false);

// //   const add = (p) =>
// //     setCart((x) =>
// //       x.some((i) => i.id === p.id)
// //         ? x.map((i) =>
// //             i.id === p.id ? { ...i, qty: Math.min(i.qty + 1, p.stock) } : i,
// //           )
// //         : [...x, { ...p, qty: 1, discount: 0 }],
// //     );

// //   const edit = (id, k, v) =>
// //     setCart(cart.map((i) => (i.id === id ? { ...i, [k]: Number(v) } : i)));

// //   const total = cart.reduce(
// //     (s, i) =>
// //       s + (i.sellingPrice * i.qty - i.discount) * (1 + i.gstRate / 100),
// //     0,
// //   );

// //   const sell = () =>
// //     api
// //       .post("/sales", {
// //         ...c,
// //         items: cart.map((i) => ({
// //           productId: i.id,
// //           quantity: i.qty,
// //           discount: i.discount,
// //         })),
// //       })
// //       .then((r) => {
// //         alert(`Saved ${r.data.invoiceNo}. Open Invoices to print it.`);
// //         setCart([]);
// //         setC({ paymentMode: "CASH" });
// //         setShowPopup(false);
// //         load();
// //       })
// //       .catch(fail);

// //   // Existing billing form
// //   const billingForm = (
// //     <aside className="card billing-form">
// //       <h3>Current bill</h3>

// //       {cart.map((i) => (
// //         <div key={i.id} className="line">
// //           <b>{i.name}</b>

// //           <label>
// //             Qty
// //             <input
// //               type="number"
// //               min="1"
// //               max={i.stock}
// //               value={i.qty}
// //               onChange={(e) => edit(i.id, "qty", e.target.value)}
// //             />
// //           </label>

// //           <label>
// //             Discount ₹
// //             <input
// //               type="number"
// //               min="0"
// //               value={i.discount}
// //               onChange={(e) => edit(i.id, "discount", e.target.value)}
// //             />
// //           </label>

// //           <button onClick={() => setCart(cart.filter((x) => x.id !== i.id))}>
// //             Remove
// //           </button>
// //         </div>
// //       ))}

// //       {[
// //         ["customerName", "Customer name"],
// //         ["customerMobile", "Mobile"],
// //         ["stateCode", "State code (blank = same state)"],
// //       ].map(([k, l]) => (
// //         <label key={k}>
// //           {l}
// //           <input
// //             value={c[k] || ""}
// //             onChange={(e) => setC({ ...c, [k]: e.target.value })}
// //           />
// //         </label>
// //       ))}

// //       <label>
// //         Payment
// //         <select
// //           value={c.paymentMode}
// //           onChange={(e) => setC({ ...c, paymentMode: e.target.value })}
// //         >
// //           <option>CASH</option>
// //           <option>UPI</option>
// //           <option>CARD</option>
// //         </select>
// //       </label>

// //       <h2>{rs(total)}</h2>

// //       <button className="primary" disabled={!cart.length} onClick={sell}>
// //         Print bill
// //       </button>
// //     </aside>
// //   );

// //   return (
// //     <div className="billing-page">

// //       {/* Billing heading and right side button */}
// //       <div className="billing-header">
// //         <h2>Billing</h2>

// //         <button
// //           className="primary"
// //           onClick={() => setShowPopup(true)}
// //         >
// //           Generate Bill
// //         </button>
// //       </div>

// //       {/* <div className="bill">
// //         <section>
// //           <input
// //             className="search"
// //             placeholder="Search product, brand or code"
// //             value={q}
// //             onChange={(e) => setQ(e.target.value)}
// //           />

// //           <div className="grid">
// //             {products
// //               .filter(
// //                 (p) =>
// //                   p.active &&
// //                   `${p.name} ${p.brand} ${p.sku}`
// //                     .toLowerCase()
// //                     .includes(q.toLowerCase()),
// //               )
// //               .map((p) => (
// //                 <button
// //                   key={p.id}
// //                   className="card item"
// //                   disabled={p.stock < 1}
// //                   onClick={() => add(p)}
// //                 >
// //                   <b>{p.name}</b>
// //                   <span>{rs(p.sellingPrice)}</span>
// //                   <small>{p.stock} in stock</small>
// //                 </button>
// //               ))}
// //           </div>
// //         </section>
// //       </div> */}


// //       <div className="bill">
// //   <section className="billing-products">
// //     <input
// //       className="search billing-search"
// //       placeholder="Search product, brand or code..."
// //       value={q}
// //       onChange={(e) => setQ(e.target.value)}
// //     />

// //     <div className="grid">
// //       {products
// //         .filter(
// //           (p) =>
// //             p.active &&
// //             `${p.name} ${p.brand} ${p.sku}`
// //               .toLowerCase()
// //               .includes(q.toLowerCase()),
// //         )
// //         .map((p) => (
// //           <button
// //             key={p.id}
// //             className="card item"
// //             disabled={p.stock < 1}
// //             onClick={() => add(p)}
// //           >
// //             <b>{p.name}</b>
// //             <span>{rs(p.sellingPrice)}</span>
// //             <small>{p.stock} in stock</small>
// //           </button>
// //         ))}
// //     </div>
// //   </section>
// // </div>

// //       {/* Billing form popup */}
// //       {/* {showPopup && (
// //         <div
// //           className="billing-modal-overlay"
// //           onClick={() => setShowPopup(false)}
// //         >
// //           <div
// //             className="billing-modal"
// //             onClick={(e) => e.stopPropagation()}
// //           >
// //             <div className="billing-modal-header">
// //               <h3>Generate Bill</h3>

// //               <button
// //                 type="button"
// //                 onClick={() => setShowPopup(false)}
// //               >
// //                 ✕
// //               </button>
// //             </div>

// //             {billingForm}
// //           </div>
// //         </div>
// //       )} */}
// //       {showPopup && (
// //   <div
// //     className="billing-modal-overlay"
// //     onClick={() => setShowPopup(false)}
// //   >
// //     <div
// //       className="billing-modal"
// //       onClick={(e) => e.stopPropagation()}
// //     >
// //       <div className="billing-modal-header">
// //         <div>
// //           <h3>Generate Bill</h3>
// //           <p>Review products and complete customer payment details.</p>
// //         </div>

// //         <button
// //           type="button"
// //           className="billing-close-btn"
// //           onClick={() => setShowPopup(false)}
// //         >
// //           ✕
// //         </button>
// //       </div>

// //       <div className="billing-modal-body">
// //         {billingForm}
// //       </div>
// //     </div>
// //   </div>
// // )}
// //     </div>
// //   );
// // }









// import { useState } from "react";
// import { api, rs, fail, useData } from "./App";

// export default function Billing() {
//   const [products, load] = useData("/products");
//   const [cart, setCart] = useState([]);
//   const [c, setC] = useState({ paymentMode: "CASH" });
//   const [q, setQ] = useState("");
//   const [showPopup, setShowPopup] = useState(false);

//   // Product add केल्यावर right-side bill panel open होईल
//   const add = (p) => {
//     setCart((items) =>
//       items.some((i) => i.id === p.id)
//         ? items.map((i) =>
//             i.id === p.id
//               ? { ...i, qty: Math.min(i.qty + 1, p.stock) }
//               : i
//           )
//         : [...items, { ...p, qty: 1, discount: 0 }]
//     );

//     setShowPopup(true);
//   };

//   const edit = (id, k, v) => {
//     setCart((items) =>
//       items.map((i) =>
//         i.id === id ? { ...i, [k]: Number(v) } : i
//       )
//     );
//   };

//   const total = cart.reduce(
//     (s, i) =>
//       s + (i.sellingPrice * i.qty - i.discount) * (1 + i.gstRate / 100),
//     0
//   );

//   const sell = () =>
//     api
//       .post("/sales", {
//         ...c,
//         items: cart.map((i) => ({
//           productId: i.id,
//           quantity: i.qty,
//           discount: i.discount,
//         })),
//       })
//       .then((r) => {
//         alert(`Saved ${r.data.invoiceNo}. Open Invoices to print it.`);
//         setCart([]);
//         setC({ paymentMode: "CASH" });
//         setShowPopup(false);
//         load();
//       })
//       .catch(fail);

//   // return (
// //     <div className="billing-page">
// //       <div className="billing-header">
// //         <h2>Billing</h2>

// //         <button
// //           type="button"
// //           className="primary"
// //           onClick={() => setShowPopup(true)}
// //         >
// //           Generate Bill
// //         </button>
// //       </div>

// //       <div className={`bill ${showPopup ? "split-view" : ""}`}>

// //         {/* LEFT SIDE - PRODUCTS */}
// //         <section className="billing-products">
// //           <input
// //             className="search billing-search"
// //             placeholder="Search product, brand or code..."
// //             value={q}
// //             onChange={(e) => setQ(e.target.value)}
// //           />

// //           <div className="grid">
// //             {products
// //               .filter(
// //                 (p) =>
// //                   p.active &&
// //                   `${p.name} ${p.brand} ${p.sku}`
// //                     .toLowerCase()
// //                     .includes(q.toLowerCase())
// //               )
// //               .map((p) => (
// //                 <button
// //                   key={p.id}
// //                   type="button"
// //                   className="card item"
// //                   disabled={p.stock < 1}
// //                   onClick={() => add(p)}
// //                 >
// //                   <b>{p.name}</b>
// //                   <span>{rs(p.sellingPrice)}</span>
// //                   <small>{p.stock} in stock</small>
// //                 </button>
// //               ))}
// //           </div>
// //         </section>

// //         {/* RIGHT SIDE - GENERATE BILL */}
// //         {showPopup && (
// //           <aside className="card billing-form">
// //             <div className="billing-form-header">
// //               <div>
// //                 <h3>Generate Bill</h3>
// //                 <small>Customer and payment details</small>
// //               </div>

// //               <button
// //                 type="button"
// //                 className="billing-close-btn"
// //                 onClick={() => setShowPopup(false)}
// //               >
// //                 ✕
// //               </button>
// //             </div>

// //             <h3>Current Bill</h3>

// //             {cart.length === 0 ? (
// //               <div className="empty-cart">
// //                 <p>No products added yet.</p>
// //                 <small>Select products from the left side.</small>
// //               </div>
// //             ) : (
// //               cart.map((i) => (
// //                 <div key={i.id} className="line">
// //                   <b>{i.name}</b>

// //                   <label>
// //                     Qty
// //                     <input
// //                       type="number"
// //                       min="1"
// //                       max={i.stock}
// //                       value={i.qty}
// //                       onChange={(e) =>
// //                         edit(
// //                           i.id,
// //                           "qty",
// //                           Math.min(
// //                             i.stock,
// //                             Math.max(1, Number(e.target.value))
// //                           )
// //                         )
// //                       }
// //                     />
// //                   </label>

// //                   <label>
// //                     Discount ₹
// //                     <input
// //                       type="number"
// //                       min="0"
// //                       value={i.discount}
// //                       onChange={(e) =>
// //                         edit(i.id, "discount", e.target.value)
// //                       }
// //                     />
// //                   </label>

// //                   <button
// //                     type="button"
// //                     onClick={() =>
// //                       setCart((items) =>
// //                         items.filter((x) => x.id !== i.id)
// //                       )
// //                     }
// //                   >
// //                     Remove
// //                   </button>
// //                 </div>
// //               ))
// //             )}

// //             <div className="billing-customer-fields">
// //               {[
// //                 ["customerName", "Customer Name"],
// //                 ["customerMobile", "Mobile"],
// //                 ["stateCode", "State Code (blank = same state)"],
// //               ].map(([k, label]) => (
// //                 <label key={k}>
// //                   {label}
// //                   <input
// //                     value={c[k] || ""}
// //                     onChange={(e) =>
// //                       setC((old) => ({
// //                         ...old,
// //                         [k]: e.target.value,
// //                       }))
// //                     }
// //                   />
// //                 </label>
// //               ))}

// //               <label>
// //                 Payment
// //                 <select
// //                   value={c.paymentMode}
// //                   onChange={(e) =>
// //                     setC((old) => ({
// //                       ...old,
// //                       paymentMode: e.target.value,
// //                     }))
// //                   }
// //                 >
// //                   <option value="CASH">CASH</option>
// //                   <option value="UPI">UPI</option>
// //                   <option value="CARD">CARD</option>
// //                 </select>
// //               </label>
// //             </div>

// //             <div className="billing-total">
// //               <span>Grand Total</span>
// //               <h2>{rs(total)}</h2>
// //             </div>
// //             <div className="billing-actions">
// //   <button
// //     type="button"
// //     className="primary"
// //     disabled={!cart.length}
// //     onClick={sell}
// //   >
// //     Save Bill
// //   </button>

// //   <button
// //     type="button"
// //     className="print-bill-btn"
// //     disabled={!cart.length}
// //     onClick={() => window.print()}
// //   >
// //     Print Bill
// //   </button>
// // </div>
// //             {/* <button
// //               type="button"
// //               className="primary save-bill-btn"
// //               disabled={!cart.length}
// //               onClick={sell}
// //             >
// //               Print Bill
// //             </button>
// //              <button
// //               type="button"
// //               className="primary save-bill-btn"
// //               disabled={!cart.length}
// //               onClick={sell}
// //             >
// //               Save Bill
// //             </button> */}
// //           </aside>
// //         )}
// //       </div>
// //     </div>
// //   );
// // }


// return (
//   <div className="billing-page">
//     <div className="billing-header">
//       <h2>Billing</h2>

//       {!showPopup && (
//         <button
//           type="button"
//           className="primary"
//           onClick={() => setShowPopup(true)}
//         >
//           Generate Bill
//         </button>
//       )}
//     </div>

//     <div className={`bill ${showPopup ? "split-view" : ""}`}>

//       {/* LEFT SIDE - PRODUCTS */}
//       <section className="billing-products">
//         <input
//           className="search billing-search"
//           placeholder="Search product, brand or code..."
//           value={q}
//           onChange={(e) => setQ(e.target.value)}
//         />

//         <div className="grid">
//           {products
//             .filter(
//               (p) =>
//                 p.active &&
//                 `${p.name} ${p.brand} ${p.sku}`
//                   .toLowerCase()
//                   .includes(q.toLowerCase())
//             )
//             .map((p) => (
//               <button
//                 key={p.id}
//                 type="button"
//                 className="card item"
//                 disabled={p.stock < 1}
//                 onClick={() => add(p)}
//               >
//                 <b>{p.name}</b>
//                 <span>{rs(p.sellingPrice)}</span>
//                 <small>{p.stock} in stock</small>
//               </button>
//             ))}
//         </div>
//       </section>

//       {/* RIGHT SIDE - BILL WINDOW */}
//       {showPopup && (
//         <aside className="billing-form">

//           {/* CUSTOMER DETAILS - FIXED TOP */}
//           <div className="billing-customer-top">
//             <div className="billing-form-header">
//               <h3>Generate Bill</h3>

//               <button
//                 type="button"
//                 className="billing-close-btn"
//                 onClick={() => setShowPopup(false)}
//               >
//                 ✕
//               </button>
//             </div>

//             <div className="billing-customer-fields">
//               <label>
//                 Customer Name
//                 <input
//                   value={c.customerName || ""}
//                   placeholder="Enter customer name"
//                   onChange={(e) =>
//                     setC({ ...c, customerName: e.target.value })
//                   }
//                 />
//               </label>

//               <label>
//                 Mobile Number
//                 <input
//                   type="tel"
//                   value={c.customerMobile || ""}
//                   placeholder="Enter mobile number"
//                   onChange={(e) =>
//                     setC({ ...c, customerMobile: e.target.value })
//                   }
//                 />
//               </label>
//             </div>
//           </div>

//           {/* ONLY PRODUCT LIST WILL SCROLL */}
//           <div className="bill-items-scroll">
//             <h3>Product Details</h3>

//             {cart.length === 0 ? (
//               <div className="empty-cart">
//                 Select products from the left side.
//               </div>
//             ) : (
//               cart.map((i) => (
//                 <div key={i.id} className="billing-cart-item">
//                   <b>{i.name}</b>

//                   <small>
//                     {rs(i.sellingPrice)} × {i.qty}
//                   </small>

//                   <div className="billing-item-fields">
//                     <label>
//                       Qty
//                       <input
//                         type="number"
//                         min="1"
//                         max={i.stock}
//                         value={i.qty}
//                         onChange={(e) =>
//                           edit(
//                             i.id,
//                             "qty",
//                             Math.min(
//                               i.stock,
//                               Math.max(1, Number(e.target.value))
//                             )
//                           )
//                         }
//                       />
//                     </label>

//                     <label>
//                       Discount ₹
//                       <input
//                         type="number"
//                         min="0"
//                         value={i.discount}
//                         onChange={(e) =>
//                           edit(i.id, "discount", e.target.value)
//                         }
//                       />
//                     </label>

//                     <button
//                       type="button"
//                       className="remove-cart-btn"
//                       onClick={() =>
//                         setCart((items) =>
//                           items.filter((x) => x.id !== i.id)
//                         )
//                       }
//                     >
//                       Remove
//                     </button>
//                   </div>
//                 </div>
//               ))
//             )}
//           </div>

//           {/* FIXED BOTTOM DETAILS */}
//           <div className="billing-bottom">
//             <div className="billing-bottom-fields">
//               <label>
//                 State Code
//                 <input
//                   value={c.stateCode || ""}
//                   placeholder="State code"
//                   onChange={(e) =>
//                     setC({ ...c, stateCode: e.target.value })
//                   }
//                 />
//               </label>

//               <label>
//                 Payment
//                 <select
//                   value={c.paymentMode}
//                   onChange={(e) =>
//                     setC({ ...c, paymentMode: e.target.value })
//                   }
//                 >
//                   <option value="CASH">CASH</option>
//                   <option value="UPI">UPI</option>
//                   <option value="CARD">CARD</option>
//                 </select>
//               </label>
//             </div>

//             <div className="billing-total">
//               <span>Grand Total</span>
//               <h2>{rs(total)}</h2>
//             </div>

//             <div className="billing-actions">
//               <button
//                 type="button"
//                 className="primary"
//                 disabled={!cart.length}
//                 onClick={sell}
//               >
//                 Save Bill
//               </button>

//               <button
//                 type="button"
//                 className="print-bill-btn"
//                 disabled={!cart.length}
//                 onClick={() => window.print()}
//               >
//                 Print Bill
//               </button>
//             </div>
//           </div>
//         </aside>
//       )}
//     </div>
//   </div>
// )};











import { useState } from "react";
import { api, rs, fail, useData } from "./App";

export default function Billing() {
  const [products, load] = useData("/products");
  const [cart, setCart] = useState([]);
  const [c, setC] = useState({ paymentMode: "CASH" });
  const [q, setQ] = useState("");
  const [showPopup, setShowPopup] = useState(false);

  const add = (p) => {
    setCart((items) =>
      items.some((i) => i.id === p.id)
        ? items.map((i) =>
            i.id === p.id
              ? { ...i, qty: Math.min(i.qty + 1, p.stock) }
              : i
          )
        : [...items, { ...p, qty: 1, discount: 0 }]
    );

    setShowPopup(true);
  };

  const edit = (id, key, value) => {
    setCart((items) =>
      items.map((i) =>
        i.id === id ? { ...i, [key]: Number(value) } : i
      )
    );
  };

  const total = cart.reduce(
    (sum, i) =>
      sum +
      (i.sellingPrice * i.qty - i.discount) *
        (1 + i.gstRate / 100),
    0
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
        setShowPopup(false);
        load();
      })
      .catch(fail);

  return (
    <div className="billing-page">
      <div className="billing-header">
        <h2>Billing</h2>

        {!showPopup && (
          <button
            type="button"
            className="primary"
            onClick={() => setShowPopup(true)}
          >
            Generate Bill
          </button>
        )}
      </div>

      <div className={`bill ${showPopup ? "split-view" : ""}`}>
        {/* LEFT SIDE - PRODUCTS */}
        <section className="billing-products">
          <input
            className="search billing-search"
            placeholder="Search product, brand or code..."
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
                    .includes(q.toLowerCase())
              )
              .map((p) => (
                <button
                  key={p.id}
                  type="button"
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

        {/* RIGHT SIDE - BILL WINDOW */}
        {showPopup && (
          <aside className="billing-form">
            {/* CUSTOMER DETAILS */}
            <div className="billing-customer-top">
              <div className="billing-form-header">
                <h3>Generate Bill</h3>

                <button
                  type="button"
                  className="billing-close-btn"
                  onClick={() => setShowPopup(false)}
                >
                  ✕
                </button>
              </div>

              <div className="customer-info-box">
                <h4>Customer Details</h4>

                <div className="customer-fields-row">
                  <label>
                    Customer Name
                    <input
                      type="text"
                      placeholder="Enter customer name"
                      value={c.customerName || ""}
                      onChange={(e) =>
                        setC((old) => ({
                          ...old,
                          customerName: e.target.value,
                        }))
                      }
                    />
                  </label>

                  <label>
                    Mobile Number
                    <input
                      type="tel"
                      maxLength="10"
                      placeholder="Enter mobile number"
                      value={c.customerMobile || ""}
                      onChange={(e) =>
                        setC((old) => ({
                          ...old,
                          customerMobile: e.target.value.replace(/\D/g, "")
                        }))
                      }
                    />
                  </label>
                </div>
              </div>
            </div>

            {/* ONLY PRODUCT DETAILS WILL SCROLL */}
            <div className="bill-items-scroll">
              <div className="product-details-box">
                <h3>Product Details</h3>

                {cart.length === 0 ? (
                  <div className="empty-cart">
                    <p>No products added yet.</p>
                    <small>Select products from the left side.</small>
                  </div>
                ) : (
                  cart.map((i) => (
                    <div key={i.id} className="billing-cart-item">
                      <div className="billing-product-info">
                        <b>{i.name}</b>
                        <small>
                          {rs(i.sellingPrice)} × {i.qty}
                        </small>
                      </div>

                      <div className="billing-item-fields">
                        <label>
                          Quantity
                          <input
                            type="number"
                            min="1"
                            max={i.stock}
                            value={i.qty}
                            onChange={(e) =>
                              edit(
                                i.id,
                                "qty",
                                Math.min(
                                  i.stock,
                                  Math.max(1, Number(e.target.value))
                                )
                              )
                            }
                          />
                        </label>

                        <label>
                          Discount ₹
                          <input
                            type="number"
                            min="0"
                            value={i.discount}
                            onChange={(e) =>
                              edit(i.id, "discount", e.target.value)
                            }
                          />
                        </label>
                      </div>

                      <button
                        type="button"
                        className="remove-cart-btn"
                        onClick={() =>
                          setCart((items) =>
                            items.filter((x) => x.id !== i.id)
                          )
                        }
                      >
                        Remove
                      </button>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* FIXED BOTTOM */}
            <div className="billing-bottom">
              <div className="billing-bottom-fields">
                <label>
                  Payment
                  <select
                    value={c.paymentMode}
                    onChange={(e) =>
                      setC((old) => ({
                        ...old,
                        paymentMode: e.target.value,
                      }))
                    }
                  >
                    <option value="CASH">CASH</option>
                    <option value="UPI">UPI</option>
                    <option value="CARD">CARD</option>
                  </select>
                </label>
              </div>

              <div className="billing-total">
                <span>Grand Total</span>
                <h2>{rs(total)}</h2>
              </div>

              <div className="billing-actions">
                <button
                  type="button"
                  className="primary"
                  disabled={!cart.length}
                  onClick={sell}
                >
                  Save Bill
                </button>

                <button
                  type="button"
                  className="print-bill-btn"
                  disabled={!cart.length}
                  onClick={() => window.print()}
                >
                  Print Bill
                </button>
              </div>
            </div>
          </aside>
        )}
      </div>
    </div>
  );
}
