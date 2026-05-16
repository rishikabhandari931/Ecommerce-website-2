import React, { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getProducts } from "../services/api";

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

function normalizeCategoryKey(s) {
  return String(s ?? "")
    .trim()
    .toLowerCase()
    .replace(/&/g, "and");
}

function categoryForProductId(productId) {
  const id = Number(productId);
  if (!Number.isFinite(id)) return null;
  // deterministic stable mapping
  return CATEGORIES[id % CATEGORIES.length];
}

function CategoryPage() {
  const { category } = useParams();
  const [products, setProducts] = useState([]);

  useEffect(() => {
    let cancelled = false;

    getProducts()
      .then((res) => {
        if (cancelled) return;
        setProducts(Array.isArray(res.data) ? res.data : []);
      })
      .catch(() => {
        if (cancelled) return;
        setProducts([]);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const decodedCategory = useMemo(() => decodeURIComponent(category ?? ""), [category]);
  const decodedKey = useMemo(() => normalizeCategoryKey(decodedCategory), [decodedCategory]);

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const mapped = categoryForProductId(p?.id);
      if (!mapped) return false;
      return normalizeCategoryKey(mapped) === decodedKey;
    });
  }, [products, decodedKey]);

  return (
    <div className="pageShell">
      <div className="pageTitle">{decodedCategory || "Category"}</div>
      <div className="pageText">
        {filtered.length > 0
          ? `Showing ${filtered.length} items in this category.`
          : `No items found for this category.`}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: 12 }}>
        {filtered.map((p) => (
          <article key={p.id} className="productCard">
            <div className="productImgWrap" style={{ height: 150 }}>
              <img className="productImg" src={p.image} alt={p.name} />
            </div>
            <div className="productInfo">
              <div className="productName" title={p.name}>
                {p.name}
              </div>
              <div className="productDesc" title={p.description}>
                {p.description}
              </div>
              <div className="productBottom">
                <div className="productPrice">₹{p.price}</div>
                <Link className="buyBtn" to={`/product/${p.id}`} style={{ display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
                  View
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div style={{ marginTop: 16 }}>
        <Link className="pageBackLink" to="/">
          ← Back to shop
        </Link>
      </div>
    </div>
  );
}

export default CategoryPage;
