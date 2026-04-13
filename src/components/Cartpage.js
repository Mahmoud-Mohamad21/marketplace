import React from "react";

export default function CartPage({ cart, setCart, setPage, darkMode, t }) {
  const TAX_RATE = 0.07;

  const updateQty = (id, delta) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, qty: item.qty + delta } : item,
        )
        .filter((item) => item.qty > 0),
    );
  };

  const removeItem = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const tax = subtotal * TAX_RATE;
  const total = subtotal + tax;
  const totalItems = cart.reduce((s, i) => s + i.qty, 0);

  const s = {
    page: {
      padding: "100px 24px 64px",
      maxWidth: 900,
      margin: "0 auto",
      fontFamily: "'Jost', sans-serif",
    },
    heading: {
      fontSize: 22,
      fontWeight: 600,
      color: t.text,
      marginBottom: 4,
      display: "flex",
      alignItems: "center",
      gap: 10,
    },
    badge: {
      fontSize: 11,
      padding: "2px 10px",
      borderRadius: 9999,
      background: `rgba(${t.accentRGB}, 0.12)`,
      color: t.accent,
      fontWeight: 600,
    },
    sub: {
      fontSize: 13,
      color: t.textMid,
      marginBottom: 28,
    },
    grid: {
      display: "grid",
      gridTemplateColumns: "1fr 300px",
      gap: 20,
      alignItems: "start",
    },
    itemsCol: {
      display: "flex",
      flexDirection: "column",
      gap: 12,
    },
    card: {
      background: t.cardBg ?? t.bg,
      border: `1px solid ${t.border}`,
      borderRadius: 14,
      padding: "14px 16px",
      display: "flex",
      alignItems: "center",
      gap: 14,
    },
    thumb: {
      width: 52,
      height: 52,
      borderRadius: 10,
      background: `rgba(${t.accentRGB}, 0.08)`,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: 24,
      flexShrink: 0,
    },
    itemInfo: {
      flex: 1,
      minWidth: 0,
    },
    itemName: {
      fontSize: 14,
      fontWeight: 600,
      color: t.text,
      whiteSpace: "nowrap",
      overflow: "hidden",
      textOverflow: "ellipsis",
    },
    itemVariant: {
      fontSize: 12,
      color: t.textMid,
      marginTop: 2,
    },
    qtyRow: {
      display: "flex",
      alignItems: "center",
      gap: 8,
      marginTop: 10,
    },
    qtyBtn: (disabled) => ({
      width: 26,
      height: 26,
      borderRadius: 7,
      border: `1px solid ${t.border}`,
      background: "none",
      color: disabled ? t.textMid : t.text,
      fontSize: 16,
      lineHeight: 1,
      cursor: disabled ? "default" : "pointer",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      opacity: disabled ? 0.4 : 1,
      fontFamily: "'Jost', sans-serif",
    }),
    qtyNum: {
      fontSize: 13,
      fontWeight: 600,
      color: t.text,
      minWidth: 20,
      textAlign: "center",
    },
    removeBtn: {
      background: "none",
      border: "none",
      cursor: "pointer",
      color: t.textMid,
      padding: 4,
      borderRadius: 6,
      display: "flex",
      alignItems: "center",
    },
    price: {
      fontSize: 14,
      fontWeight: 600,
      color: t.text,
      whiteSpace: "nowrap",
    },
    summaryCard: {
      background: t.cardBg ?? t.bg,
      border: `1px solid ${t.border}`,
      borderRadius: 14,
      padding: 20,
      position: "sticky",
      top: 90,
    },
    summaryTitle: {
      fontSize: 14,
      fontWeight: 600,
      color: t.text,
      marginBottom: 16,
    },
    summaryRow: {
      display: "flex",
      justifyContent: "space-between",
      fontSize: 13,
      color: t.textMid,
      marginBottom: 10,
    },
    summaryTotal: {
      display: "flex",
      justifyContent: "space-between",
      fontSize: 15,
      fontWeight: 600,
      color: t.text,
      paddingTop: 12,
      borderTop: `1px solid ${t.border}`,
      marginTop: 4,
    },
    checkoutBtn: {
      marginTop: 16,
      width: "100%",
      padding: "11px 0",
      borderRadius: 9999,
      border: "none",
      background: `linear-gradient(135deg, ${t.accent2}, ${t.accent})`,
      color: darkMode ? "#050402" : "#fff",
      fontSize: 14,
      fontWeight: 700,
      cursor: "pointer",
      fontFamily: "'Jost', sans-serif",
    },
    continueBtn: {
      marginTop: 10,
      width: "100%",
      padding: "10px 0",
      borderRadius: 9999,
      border: `1px solid ${t.border}`,
      background: "none",
      color: t.textMid,
      fontSize: 13,
      cursor: "pointer",
      fontFamily: "'Jost', sans-serif",
    },
  };

  // ── Empty state ──────────────────────────────────────────
  if (cart.length === 0) {
    return (
      <div style={{ ...s.page, textAlign: "center", paddingTop: 140 }}>
        <div style={{ fontSize: 48, marginBottom: 16 }}>🛒</div>
        <div style={{ fontSize: 18, fontWeight: 600, color: t.text }}>
          Your cart is empty
        </div>
        <div
          style={{
            fontSize: 13,
            color: t.textMid,
            marginTop: 6,
            marginBottom: 24,
          }}
        >
          Browse the market and add something good.
        </div>
        <button
          onClick={() => setPage("Home")}
          style={{
            padding: "10px 28px",
            borderRadius: 9999,
            border: "none",
            background: `linear-gradient(135deg, ${t.accent2}, ${t.accent})`,
            color: darkMode ? "#050402" : "#fff",
            fontSize: 14,
            fontWeight: 700,
            cursor: "pointer",
            fontFamily: "'Jost', sans-serif",
          }}
        >
          Browse Market
        </button>
      </div>
    );
  }

  // ── Filled cart ──────────────────────────────────────────
  return (
    <div style={s.page}>
      <h1 style={s.heading}>
        Your cart
        <span style={s.badge}>
          {totalItems} item{totalItems !== 1 ? "s" : ""}
        </span>
      </h1>
      <p style={s.sub}>Review your items before checkout</p>

      <div style={s.grid}>
        {/* Items column */}
        <div style={s.itemsCol}>
          {cart.map((item) => (
            <div key={item.id} style={s.card}>
              {/* Thumbnail */}
              <div style={s.thumb}>{item.emoji ?? "📦"}</div>

              {/* Info */}
              <div style={s.itemInfo}>
                <div style={s.itemName}>{item.name}</div>
                {item.variant && (
                  <div style={s.itemVariant}>{item.variant}</div>
                )}
                {/* Qty controls */}
                <div style={s.qtyRow}>
                  <button
                    style={s.qtyBtn(item.qty <= 1)}
                    onClick={() => updateQty(item.id, -1)}
                    disabled={item.qty <= 1}
                  >
                    −
                  </button>
                  <span style={s.qtyNum}>{item.qty}</span>
                  <button
                    style={s.qtyBtn(false)}
                    onClick={() => updateQty(item.id, 1)}
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Price + remove */}
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "flex-end",
                  gap: 6,
                }}
              >
                <div style={s.price}>${(item.price * item.qty).toFixed(2)}</div>
                <button
                  style={s.removeBtn}
                  onClick={() => removeItem(item.id)}
                  title="Remove"
                >
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  >
                    <path d="M4 4l8 8M12 4l-8 8" strokeLinecap="round" />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Summary column */}
        <div style={s.summaryCard}>
          <div style={s.summaryTitle}>Order summary</div>

          <div style={s.summaryRow}>
            <span>
              Subtotal ({totalItems} item{totalItems !== 1 ? "s" : ""})
            </span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          <div style={s.summaryRow}>
            <span>Shipping</span>
            <span style={{ color: t.accent }}>Free</span>
          </div>
          <div style={s.summaryRow}>
            <span>Tax ({(TAX_RATE * 100).toFixed(0)}%)</span>
            <span>${tax.toFixed(2)}</span>
          </div>

          <div style={s.summaryTotal}>
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </div>

          <button style={s.checkoutBtn} onClick={() => setPage("Checkout")}>
            Proceed to checkout
          </button>
          <button style={s.continueBtn} onClick={() => setPage("Home")}>
            Continue shopping
          </button>
        </div>
      </div>
    </div>
  );
}
