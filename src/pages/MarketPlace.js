import { useState } from "react";
import electroslab from "../images/electroslab.jpg";
import katranji from "../images/katranji.jpg";
import store3 from "../images/store3.jpg";
import nike from "../images/nike.jpg";
import adidas from "../images/adidas.jpg";
import ayoub from "../images/ayoub.jpg";
import knaan from "../images/knaan.jpg";
import lcwalkiki from "../images/lcwalkiki.jpg";
import burgerking from "../images/burgerking.jpg";
import adiddasstore from "../images/adiddasstore.jpg";
import nikess from "../images/nikess.png";
import greens from "../images/greens.jpg";
import mobilestore from "../images/mobilestore.jpg";
import drop from "../images/drop.jpg";
import akkad from "../images/akkad.jpg";
import burgero from "../images/burgero.jpg";
import dior from "../images/dior.jpg";
import chanel from "../images/chanel.jpg";
import HM from "../images/HM.jpg";
import zara from "../images/zara.jpg";
import electric from "../images/electric.jpg";
import waikiki from "../images/waikiki.jpg";
import king from "../images/king.jpg";
import katranjis from "../images/katranjis.jpg";
import cake from "../images/cake.jpg";
import StoreOverlay from "./StoreOverlay";






const stores = [
  {
    id: 1,
    name: "Nike ",
    category: "Fashion",
    description:
      "A global sportswear brand known for innovative athletic footwear, apparel, and performance gear with cutting design.",
    rating: 4.8,
    reviews: 342,
    status: "Open",
    tier: "Pro",
    tags: ["athletic", "fashion", "footwear"],
    accent: "#22b2c5",
    bgimg: nikess,
    featured: false,
  },
  {
    id: 2,
    name: "Adidas ",
    category: "Fashion",
    description:
      "A global sportswear brand known for innovative athletic footwear, apparel, and performance gear with cutting design.",
    rating: 4.6,
    reviews: 218,
    status: "Open",
    tier: "Enterprise",
    tags: ["athletic", "fashion", "footwear"],
    accent: "#22b2c5",
    bgimg: adiddasstore,
    featured: true,
  },
  {
    id: 3,
    name: "Electros Lab",
    category: "Electronics",
    description:
      "Your destination for modern electronics and tech essentials. shop the newest gadgets, accessories , and electronic devices.",
    rating: 4.7,
    reviews: 567,
    status: "Open",
    tier: "Enterprise",
    tags: ["Tech", "Gadgets", "Smart Home"],
    accent: "#f63b3b",
    bgimg: electric,
    featured: false,
  },
  {
    id: 4,
    name: "Greens",
    category: "Coffee Shop",
    description:
      "A cozy coffee shop serving freshly brewed coffee, delicious pastries, and warm atmosphere for relaxing moments daily.",
    rating: 4.9,
    reviews: 189,
    status: "Closed",
    tier: "Pro",
    tags: ["coffee", "latte", "espresso"],
    accent: "#ec4899",
    bgimg: greens,
    featured: false,
  },
  {
    id: 5,
    name: "Ayoub computers",
    category: "Electronics",
    description:
      "A modern computer store offering laptops, desktops, accessories, repair, and reliable tech solutions for everyday needs.",
    rating: 4.5,
    reviews: 134,
    status: "Open",
    tier: "Pro",
    tags: ["laptops", "computers", "PC"],
    accent: "#a855f7",
    bgimg: mobilestore,
    featured: false,
  },
  {
    id: 6,
    name: "Kanaan Sweets",
    category: "Bakery",
    description:
      "A cake store offering freshly baked cakes, custom designs, and delicious desserts for every celebration and occasion.",
    rating: 4.7,
    reviews: 421,
    status: "Open",
    tier: "Basic",
    tags: ["cakes", "chocolate", "sweets"],
    accent: "#f97316",
    bgimg: cake,
    featured: false,
  },
  {
    id: 7,
    name: "Lc Waikiki",
    category: "Fashion",
    description:
      "A fashion retail brand offering affordable clothing, shoes, and accessories for men , women, and children.",
    rating: 4.4,
    reviews: 298,
    status: "Open",
    tier: "Pro",
    tags: ["clothing", "shoes", "men"],
    accent: "#06b6d4",
    bgimg: waikiki,
    featured: false,
  },
  {
    id: 8,
    name: "Burger King",
    category: "Food & Beverage",
    description:
      "A fast food restaurant serving flame-grilled burgers, fries, chicken, meat and quick meals for everyone daily.",
    rating: 4.6,
    reviews: 512,
    status: "Open",
    tier: "Enterprise",
    tags: ["burger", "fries", "chicken"],
    accent: "#10b981",
    bgimg: king,
    featured: false,
  },
  {
    id: 9,
    name: "Katranji Electronics",
    category: "Electronics",
    description:
      "Your destination for modern electronics and tech essentials. shop the newest gadgets, accessories , and electronic devices.",
    rating: 4.7,
    reviews: 567,
    status: "Open",
    tier: "Enterprise",
    tags: ["Tech", "Gadgets", "Smart Home"],
    accent: "#3b82f6",
    bgimg: katranjis,
    featured: false,
  },
  {
    id: 10,
    name: "Al Akkad",
    category: "Food & Beverage",
    description:
      "Refreshing cocktail juice store offering vibrant blends, fresh fruits, exotic flavors, handcrafted drinks, and energizing beverages.",
    rating: 4.7,
    reviews: 567,
    status: "Open",
    tier: "Enterprise",
    tags: ["Avocado", "fruit", "Cocktail"],
    accent: "#3b82f6",
    bgimg: akkad,
    featured: false,
  },
  {
    id: 11,
    name: "Drop",
    category: "Coffee Shop",
    description:
      "A cozy coffee shop serving freshly brewed coffee, delicious pastries, and warm atmosphere for relaxing moments daily.",
    rating: 4.7,
    reviews: 567,
    status: "Open",
    tier: "Enterprise",
    tags: ["espresson", "nescaffee", "latte"],
    accent: "#3b82f6",
    bgimg: drop,
    featured: false,
  },
  {
    id: 12,
    name: "Burgero",
    category: "Food & Beverage",
    description:
      "A fast food restaurant serving flame-grilled burgers, fries, chicken, meat and quick meals for everyone daily.",
    rating: 4.7,
    reviews: 567,
    status: "Open",
    tier: "Enterprise",
    tags: ["chicken", "burger", "meat"],
    accent: "#3b82f6",
    bgimg: burgero,
    featured: false,
  },
  {
    id: 13,
    name: "Zara",
    category: "Fashion",
    description:
      "A fast food restaurant serving flame-grilled burgers, fries, chicken, meat and quick meals for everyone daily.",
    rating: 4.7,
    reviews: 567,
    status: "Open",
    tier: "Enterprise",
    tags: ["clothes", "women", "men"],
    accent: "#3b82f6",
    bgimg: zara,
    featured: false,
  },
  {
    id: 14,
    name: "H & M",
    category: "Fashion",
    description:
      "A fast food restaurant serving flame-grilled burgers, fries, chicken, meat and quick meals for everyone daily.",
    rating: 4.7,
    reviews: 567,
    status: "Open",
    tier: "Enterprise",
    tags: ["clothes", "women", "men"],
    accent: "#3b82f6",
    bgimg: HM,
    featured: false,
  },
  {
    id: 15,
    name: "chanel",
    category: "Perfume and cosmetics",
    description:
      "A fast food restaurant serving flame-grilled burgers, fries, chicken, meat and quick meals for everyone daily.",
    rating: 4.7,
    reviews: 567,
    status: "Open",
    tier: "Enterprise",
    tags: ["perfume", "mmen", "women"],
    accent: "#3b82f6",
    bgimg: chanel,
    featured: false,
  },
  {
    id: 16,
    name: "Dior",
    category: "Perfume and cosmetics",
    description:
      "A fast food restaurant serving flame-grilled burgers, fries, chicken, meat and quick meals for everyone daily.",
    rating: 4.7,
    reviews: 567,
    status: "Open",
    tier: "Enterprise",
    tags: ["perfume", "mmen", "women"],
    accent: "#3b82f6",
    bgimg: dior,
    featured: false,
  },
];

