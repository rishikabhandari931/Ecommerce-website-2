import React, { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { getProducts } from "../services/api";
import { addToCartItem } from "../services/cartStore";
import { isLoggedIn } from "../services/authStore";

const CATEGORIES = [
  "Traditional Wear",
  "Western Wear",
  "Swim & Beachwear",
  "Winter & Seasonal Wear",
  "Beauty & Grooming",
  "Jewellery",
  "Personal care Appliances",
  "International Brands",
  "Foot Wear",
  "Watches",
  "Accessories",
  "Deals of the Day",
];

function categoryForProductId(productId) {
  const id = Number(productId);
  if (!Number.isFinite(id)) return null;
  return CATEGORIES[id % CATEGORIES.length];
}

function ProductPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    let cancelled = false;

    getProducts()
      .then((res) => {
        if (cancelled) return;
        const data = Array.isArray(res.data) ? res.data : [];
        setProducts(data);

        const pid = Number(id);
        if (!Number.isFinite(pid) || !data.some((p) => Number(p?.id) === pid)) {
          setNotFound(true);
        }
      })
      .catch(() => {
        if (cancelled) return;
        setProducts([]);
        setNotFound(true);
      });

    return () => {
      cancelled = true;
    };
  }, [id]);

  const product = useMemo(() => {
    const pid = Number(id);
    if (!Number.isFinite(pid)) return null;
    return products.find((p) => Number(p?.id) === pid) ?? null;
  }, [products, id]);

  const inferredCategory = useMemo(() => {
    if (!product) return null;
    return categoryForProductId(product.id);
  }, [product]);

  function handleAddToCart() {
    if (!isLoggedIn()) {
      navigate("/login");
      return;
    }
    if (!product) return;
    addToCartItem(product);
    navigate("/cart");
  }

  if (notFound || !product) {
    return (
      <div className="pageShell">
        <div className="pageTitle">Product not found</div>
        <div className="pageText">This product does not exist.</div>
        <Link className="pageBackLink" to="/">
          ← Back to shop
        </Link>
      </div>
    );
  }

  return (
    <div className="pageShell">
      <div className="pageTitle">{product.name}</div>
      <div className="pageText">{product.description}</div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 340px",
          gap: 14,
          alignItems: "start",
        }}
      >
        <div className="widgetCard" style={{ padding: 12 }}>
          <div style={{ fontWeight: 1000, marginBottom: 10 }}>Product Image</div>

          <div
            className="productImgWrap"
            style={{
              height: 360,
              borderBottom: "3px solid #000",
              display: "grid",
              placeItems: "center",
              background: "#fff",
              overflow: "hidden",
            }}
          >
            <img
              className="productImg"
              src={product.image}
              alt={product.name}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "contain",
                maxWidth: "100%",
                maxHeight: "100%",
                display: "block",
              }}
            />
          </div>

          <div style={{ marginTop: 10, fontWeight: 900, color: "var(--muted)", fontSize: 13 }}>
            Tip: click other products to update “Recently Viewed”.
          </div>
        </div>

        <div className="widgetCard" style={{ padding: 12 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 10 }}>
            <div style={{ fontWeight: 1000, fontSize: 16 }}>Details</div>
            <div className="productPrice" style={{ fontSize: 16 }}>
              ₹{Number(product.price ?? 0)}
            </div>
          </div>

          <div style={{ height: 10 }} />

          <div
            style={{
              border: "3px solid #000",
              background: "#fff",
              padding: 12,
              boxShadow: "3px 3px 0 #000",
            }}
          >
            <div style={{ fontWeight: 1000, marginBottom: 8 }}>Product ID</div>
            <div style={{ fontWeight: 900, color: "var(--muted)" }}>{product.id}</div>

            <div style={{ height: 12 }} />

            <div style={{ fontWeight: 1000, marginBottom: 8 }}>Category</div>
            <div style={{ fontWeight: 900, color: "var(--muted)" }}>
              {inferredCategory ? inferredCategory : "Not classified"}
            </div>

            <div style={{ height: 12 }} />

            <div style={{ fontWeight: 1000, marginBottom: 8 }}>Price</div>
            <div style={{ fontWeight: 1000 }}>₹{Number(product.price ?? 0)}</div>
          </div>

          <div style={{ height: 14 }} />

          <button className="buyBtn" type="button" onClick={handleAddToCart} style={{ width: "100%" }}>
            Add to cart
          </button>

          <div style={{ height: 10 }} />

          <Link className="pageBackLink" to="/" style={{ display: "inline-block" }}>
            ← Back to shop
          </Link>
        </div>
      </div>
    </div>
  );
}

export default ProductPage;
