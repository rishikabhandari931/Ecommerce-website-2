import React, { useEffect, useMemo, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { getProducts } from "../services/api";
import { addToCartItem } from "../services/cartStore";
import { isLoggedIn } from "../services/authStore";
import { addRecentlyViewed, getRecentlyViewedItems } from "../services/recentlyViewedStore";

function formatINR(price) {
  const n = Number(price);
  if (!Number.isFinite(n)) return "0";
  return new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 }).format(n);
}

function HomePage() {
  const [products, setProducts] = useState([]);
  const [query, setQuery] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [recentlyViewed, setRecentlyViewed] = useState([]);

  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    setRecentlyViewed(getRecentlyViewedItems());
  }, []);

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

  const featured = useMemo(() => {
    return products[0] || null;
  }, [products]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return products;

    return products.filter((p) => {
      const name = String(p?.name ?? "").toLowerCase();
      const desc = String(p?.description ?? "").toLowerCase();
      return name.includes(q) || desc.includes(q);
    });
  }, [products, query]);

  const closeMenu = () => setMenuOpen(false);

  function handleAddToCart(product) {
    if (!isLoggedIn()) {
      navigate("/login");
      return;
    }
    addToCartItem(product);
  }

  function handleViewProduct(product) {
    addRecentlyViewed(product);
    setRecentlyViewed(getRecentlyViewedItems());
    navigate(`/product/${product?.id}`);
  }

  return (
    <div className="ecomPage">
      <header className="ecomHeader">
        <div className="ecomHeaderInner">
          <button
            className="iconBtn"
            aria-label="Menu"
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
          >
            ☰
          </button>

          <div className="brand">
            <span className="brandMark">🌿</span>
            <span className="brandName">
              Plant<span className="brandNameAccent">Store</span>
            </span>
          </div>

          <div className="searchWrap">
            <input
              className="searchInput"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search product"
              aria-label="Search product"
            />
            <button className="searchBtn" aria-label="Search">
              🔍
            </button>
          </div>

          <div className="headerRight">
            <Link className="avatar" to="/cart" aria-label="Cart">
              🛒
            </Link>
          </div>
        </div>

        {menuOpen ? <div className="menuBackdrop" onClick={closeMenu} /> : null}

        <aside className={`menuPanel ${menuOpen ? "menuPanelOpen" : ""}`} aria-label="Quick menu">
          <div className="menuTitle">Menu</div>
          <nav className="menuNav">
            <Link className="menuItem" to="/settings" onClick={closeMenu}>
              Settings <span className="menuChev">›</span>
            </Link>

            {isLoggedIn() ? (
              <Link className="menuItem" to="/logout" onClick={closeMenu}>
                Logout <span className="menuChev">›</span>
              </Link>
            ) : (
              <Link className="menuItem" to="/login" onClick={closeMenu}>
                Login <span className="menuChev">›</span>
              </Link>
            )}

            <Link className="menuItem" to="/my-orders" onClick={closeMenu}>
              My Orders <span className="menuChev">›</span>
            </Link>

            <Link className="menuItem" to="/my-offers" onClick={closeMenu}>
              My Offers <span className="menuChev">›</span>
            </Link>
          </nav>

          <div className="menuHint">Tap outside to close.</div>
        </aside>
      </header>

      <div className="ecomBody">
        <aside className="sidebar">
          <div className="sideSectionTitle">Categories</div>

          <nav className="sideNav" aria-label="Categories">
            {[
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
            ].map((c) => (
              <Link
                key={c}
                className="sideNavItem sideNavButton"
                to={`/category/${encodeURIComponent(c)}`}
                aria-label={`Category ${c}`}
              >
                <span>{c}</span>
                <span className="chev">›</span>
              </Link>
            ))}
          </nav>

          <div className="sidePromo">
            <div className="sidePromoTitle">Deals of the Day</div>
            <div className="sidePromoTimer">
              <span className="timerNum">20</span>:<span className="timerNum">45</span>
              :<span className="timerNum">12</span> Left
            </div>
            <Link className="sidePromoLink" to="/deals">
              View All Deals →
            </Link>
          </div>
        </aside>

        <main className="main">
          <section className="heroGrid">
            <div className="heroCard">
              <div className="heroBadge">Big offer revealed</div>
              <div className="heroTitle">
                MORE DEALS INSIDE
                <br />
                UP TO <span className="heroTitleAccent">50% OFF</span>
              </div>

              <div className="heroMetaRow">
                <div className="heroTag">Wishlist Now →</div>
                <div className="heroExplore">Explore the biggest discount</div>
              </div>

              {featured ? (
                <div className="heroImageWrap">
                  <img
                    className="heroImage"
                    src={featured.image}
                    alt={featured.name}
                    onClick={() => handleViewProduct(featured)}
                    style={{ cursor: "pointer" }}
                  />
                </div>
              ) : (
                <div className="heroImageWrap">
                  <div className="heroImagePlaceholder">No products</div>
                </div>
              )}
            </div>

            <div className="sideStack">
              <div className="widgetCard">
                <div className="widgetTitle">Recently Viewed</div>
                {recentlyViewed.length === 0 ? (
                  <div className="widgetEmpty">Nothing yet</div>
                ) : (
                  <div className="suggestList">
                    {recentlyViewed.slice(0, 3).map((p) => (
                      <div key={p.id} className="suggestItem">
                        <img
                          className="suggestImg"
                          src={p.image}
                          alt={p.name}
                          onClick={() => handleViewProduct(p)}
                          style={{ cursor: "pointer" }}
                        />
                        <div className="suggestText">
                          <div className="suggestName">{p.name}</div>
                          <div className="suggestPrice">₹{p.price}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="widgetCard">
                <div className="widgetTitle">Suggestions for You</div>
                <div className="widgetSub">Based on your browsing</div>
                <div className="suggestList">
                  {products.slice(1, 3).map((p) => (
                    <div key={p.id} className="suggestItem">
                      <img
                        className="suggestImg"
                        src={p.image}
                        alt={p.name}
                        onClick={() => handleViewProduct(p)}
                        style={{ cursor: "pointer" }}
                      />
                      <div className="suggestText">
                        <div className="suggestName">{p.name}</div>
                        <div className="suggestPrice">₹{p.price}</div>
                      </div>
                    </div>
                  ))}
                  {products.length < 2 ? (
                    <div className="widgetEmpty">Add products to see suggestions</div>
                  ) : null}
                </div>
              </div>
            </div>
          </section>

          <section className="productHeaderRow">
            <div className="productTitle">Featured products</div>
            <Link className="productCount" to="/shop" aria-label="View all products">
              {filtered.length} items
            </Link>
          </section>

          <section className="productGrid" aria-label="Products">
            {filtered.length === 0 ? (
              <div className="emptyState">
                <div className="emptyTitle">No results</div>
                <div className="emptyText">Try a different search.</div>
              </div>
            ) : (
              filtered.map((p) => (
                <article key={p.id} className="productCard">
                  <div className="productImgWrap">
                    <img
                      className="productImg"
                      src={p.image}
                      alt={p.name}
                      onClick={() => handleViewProduct(p)}
                      style={{ cursor: "pointer" }}
                    />
                  </div>
                  <div className="productInfo">
                    <div
                      className="productName"
                      title={p.name}
                      onClick={() => handleViewProduct(p)}
                      style={{ cursor: "pointer" }}
                    >
                      {p.name}
                    </div>
                    <div className="productDesc" title={p.description}>
                      {p.description}
                    </div>
                    <div className="productBottom">
                      <div className="productPrice">₹{formatINR(p.price)}</div>
                      <button className="buyBtn" type="button" onClick={() => handleAddToCart(p)}>
                        Add to cart
                      </button>
                    </div>
                  </div>
                </article>
              ))
            )}
          </section>
        </main>
      </div>
    </div>
  );
}

export default HomePage;
