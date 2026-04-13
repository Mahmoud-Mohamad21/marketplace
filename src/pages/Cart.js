import React, { useState } from "react";

/* ─── Product Data ─── */
// Ensure your product objects include an 'image' key with a URL string.
const STORE_PRODUCTS = [
  { id: 1, name: "Air Max Pulse", price: 149, emoji: "👟", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=400" },
  { id: 2, name: "Dri-FIT Run Tee", price: 45, emoji: "👕", image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&q=80&w=400" },
];

export default function StoreApp() {
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [darkMode] = useState(false);

  // Theme configuration (matching your 't' variable)
  const t = {
    bg: darkMode ? "#121212" : "#ffffff",
    text: darkMode ? "#ffffff" : "#1a1a1a",
    textMid: darkMode ? "#a0a0a0" : "#666666",
    accent: "#ff6b00",
    accent2: "#ff9100",
    accentRGB: "255, 107, 0",
    border: darkMode ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.08)",
  };

  const addToCart = (product) => {
    const existing = cart.find((item) => item.id === product.id);
    if (existing) {
      setCart(cart.map((item) => (item.id === product.id ? { ...item, qty: item.qty + 1 } : item)));
    } else {
      setCart([...cart, { ...product, qty: 1 }]);
    }
    setIsCartOpen(true); // Auto-open sidebar when adding
  };

  return (
    <div style={{ background: t.bg, minHeight: "100vh", color: t.text, fontFamily: "'Jost', sans-serif" }}>
      {/* ─── Main Navbar ─── */}
      <nav style={{ padding: "20px", display: "flex", justifyContent: "space-between", borderBottom: `1px solid ${t.border}` }}>
        <h2 style={{ margin: 0 }}>Gemini Store</h2>
        <button 
          onClick={() => setIsCartOpen(true)}
          style={{ background: t.accent, color: "#fff", border: "none", padding: "8px 20px", borderRadius: 8, cursor: "pointer", fontWeight: 600 }}
        >
          Cart ({cart.reduce((s, i) => s + i.qty, 0)})
        </button>
      </nav>

      {/* ─── Product Grid ─── */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 20, padding: 40 }}>
        {STORE_PRODUCTS.map(product => (
          <div key={product.id} style={{ border: `1px solid ${t.border}`, borderRadius: 12, padding: 15, textAlign: "center" }}>
            <img src={product.image} alt={product.name} style={{ width: "100%", borderRadius: 8, marginBottom: 10 }} />
            <h4 style={{ margin: "5px 0" }}>{product.name}</h4>
            <button onClick={() => addToCart(product)} style={{ cursor: "pointer", background: "none", border: `1px solid ${t.accent}`, color: t.accent, borderRadius: 6, padding: "4px 12px" }}>
              Add to Cart
            </button>
          </div>
        ))}
      </div>

      {/* ─── Professional Sidebar Cart ─── */}
      <CartSidebar 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        cart={cart} 
        setCart={setCart} 
        t={t} 
        darkMode={darkMode}
      />
    </div>
  );
}

/* ─── Sidebar Component ─── */
function CartSidebar({ isOpen, onClose, cart, setCart, t, darkMode }) {
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  const updateQty = (index, delta) => {
    const newCart = [...cart];
    newCart[index].qty += delta;
    if (newCart[index].qty < 1) {
      newCart.splice(index, 1);
    }
    setCart(newCart);
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Background Blur Overlay */}
      <div 
        onClick={onClose}
        style={{
          position: "fixed", inset: 0, background: "rgba(0,0,0,0.3)",
          backdropFilter: "blur(6px)", zIndex: 1000,
          animation: "fadeIn 0.2s ease"
        }} 
      />

      {/* Sidebar Panel */}
      <div style={{
        position: "fixed", top: 0, right: 0, bottom: 0,
        width: "100%", maxWidth: "420px",
        background: t.bg, borderLeft: `1px solid ${t.border}`,
        boxShadow: "-10px 0 40px rgba(0,0,0,0.15)",
        zIndex: 1001, display: "flex", flexDirection: "column",
        animation: "slideIn 0.3s cubic-bezier(0.25, 1, 0.5, 1)"
      }}>
        
        {/* Header */}
        <div style={{ padding: "24px 20px", borderBottom: `1px solid ${t.border}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <h3 style={{ margin: 0, fontSize: 22, fontWeight: 700 }}>My Cart</h3>
          <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer", color: t.textMid, fontSize: 24 }}>×</button>
        </div>

        {/* List of Items */}
        <div style={{ flex: 1, overflowY: "auto", padding: "20px" }}>
          {cart.length === 0 ? (
            <div style={{ textAlign: "center", paddingTop: 50, color: t.textMid }}>Your cart is empty.</div>
          ) : (
            cart.map((item, index) => (
              <div key={item.id} style={{ display: "flex", gap: 15, marginBottom: 20, alignItems: "center" }}>
                {/* Product Image */}
                <div style={{ width: 80, height: 80, borderRadius: 10, overflow: "hidden", background: "#f5f5f5", flexShrink: 0 }}>
                  <img 
                    src={item.image || ""} 
                    alt={item.name} 
                    style={{ width: "100%", height: "100%", objectFit: "cover" }} 
                    onError={(e) => { e.target.style.display='none'; e.target.nextSibling.style.display='block'; }}
                  />
                  <span style={{ display: 'none', fontSize: 30, textAlign: 'center', lineHeight: '80px' }}>{item.emoji}</span>
                </div>

                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600, fontSize: 15, marginBottom: 4 }}>{item.name}</div>
                  <div style={{ color: t.accent, fontWeight: 700, fontSize: 14, marginBottom: 10 }}>${item.price}</div>
                  
                  {/* Quantity Controls */}
                  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <div style={{ display: "flex", alignItems: "center", border: `1px solid ${t.border}`, borderRadius: 6, overflow: "hidden" }}>
                      <button onClick={() => updateQty(index, -1)} style={{ padding: "4px 10px", border: "none", background: "none", cursor: "pointer", color: t.text }}>-</button>
                      <span style={{ padding: "0 5px", fontSize: 13, fontWeight: 600 }}>{item.qty}</span>
                      <button onClick={() => updateQty(index, 1)} style={{ padding: "4px 10px", border: "none", background: "none", cursor: "pointer", color: t.text }}>+</button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer with Subtotal */}
        {cart.length > 0 && (
          <div style={{ padding: "24px 20px", borderTop: `1px solid ${t.border}`, background: darkMode ? "#1a1a1a" : "#fafafa" }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 20 }}>
              <span style={{ fontWeight: 500, color: t.textMid }}>Subtotal</span>
              <span style={{ fontWeight: 700, fontSize: 20 }}>${totalPrice.toFixed(2)}</span>
            </div>
            <button style={{
              width: "100%", padding: "18px", borderRadius: 12, border: "none",
              background: `linear-gradient(135deg, ${t.accent}, ${t.accent2})`,
              color: "#fff", fontWeight: 700, fontSize: 16, cursor: "pointer",
              boxShadow: `0 4px 15px rgba(${t.accentRGB}, 0.3)`
            }}>
              Checkout Now
            </button>
          </div>
        )}

        <style>{`
          @keyframes slideIn { from { transform: translateX(100%); } to { transform: translateX(0); } }
          @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        `}</style>
      </div>
    </>
  );
}