const categories = [
  "All",
  "Food & Beverage",
  "Electronics",
  "Fashion",
  "Bakery",
   "Coffee Shop",
   "Perfume and cosmetics",
];





































const tierColors = {
  Basic: {
    bg: "rgba(100,100,100,0.15)",
    text: "#9ca3af",
    border: "rgba(100,100,100,0.3)",
  },
  Pro: {
    bg: "rgba(168,85,247,0.15)",
    text: "#c084fc",
    border: "rgba(168,85,247,0.35)",
  },
  Enterprise: {
    bg: "rgba(59,130,246,0.15)",
    text: "#60a5fa",
    border: "rgba(59,130,246,0.35)",
  },
};

function StarRating({ rating }) {
  return (
    <span style={{ display: "inline-flex", gap: "2px", alignItems: "center" }}>
      {[1, 2, 3, 4, 5].map((s) => (
        <svg
          key={s}
          width="12"
          height="12"
          viewBox="0 0 12 12"
          fill={s <= Math.round(rating) ? "#f59e0b" : "rgba(245,158,11,0.25)"}
        >
          <polygon points="6,1 7.5,4.5 11.5,5 8.5,7.8 9.5,11.5 6,9.5 2.5,11.5 3.5,7.8 0.5,5 4.5,4.5" />
        </svg>
      ))}
    </span>
  );
}

