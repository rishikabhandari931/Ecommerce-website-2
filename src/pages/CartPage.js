import React, { useEffect, useMemo, useState } from "react";
import {
  addToCartItem,
  getCartItems,
  removeFromCartItem,
  setCartQty,
} from "../services/cartStore";
import { isLoggedIn } from "../services/authStore";

function formatINR(price) {
  const n = Number(price);
  if (!Number.isFinite(n)) return "₹0";
  return new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 }).format(n);
}

function CartPage() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    setItems(getCartItems());
  }, []);

  const totals = useMemo(() => {
    const subtotal = items.reduce((sum, x) => sum + Number(x.price ?? 0) * Number(x.qty ?? 0), 0);
    return { subtotal };
  }, [items]);

  function refresh(next) {
    setItems(Array.isArray(next) ? next : []);
  }

  const loggedIn = isLoggedIn();

  return (
    <div className="ecomPage">
      <header className="ecomHeader">
        <div className="ecomHeaderInner">
          <div className="brand">
            <span className="brandMark">🛒</span>
            <span className="brandName">
              Cart<span className="brandNameAccent">Store</span>
            </span>
          </div>

          <div />

          <div className="searchWrap" style={{ justifySelf: "end" }}>
            <div className="productCount">{items.length} items</div>
          </div>
        </div>
      </header>

      <div className="ecomBody" style={{ gridTemplateColumns: "1fr" }}>
        <main className="main" style={{ paddingLeft: 0 }}>
          <section style={{ marginBottom: 14 }}>
            <div className="productHeaderRow">
              <div className="productTitle">Your cart</div>
              <div className="productCount">Subtotal: ₹{formatINR(totals.subtotal)}</div>
            </div>
          </section>

          {!loggedIn ? (
            <div className="emptyState">
              <div className="emptyTitle">Login required</div>
              <div className="emptyText">Please login to manage your cart.</div>
            </div>
          ) : items.length === 0 ? (
            <div className="emptyState">
              <div className="emptyTitle">Your cart is empty</div>
              <div className="emptyText">Add items from the shop.</div>
            </div>
          ) : (
            <section
              className="productGrid"
              aria-label="Cart items"
              style={{ gridTemplateColumns: "repeat(3, minmax(0, 1fr))" }}
            >
              {items.map((it) => (
                <article key={it.id} className="productCard">
                  <div className="productImgWrap" style={{ height: 130 }}>
                    <img className="productImg" src={it.image} alt={it.name} />
                  </div>
                  <div className="productInfo">
                    <div className="productName" title={it.name}>
                      {it.name}
                    </div>
                    <div className="productDesc" title={it.name} style={{ minHeight: 0 }}>
                      Price: ₹{formatINR(it.price)} · Qty: {it.qty}
                    </div>

                    <div className="productBottom" style={{ gap: 8 }}>
                      <div className="productPrice">
                        ₹{formatINR(Number(it.price ?? 0) * Number(it.qty ?? 0))}
                      </div>

                      <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                        <button
                          className="buyBtn"
                          type="button"
                          onClick={() => refresh(setCartQty(it.id, Number(it.qty ?? 0) - 1))}
                          aria-label="Decrease quantity"
                        >
                          −
                        </button>
                        <button
                          className="buyBtn"
                          type="button"
                          onClick={() => refresh(setCartQty(it.id, Number(it.qty ?? 0) + 1))}
                          aria-label="Increase quantity"
                        >
                          +
                        </button>
                        <button
                          className="buyBtn"
                          type="button"
                          onClick={() => refresh(removeFromCartItem(it.id))}
                          aria-label="Remove item"
                          style={{ background: "#fff" }}
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </section>
          )}
        </main>
      </div>
    </div>
  );
}

export default CartPage;