function StoreCard({ store, liked, onLike, delay, darkMode, onVisit }) {
  const [hovered, setHovered] = useState(false);
  const tierStyle = tierColors[store.tier];

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: darkMode ? "rgba(255,255,255,0.03)" : "#ffffff",
        border: hovered
          ? `1px solid ${store.accent}66`
          : `1px solid ${darkMode ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.08)"}`,
        borderRadius: "20px",
        overflow: "hidden",
        cursor: "pointer",
        transition: "all 0.35s cubic-bezier(0.4,0,0.2,1)",
        transform: hovered
          ? "translateY(-6px) scale(1.01)"
          : "translateY(0) scale(1)",
        boxShadow: hovered
          ? `0 20px 60px ${store.accent}22, 0 0 0 1px ${store.accent}33`
          : darkMode
            ? "0 4px 20px rgba(0,0,0,0.3)"
            : "0 4px 24px rgba(0,0,0,0.08)",
        animation: `fadeSlideUp 0.5s ease both`,
        animationDelay: `${delay}ms`,
        position: "relative",
        flexShrink: 0,
      }}
    >
      {store.featured && (
        <div
          style={{
            position: "absolute",
            top: 14,
            left: 14,
            zIndex: 3,
            background: "linear-gradient(135deg, #f59e0b, #ef4444)",
            color: "#fff",
            fontSize: "10px",
            fontWeight: 700,
            padding: "3px 10px",
            borderRadius: "20px",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            boxShadow: "0 2px 12px rgba(245,158,11,0.5)",
          }}
        >
          ✦ Featured
        </div>
      )}

      <button
        onClick={(e) => {
          e.stopPropagation();
          onLike(store.id);
        }}
        style={{
          position: "absolute",
          top: 14,
          right: 14,
          zIndex: 3,
          background: liked ? "rgba(239,68,68,0.2)" : "rgba(0,0,0,0.4)",
          border: liked
            ? "1px solid rgba(239,68,68,0.5)"
            : "1px solid rgba(255,255,255,0.1)",
          borderRadius: "50%",
          width: 34,
          height: 34,
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transition: "all 0.2s",
          transform: liked ? "scale(1.15)" : "scale(1)",
          backdropFilter: "blur(8px)",
        }}
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill={liked ? "#ef4444" : "none"}
          stroke={liked ? "#ef4444" : "#fff"}
          strokeWidth="2"
        >
          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
        </svg>
      </button>

      <div
        style={{
          height: 160,
          background: "#111",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: `radial-gradient(ellipse at 30% 50%, ${store.accent}20 0%, transparent 65%)`,
          }}
        />
        <img
          src={store.bgimg}
          alt={store.name}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transform: hovered ? "scale(1.1)" : "scale(1)",
            transition: "transform 0.4s ease",
            position: "absolute",
            inset: 0,
            filter: darkMode ? "none" : "brightness(0.88)",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: 10,
            left: 14,
            display: "flex",
            gap: 6,
          }}
        >
          <span
            style={{
              background:
                store.status === "Open"
                  ? "rgba(34,197,94,0.2)"
                  : "rgba(239,68,68,0.2)",
              color: store.status === "Open" ? "#4ade80" : "#f87171",
              border: `1px solid ${store.status === "Open" ? "rgba(34,197,94,0.4)" : "rgba(239,68,68,0.4)"}`,
              fontSize: 11,
              padding: "3px 10px",
              borderRadius: 20,
              fontWeight: 600,
              display: "flex",
              alignItems: "center",
              gap: 4,
              backdropFilter: "blur(6px)",
            }}
          >
            <span
              style={{
                width: 6,
                height: 6,
                borderRadius: "50%",
                background: store.status === "Open" ? "#4ade80" : "#f87171",
                display: "inline-block",
              }}
            />
            {store.status}
          </span>
          <span
            style={{
              background: tierStyle.bg,
              color: tierStyle.text,
              border: `1px solid ${tierStyle.border}`,
              fontSize: 11,
              padding: "3px 10px",
              borderRadius: 20,
              fontWeight: 600,
              backdropFilter: "blur(6px)",
            }}
          >
            {store.tier}
          </span>
        </div>
      </div>

      <div style={{ padding: "18px 20px 20px" }}>
        <div style={{ marginBottom: 4 }}>
          <span
            style={{
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: store.accent,
            }}
          >
            {store.category}
          </span>
        </div>

        <h3
          style={{
            margin: "0 0 8px",
            fontSize: 18,
            fontWeight: 700,
            color: darkMode ? "#f1f5f9" : "#111827",
            letterSpacing: "-0.01em",
          }}
        >
          {store.name}
        </h3>

        <p
          style={{
            margin: "0 0 14px",
            fontSize: 13.5,
            lineHeight: 1.6,
            color: darkMode ? "rgba(241,245,249,0.55)" : "rgba(17,24,39,0.6)",
          }}
        >
          {store.description}
        </p>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            marginBottom: 14,
          }}
        >
          <StarRating rating={store.rating} />
          <span style={{ fontSize: 14, fontWeight: 700, color: "#f59e0b" }}>
            {store.rating}
          </span>
          <span
            style={{
              fontSize: 12,
              color: darkMode ? "rgba(241,245,249,0.4)" : "rgba(17,24,39,0.4)",
            }}
          >
            ({store.reviews.toLocaleString()} reviews)
          </span>
        </div>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: 6,
            marginBottom: 16,
          }}
        >
          {store.tags.map((tag) => (
            <span
              key={tag}
              style={{
                fontSize: 11,
                padding: "4px 10px",
                borderRadius: 20,
                fontWeight: 500,
                background: darkMode
                  ? "rgba(255,255,255,0.06)"
                  : "rgba(0,0,0,0.05)",
                border: darkMode
                  ? "1px solid rgba(255,255,255,0.1)"
                  : "1px solid rgba(0,0,0,0.08)",
                color: darkMode
                  ? "rgba(241,245,249,0.6)"
                  : "rgba(17,24,39,0.55)",
              }}
            >
              {tag}
            </span>
          ))}
        </div>

        <button
          onClick={() => onVisit(store)}
          style={{
            width: "100%",
            padding: "10px 0",
            borderRadius: 12,
            fontSize: 13,
            fontWeight: 600,
            cursor: "pointer",
            letterSpacing: "0.02em",
            transition: "all 0.25s cubic-bezier(0.4,0,0.2,1)",
            background: hovered
              ? store.accent
              : darkMode
                ? "rgba(255,255,255,0.06)"
                : "rgba(0,0,0,0.05)",
            border: `1px solid ${hovered ? store.accent : darkMode ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.09)"}`,
            color: hovered
              ? "#000"
              : darkMode
                ? "rgba(241,245,249,0.7)"
                : "rgba(17,24,39,0.65)",
          }}
        >
          {hovered ? "Visit Store →" : "View Store"}
        </button>
      </div>
    </div>
  );
}

// ── Only two things changed from your original: ──────────────────
// 1. Added `onAddToCart` and `setPage` to props
// 2. Passed `onAddToCart` and `onGoToCart` to StoreOverlay
export default function Marketplace({ darkMode, onAddToCart, setPage }) {
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [liked, setLiked] = useState(new Set());
  const [sortBy, setSortBy] = useState("featured");
  const [showLikedOnly, setShowLikedOnly] = useState(false);
  const [filterOpen, setFilterOpen] = useState(false);
  const [selectedStore, setSelectedStore] = useState(null);

  const c = {
    text: darkMode ? "#f1f5f9" : "#111827",
    textMid: darkMode ? "rgba(241,245,249,0.55)" : "rgba(17,24,39,0.6)",
    textSoft: darkMode ? "rgba(241,245,249,0.35)" : "rgba(17,24,39,0.38)",
    cardBg: darkMode ? "rgba(255,255,255,0.04)" : "#ffffff",
    cardBorder: darkMode ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.08)",
    inputBg: darkMode ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.04)",
    inputBorder: darkMode ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.1)",
    pillBg: darkMode ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.05)",
    pillBorder: darkMode ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.08)",
    pillText: darkMode ? "rgba(241,245,249,0.55)" : "rgba(17,24,39,0.55)",
    dropdownBg: darkMode ? "#0f1623" : "#ffffff",
    dropdownBorder: darkMode ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.1)",
    orb1: darkMode ? "rgba(99,102,241,0.08)" : "rgba(99,102,241,0.05)",
    orb2: darkMode ? "rgba(236,72,153,0.06)" : "rgba(236,72,153,0.04)",
    orb3: darkMode ? "rgba(34,197,94,0.05)" : "rgba(34,197,94,0.04)",
    liveBadgeBg: darkMode ? "rgba(99,102,241,0.12)" : "rgba(99,102,241,0.08)",
    liveBadgeBorder: darkMode
      ? "rgba(99,102,241,0.25)"
      : "rgba(99,102,241,0.2)",
    liveBadgeText: darkMode ? "#a5b4fc" : "#6366f1",
    statBg: darkMode ? "rgba(255,255,255,0.04)" : "rgba(0,0,0,0.04)",
    statBorder: darkMode ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.08)",
    scrollTrack: darkMode ? "#080c14" : "#f1f5f9",
    scrollThumb: darkMode ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.12)",
  };

  const toggleLike = (id) => {
    setLiked((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  let filtered = stores.filter((s) => {
    const matchCat = activeCategory === "All" || s.category === activeCategory;
    const matchSearch =
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.description.toLowerCase().includes(search.toLowerCase()) ||
      s.tags.some((tag) => tag.toLowerCase().includes(search.toLowerCase()));
    const matchLiked = !showLikedOnly || liked.has(s.id);
    return matchCat && matchSearch && matchLiked;
  });

  if (sortBy === "rating")
    filtered = [...filtered].sort((a, b) => b.rating - a.rating);
  else if (sortBy === "reviews")
    filtered = [...filtered].sort((a, b) => b.reviews - a.reviews);
  else if (sortBy === "name")
    filtered = [...filtered].sort((a, b) => a.name.localeCompare(b.name));
  else
    filtered = [...filtered].sort(
      (a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0),
    );

  const openCount = stores.filter((s) => s.status === "Open").length;

  return (
    <div
      style={{
        minHeight: "100vh",
        fontFamily: "'Sora', 'DM Sans', system-ui, sans-serif",
        color: c.text,
        overflowX: "hidden",
        transition: "color 0.3s",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Sora:wght@300;400;500;600;700;800&display=swap');
        @keyframes fadeSlideUp {
          from { opacity: 0; transform: translateY(24px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes float {
          0%,100% { transform: translateY(0px); }
          50%      { transform: translateY(-8px); }
        }
        @keyframes pulse-glow {
          0%,100% { opacity: 0.4; }
          50%      { opacity: 0.8; }
        }
        ::-webkit-scrollbar       { width: 6px; }
        ::-webkit-scrollbar-track { background: ${c.scrollTrack}; }
        ::-webkit-scrollbar-thumb { background: ${c.scrollThumb}; border-radius: 3px; }
        input:focus, button:focus { outline: none; }
        * { box-sizing: border-box; }
      `}</style>

      {/* Ambient orbs */}
      <div
        style={{
          position: "fixed",
          inset: 0,
          pointerEvents: "none",
          zIndex: 0,
        }}
      >
        {[
          { top: "10%", left: "5%", w: 500, h: 500, bg: c.orb1, dur: "8s" },
          {
            top: "40%",
            right: "0%",
            w: 600,
            h: 600,
            bg: c.orb2,
            dur: "10s",
            rev: true,
          },
          {
            bottom: "10%",
            left: "30%",
            w: 400,
            h: 400,
            bg: c.orb3,
            dur: "12s",
          },
        ].map((orb, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              top: orb.top,
              left: orb.left,
              right: orb.right,
              bottom: orb.bottom,
              width: orb.w,
              height: orb.h,
              borderRadius: "50%",
              background: `radial-gradient(circle, ${orb.bg} 0%, transparent 70%)`,
              animation: `float ${orb.dur} ease-in-out infinite ${orb.rev ? "reverse" : ""}`,
              transition: "background 0.5s",
            }}
          />
        ))}
      </div>

      <div
        style={{
          position: "relative",
          zIndex: 1,
          maxWidth: 1280,
          margin: "0 auto",
          padding: "0 24px 80px",
        }}
      >
        {/* ── Header ── */}
        <div
          style={{
            padding: "56px 0 40px",
            animation: "fadeSlideUp 0.6s ease both",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: 20,
              marginBottom: 40,
            }}
          >
            <div>
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  background: c.liveBadgeBg,
                  border: `1px solid ${c.liveBadgeBorder}`,
                  borderRadius: 20,
                  padding: "5px 14px",
                  marginBottom: 16,
                  fontSize: 12,
                  color: c.liveBadgeText,
                  fontWeight: 600,
                  letterSpacing: "0.06em",
                  transition: "background 0.3s, color 0.3s",
                }}
              >
                <span
                  style={{
                    width: 6,
                    height: 6,
                    borderRadius: "50%",
                    background: "#4ade80",
                    display: "inline-block",
                    animation: "pulse-glow 2s ease infinite",
                  }}
                />
                {openCount} STORES LIVE NOW
              </div>

              <h1
                style={{
                  margin: 0,
                  fontSize: "clamp(36px, 5vw, 60px)",
                  fontWeight: 800,
                  letterSpacing: "-0.03em",
                  lineHeight: 1.05,
                }}
              >
                <span style={{ color: c.text, transition: "color 0.3s" }}>
                  Discover
                </span>{" "}
                <span
                  style={{
                    background:
                      "linear-gradient(135deg, #818cf8, #ec4899, #f59e0b)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  Marketplace
                </span>
              </h1>
              <p
                style={{
                  margin: "12px 0 0",
                  fontSize: 16,
                  color: c.textMid,
                  fontWeight: 400,
                  transition: "color 0.3s",
                }}
              >
                {stores.length} unique stores from independent creators
                worldwide
              </p>
            </div>

            <div style={{ display: "flex", gap: 12 }}>
              {[
                { label: "Stores", value: stores.length },
                { label: "Reviews", value: "2.7k+" },
                { label: "Categories", value: categories.length - 1 },
              ].map((stat) => (
                <div
                  key={stat.label}
                  style={{
                    background: c.statBg,
                    border: `1px solid ${c.statBorder}`,
                    borderRadius: 14,
                    padding: "14px 20px",
                    textAlign: "center",
                    transition: "background 0.3s, border-color 0.3s",
                  }}
                >
                  <div
                    style={{
                      fontSize: 22,
                      fontWeight: 700,
                      color: c.text,
                      transition: "color 0.3s",
                    }}
                  >
                    {stat.value}
                  </div>
                  <div
                    style={{
                      fontSize: 11,
                      color: c.textSoft,
                      marginTop: 2,
                      fontWeight: 500,
                      letterSpacing: "0.05em",
                      textTransform: "uppercase",
                      transition: "color 0.3s",
                    }}
                  >
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ── Search + Filter ── */}
          <div
            style={{
              display: "flex",
              gap: 12,
              marginBottom: 24,
              flexWrap: "wrap",
            }}
          >
            <div
              style={{
                flex: 1,
                minWidth: 260,
                position: "relative",
                background: c.inputBg,
                border: `1px solid ${c.inputBorder}`,
                borderRadius: 14,
                display: "flex",
                alignItems: "center",
                padding: "0 18px",
                gap: 12,
                transition: "background 0.3s, border-color 0.3s",
              }}
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke={c.textSoft}
                strokeWidth="2"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.35-4.35" />
              </svg>
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search stores, tags, or descriptions..."
                style={{
                  flex: 1,
                  background: "transparent",
                  border: "none",
                  color: c.text,
                  fontSize: 14,
                  padding: "14px 0",
                  caretColor: "#818cf8",
                  transition: "color 0.3s",
                }}
              />
              {search && (
                <button
                  onClick={() => setSearch("")}
                  style={{
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    color: c.textSoft,
                    fontSize: 18,
                    padding: 0,
                  }}
                >
                  ×
                </button>
              )}
            </div>

            <div style={{ position: "relative" }}>
              <button
                onClick={() => setFilterOpen(!filterOpen)}
                style={{
                  height: "100%",
                  minHeight: 50,
                  padding: "0 20px",
                  background: filterOpen
                    ? "rgba(129,140,248,0.2)"
                    : c.inputBg,
                  border: filterOpen
                    ? "1px solid rgba(129,140,248,0.5)"
                    : `1px solid ${c.inputBorder}`,
                  borderRadius: 14,
                  color: filterOpen ? "#a5b4fc" : c.textMid,
                  cursor: "pointer",
                  fontSize: 13,
                  fontWeight: 600,
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  transition: "all 0.2s",
                }}
              >
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
                </svg>
                Filters
              </button>

              {filterOpen && (
                <div
                  style={{
                    position: "absolute",
                    top: "calc(100% + 10px)",
                    right: 0,
                    background: c.dropdownBg,
                    border: `1px solid ${c.dropdownBorder}`,
                    borderRadius: 14,
                    padding: 16,
                    zIndex: 100,
                    minWidth: 220,
                    boxShadow: "0 20px 60px rgba(0,0,0,0.25)",
                    animation: "fadeSlideUp 0.2s ease both",
                    transition: "background 0.3s",
                  }}
                >
                  <p
                    style={{
                      margin: "0 0 12px",
                      fontSize: 11,
                      fontWeight: 700,
                      color: c.textSoft,
                      letterSpacing: "0.08em",
                      textTransform: "uppercase",
                    }}
                  >
                    Sort by
                  </p>
                  {[
                    ["featured", "Featured"],
                    ["rating", "Top Rated"],
                    ["reviews", "Most Reviewed"],
                    ["name", "Name A–Z"],
                  ].map(([val, label]) => (
                    <button
                      key={val}
                      onClick={() => {
                        setSortBy(val);
                        setFilterOpen(false);
                      }}
                      style={{
                        display: "block",
                        width: "100%",
                        padding: "9px 12px",
                        marginBottom: 4,
                        background:
                          sortBy === val
                            ? "rgba(129,140,248,0.15)"
                            : "transparent",
                        border:
                          sortBy === val
                            ? "1px solid rgba(129,140,248,0.3)"
                            : "1px solid transparent",
                        borderRadius: 8,
                        color: sortBy === val ? "#a5b4fc" : c.textMid,
                        cursor: "pointer",
                        fontSize: 13,
                        textAlign: "left",
                        fontWeight: sortBy === val ? 600 : 400,
                        transition: "all 0.15s",
                      }}
                    >
                      {label}
                    </button>
                  ))}
                  <div
                    style={{
                      borderTop: `1px solid ${c.dropdownBorder}`,
                      marginTop: 12,
                      paddingTop: 12,
                    }}
                  >
                    <button
                      onClick={() => {
                        setShowLikedOnly(!showLikedOnly);
                        setFilterOpen(false);
                      }}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 8,
                        width: "100%",
                        padding: "9px 12px",
                        background: showLikedOnly
                          ? "rgba(239,68,68,0.12)"
                          : "transparent",
                        border: showLikedOnly
                          ? "1px solid rgba(239,68,68,0.3)"
                          : "1px solid transparent",
                        borderRadius: 8,
                        color: showLikedOnly ? "#f87171" : c.textMid,
                        cursor: "pointer",
                        fontSize: 13,
                        textAlign: "left",
                        transition: "all 0.15s",
                      }}
                    >
                      <svg
                        width="13"
                        height="13"
                        viewBox="0 0 24 24"
                        fill={showLikedOnly ? "#f87171" : "none"}
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                      </svg>
                      Wishlist only {liked.size > 0 && `(${liked.size})`}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* ── Category pills ── */}
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                style={{
                  padding: "8px 18px",
                  background:
                    activeCategory === cat
                      ? "linear-gradient(135deg, #818cf8, #a855f7)"
                      : c.pillBg,
                  border:
                    activeCategory === cat
                      ? "1px solid rgba(129,140,248,0.5)"
                      : `1px solid ${c.pillBorder}`,
                  borderRadius: 24,
                  color: activeCategory === cat ? "#fff" : c.pillText,
                  fontSize: 13,
                  fontWeight: activeCategory === cat ? 600 : 400,
                  cursor: "pointer",
                  transition: "all 0.2s",
                  boxShadow:
                    activeCategory === cat
                      ? "0 4px 16px rgba(129,140,248,0.35)"
                      : "none",
                  whiteSpace: "nowrap",
                }}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* ── Results bar ── */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: 24,
          }}
        >
          <p
            style={{
              margin: 0,
              fontSize: 14,
              color: c.textSoft,
              transition: "color 0.3s",
            }}
          >
            Showing{" "}
            <span style={{ color: "#818cf8", fontWeight: 600 }}>
              {filtered.length}
            </span>{" "}
            store{filtered.length !== 1 ? "s" : ""}
            {activeCategory !== "All" && (
              <span>
                {" "}
                in <span style={{ color: c.text }}>{activeCategory}</span>
              </span>
            )}
            {search && (
              <span>
                {" "}
                matching "{<span style={{ color: c.text }}>{search}</span>}"
              </span>
            )}
          </p>
          {liked.size > 0 && (
            <span
              style={{
                fontSize: 12,
                color: "#f87171",
                background: "rgba(239,68,68,0.1)",
                border: "1px solid rgba(239,68,68,0.25)",
                padding: "4px 12px",
                borderRadius: 20,
                fontWeight: 600,
              }}
            >
              ♥ {liked.size} saved
            </span>
          )}
        </div>

        {/* ── Grid ── */}
        {filtered.length > 0 ? (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(290px, 1fr))",
              gap: 22,
            }}
          >
            {filtered.map((store, i) => (
              <StoreCard
                key={store.id}
                store={store}
                liked={liked.has(store.id)}
                onLike={toggleLike}
                delay={i * 60}
                darkMode={darkMode}
                onVisit={setSelectedStore}
              />
            ))}
          </div>
        ) : (
          <div
            style={{
              textAlign: "center",
              padding: "80px 20px",
              color: c.textSoft,
            }}
          >
            <div style={{ fontSize: 56, marginBottom: 16 }}>🔍</div>
            <p style={{ fontSize: 18, fontWeight: 600, color: c.textMid }}>
              No stores found
            </p>
            <p style={{ fontSize: 14 }}>
              Try adjusting your search or filters
            </p>
            <button
              onClick={() => {
                setSearch("");
                setActiveCategory("All");
                setShowLikedOnly(false);
              }}
              style={{
                marginTop: 16,
                padding: "10px 24px",
                background: "rgba(129,140,248,0.15)",
                border: "1px solid rgba(129,140,248,0.3)",
                borderRadius: 12,
                color: "#a5b4fc",
                cursor: "pointer",
                fontSize: 14,
                fontWeight: 600,
              }}
            >
              Clear all filters
            </button>
          </div>
        )}
      </div>

      {/* ── StoreOverlay — now with onAddToCart and onGoToCart wired up ── */}
      {selectedStore && (
        <StoreOverlay
          store={selectedStore}
          darkMode={darkMode}
          onClose={() => setSelectedStore(null)}
          onAddToCart={onAddToCart}
          onGoToCart={() => setPage("Cart")}
        />
      )}
    </div>
  );
}