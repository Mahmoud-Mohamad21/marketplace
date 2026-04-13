import React, { useEffect, useState, useRef } from "react";
import GuestThreeScene from "../scenes/GuestThreeScene";
import store1 from "../images/store1.jpg";
import store2 from "../images/store2.jpg";
import store3 from "../images/store3.jpg";
import product1 from "../images/product1.jpg";
import product2 from "../images/product2.jpg";
import product3 from "../images/product3.jpg";

export const STORE_CARDS = [
  {
    image: store1,
    fallbackBg: "#FAEEDA",
    fallbackEmoji: "🍎",
    name: "Nike",
    meta: "Sporting Goods · 312 products",
    badge: "Top seller",
    badgeType: "top",
  },
  {
    image: store2,
    fallbackBg: "#E1F5EE",
    fallbackEmoji: "🏺",
    name: "Electros Lab",
    meta: "Electronics · 87 products",
    badge: "New",
    badgeType: "new",
  },
  {
    image: store3,
    fallbackBg: "#EEEDFE",
    fallbackEmoji: "🧣",
    name: "Greens",
    meta: "Coffee Shop · 540 products",
    badge: "Top seller",
    badgeType: "top",
  },
];

export const PRODUCT_CARDS = [
  {
    image: product1,
    fallbackBg: "#FAECE7",
    fallbackEmoji: "👜",
    name: "Linen tote",
    price: "$7",
  },
  {
    image: product2,
    fallbackBg: "#E1F5EE",
    fallbackEmoji: "☕",
    name: "Ceramic mug",
    price: "$15",
  },
  {
    image: product3,
    fallbackBg: "#EEEDFE",
    fallbackEmoji: "🧤",
    name: "Knit scarf",
    price: "$9",
  },
];

// Extended trending stores (includes the original 3 + extras for marquee)
const TRENDING_STORES_ALL = [
  {
    fallbackBg: "#FAEEDA",
    fallbackEmoji: "🍎",
    name: "Nike",
    category: "Sporting Goods",
    products: 312,
    rating: 4.9,
  },
  {
    fallbackBg: "#E1F5EE",
    fallbackEmoji: "🏺",
    name: "Electros Lab",
    category: "Electronics",
    products: 87,
    rating: 4.7,
  },
  {
    fallbackBg: "#EEEDFE",
    fallbackEmoji: "🧣",
    name: "Greens",
    category: "Coffee Shop",
    products: 540,
    rating: 4.8,
  },
  {
    fallbackBg: "#FFF0F5",
    fallbackEmoji: "🌸",
    name: "Bloom Studio",
    category: "Wellness",
    products: 203,
    rating: 4.6,
  },
  {
    fallbackBg: "#F0F4FF",
    fallbackEmoji: "📚",
    name: "PageTurner",
    category: "Books & Art",
    products: 1200,
    rating: 4.9,
  },
  {
    fallbackBg: "#FFF8E7",
    fallbackEmoji: "🍯",
    name: "The Pantry",
    category: "Food & Drink",
    products: 94,
    rating: 4.5,
  },
  {
    fallbackBg: "#E8F8F5",
    fallbackEmoji: "🪴",
    name: "Leaf & Co",
    category: "Home & Garden",
    products: 178,
    rating: 4.8,
  },
  {
    fallbackBg: "#FDF2FB",
    fallbackEmoji: "💄",
    name: "Velour",
    category: "Beauty",
    products: 260,
    rating: 4.7,
  },
];

// Extended trending products
const TRENDING_PRODUCTS_ALL = [
  {
    fallbackBg: "#FAECE7",
    fallbackEmoji: "👜",
    name: "Linen tote",
    price: "$7",
    store: "Bloom Studio",
    sold: "1.2k sold",
  },
  {
    fallbackBg: "#E1F5EE",
    fallbackEmoji: "☕",
    name: "Ceramic mug",
    price: "$15",
    store: "The Pantry",
    sold: "980 sold",
  },
  {
    fallbackBg: "#EEEDFE",
    fallbackEmoji: "🧤",
    name: "Knit scarf",
    price: "$9",
    store: "Greens",
    sold: "740 sold",
  },
  {
    fallbackBg: "#F0F4FF",
    fallbackEmoji: "📖",
    name: "Journal Set",
    price: "$22",
    store: "PageTurner",
    sold: "610 sold",
  },
  {
    fallbackBg: "#FFF8E7",
    fallbackEmoji: "🕯️",
    name: "Soy candle",
    price: "$18",
    store: "Leaf & Co",
    sold: "890 sold",
  },
  {
    fallbackBg: "#FDF2FB",
    fallbackEmoji: "💋",
    name: "Lip serum",
    price: "$34",
    store: "Velour",
    sold: "1.5k sold",
  },
];

const STATS = [
  { value: "2,400+", label: "Active stores" },
  { value: "140k", label: "Products" },
  { value: "18k", label: "Sellers" },
];

const FEATURES = [
  {
    emoji: "🛍️",
    title: "Curated Selection",
    desc: "Every store hand-picked for quality and authenticity.",
  },
  {
    emoji: "⚡",
    title: "Fast Delivery",
    desc: "Same-day and next-day options from local sellers.",
  },
  {
    emoji: "🔒",
    title: "Secure Payments",
    desc: "End-to-end encrypted checkout, always.",
  },
  {
    emoji: "🌱",
    title: "Eco Friendly",
    desc: "We partner with sustainable, conscious brands.",
  },
  {
    emoji: "🎯",
    title: "Smart Discovery",
    desc: "Personalised recommendations that evolve with you.",
  },
  {
    emoji: "💬",
    title: "Direct Messaging",
    desc: "Chat with sellers before you buy, always.",
  },
];

const TEAM = [
  { emoji: "👩‍💼", name: "Aria Chen", role: "CEO & Co-founder" },
  { emoji: "👨‍💻", name: "Malik Osei", role: "CTO & Co-founder" },
  { emoji: "👩‍🎨", name: "Sofía Reyes", role: "Head of Design" },
  { emoji: "👨‍📊", name: "Luca Bianchi", role: "Head of Growth" },
];

// ─── helpers ─────────────────────────────────────────────────────────────────

function useMaxWidth(bp) {
  const [matches, setMatches] = useState(
    () => typeof window !== "undefined" && window.innerWidth <= bp,
  );
  useEffect(() => {
    const mq = window.matchMedia(`(max-width: ${bp}px)`);
    const handler = (e) => setMatches(e.matches);
    mq.addEventListener("change", handler);
    setMatches(mq.matches);
    return () => mq.removeEventListener("change", handler);
  }, [bp]);
  return matches;
}

function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, visible];
}

function SectionLabel({ text, t }) {
  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 7,
        background: `rgba(${t.accentRGB},0.07)`,
        border: `0.5px solid rgba(${t.accentRGB},0.3)`,
        borderRadius: 20,
        padding: "5px 16px",
        fontSize: 11,
        fontWeight: 500,
        letterSpacing: "0.08em",
        color: t.accent,
        marginBottom: 14,
        position: "relative",
        overflow: "hidden",
      }}
    >
      <span
        style={{
          position: "absolute",
          inset: 0,
          background: `linear-gradient(90deg, transparent 0%, rgba(${t.accentRGB},0.15) 50%, transparent 100%)`,
          backgroundSize: "200% 100%",
          animation: "gh-shimmer 2.8s linear infinite",
          pointerEvents: "none",
        }}
      />
      <span
        style={{
          width: 6,
          height: 6,
          borderRadius: "50%",
          background: t.accent,
          display: "inline-block",
          boxShadow: `0 0 6px ${t.accent}`,
        }}
      />
      {text}
    </div>
  );
}

// ─── original sub-components ─────────────────────────────────────────────────

function CardImage({
  src,
  alt,
  fallbackBg,
  fallbackEmoji,
  width,
  height,
  borderRadius = 0,
}) {
  const [errored, setErrored] = useState(!src);
  const base = { width, height, borderRadius, display: "block", flexShrink: 0 };
  if (!errored && src) {
    return (
      <img
        src={src}
        alt={alt}
        onError={() => setErrored(true)}
        style={{ ...base, objectFit: "cover" }}
      />
    );
  }
  return (
    <div
      style={{
        ...base,
        background: fallbackBg,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: Math.round(Math.min(width, height) * 0.42),
      }}
    >
      {fallbackEmoji}
    </div>
  );
}

function StatPill({ value, label, t, index }) {
  return (
    <div
      style={{
        animation: `gh-fadeInUp 0.6s ease ${0.5 + index * 0.1}s both`,
        position: "relative",
        paddingRight: 20,
      }}
    >
      {index < STATS.length - 1 && (
        <span
          style={{
            position: "absolute",
            right: 0,
            top: "10%",
            height: "80%",
            width: "0.5px",
            background: `linear-gradient(to bottom, transparent, rgba(${t.accentRGB},0.3), transparent)`,
          }}
        />
      )}
      <div
        style={{
          fontSize: "clamp(1rem, 2.5vw, 1.4rem)",
          fontWeight: 600,
          color: t.accent,
          lineHeight: 1,
          fontFamily: "'Jost', sans-serif",
        }}
      >
        {value}
      </div>
      <div
        style={{
          fontSize: 11,
          color: t.textMid,
          marginTop: 3,
          letterSpacing: "0.06em",
          fontWeight: 300,
        }}
      >
        {label}
      </div>
    </div>
  );
}

function StoreCard({ card, t, index, isMobile }) {
  const [hovered, setHovered] = useState(false);
  const badgeStyle =
    card.badgeType === "new"
      ? { background: "rgba(29,158,117,0.13)", color: "#0b5e47" }
      : { background: `rgba(${t.accentRGB},0.11)`, color: t.accent };
  const animKey = isMobile
    ? `gh-fadeInUp 0.5s ease ${0.2 + index * 0.1}s both`
    : `gh-slideInRight 0.5s ease ${0.3 + index * 0.12}s both`;

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: "flex",
        alignItems: "center",
        gap: 12,
        background: hovered
          ? `linear-gradient(135deg, ${t.surface} 0%, rgba(${t.accentRGB},0.04) 100%)`
          : t.surface,
        border: `0.5px solid ${hovered ? `rgba(${t.accentRGB},0.35)` : t.border}`,
        borderRadius: 10,
        padding: isMobile ? "10px 12px" : "12px 14px",
        animation: animKey,
        position: "relative",
        overflow: "hidden",
        transition:
          "border-color 0.25s ease, background 0.25s ease, box-shadow 0.25s ease, transform 0.2s ease",
        transform: hovered ? "translateY(-1px)" : "none",
        boxShadow: hovered
          ? `0 8px 32px rgba(${t.accentRGB},0.12), 0 2px 8px rgba(0,0,0,0.06)`
          : `0 1px 4px rgba(0,0,0,0.04)`,
        backdropFilter: "blur(8px)",
        WebkitBackdropFilter: "blur(8px)",
        cursor: "pointer",
      }}
    >
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          bottom: 0,
          width: hovered ? 3 : 0,
          background: `linear-gradient(to bottom, ${t.accent2}, ${t.accent})`,
          borderRadius: "10px 0 0 10px",
          transition: "width 0.22s ease",
        }}
      />
      <div
        style={{
          width: 44,
          height: 44,
          borderRadius: 8,
          overflow: "hidden",
          flexShrink: 0,
        }}
      >
        <CardImage
          src={card.image}
          alt={card.name}
          fallbackBg={card.fallbackBg}
          fallbackEmoji={card.fallbackEmoji}
          width={44}
          height={44}
          borderRadius={8}
        />
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div
          style={{
            fontSize: 13,
            fontWeight: 600,
            color: t.text,
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
            letterSpacing: "0.01em",
          }}
        >
          {card.name}
        </div>
        <div
          style={{
            fontSize: 11,
            color: t.textMid,
            marginTop: 2,
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
            letterSpacing: "0.02em",
          }}
        >
          {card.meta}
        </div>
      </div>
      <span
        style={{
          fontSize: 10,
          fontWeight: 600,
          padding: "3px 9px",
          borderRadius: 10,
          whiteSpace: "nowrap",
          flexShrink: 0,
          letterSpacing: "0.05em",
          textTransform: "uppercase",
          ...badgeStyle,
        }}
      >
        {card.badge}
      </span>
    </div>
  );
}

function ProductCard({ card, t, index, isMobile }) {
  const [hovered, setHovered] = useState(false);
  const animKey = isMobile
    ? `gh-fadeInUp 0.5s ease ${0.35 + index * 0.1}s both`
    : `gh-slideInRight 0.5s ease ${0.6 + index * 0.1}s both`;

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: t.surface,
        border: `0.5px solid ${hovered ? `rgba(${t.accentRGB},0.35)` : t.border}`,
        borderRadius: 10,
        padding: 10,
        textAlign: "center",
        animation: animKey,
        transition:
          "border-color 0.25s ease, box-shadow 0.25s ease, transform 0.2s ease",
        transform: hovered ? "translateY(-2px) scale(1.015)" : "none",
        boxShadow: hovered
          ? `0 12px 36px rgba(${t.accentRGB},0.14), 0 2px 8px rgba(0,0,0,0.06)`
          : `0 1px 4px rgba(0,0,0,0.04)`,
        backdropFilter: "blur(8px)",
        WebkitBackdropFilter: "blur(8px)",
        cursor: "pointer",
      }}
    >
      <div
        style={{
          width: "100%",
          aspectRatio: "1",
          borderRadius: 7,
          overflow: "hidden",
          marginBottom: 8,
          transition: "transform 0.3s ease",
          transform: hovered ? "scale(1.04)" : "scale(1)",
        }}
      >
        <img
          src={card.image}
          alt={card.name}
          onError={(e) => {
            e.currentTarget.style.display = "none";
            e.currentTarget.nextSibling.style.display = "flex";
          }}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            display: "block",
          }}
        />
        <div
          style={{
            display: "none",
            width: "100%",
            height: "100%",
            background: card.fallbackBg,
            alignItems: "center",
            justifyContent: "center",
            fontSize: 28,
            borderRadius: 7,
          }}
        >
          {card.fallbackEmoji}
        </div>
      </div>
      <div
        style={{
          fontSize: 11,
          color: t.textMid,
          marginBottom: 3,
          overflow: "hidden",
          textOverflow: "ellipsis",
          whiteSpace: "nowrap",
          letterSpacing: "0.03em",
        }}
      >
        {card.name}
      </div>
      <div
        style={{
          fontSize: 13,
          fontWeight: 600,
          color: t.text,
          letterSpacing: "0.02em",
        }}
      >
        {card.price}
      </div>
    </div>
  );
}

// ─── NEW SECTIONS ─────────────────────────────────────────────────────────────

// 1. Animated moving features marquee
function AnimatedFeaturesSection({ t, darkMode }) {
  const [ref, visible] = useInView();
  // duplicate for seamless loop
  const doubled = [...FEATURES, ...FEATURES];

  return (
    <section
      ref={ref}
      style={{
        padding: "15px 0",
        overflow: "hidden",
        position: "relative",
        borderTop: `0.5px solid ${t.border}`,
      }}
    >
      {/* Background mesh */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: darkMode
            ? `radial-gradient(ellipse 60% 50% at 50% 50%, rgba(${t.accentRGB},0.05) 0%, transparent 70%)`
            : `radial-gradient(ellipse 60% 50% at 50% 50%, rgba(${t.accentRGB},0.04) 0%, transparent 70%)`,
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          textAlign: "center",
          marginBottom: 48,
          opacity: visible ? 1 : 0,
          transform: visible ? "none" : "translateY(20px)",
          transition: "opacity 0.6s ease, transform 0.6s ease",
        }}
      >
        <SectionLabel text="Why Gather" t={t} />
        <h2
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "clamp(1.8rem, 4vw, 3rem)",
            fontWeight: 300,
            color: t.text,
            letterSpacing: "-0.02em",
            margin: 0,
          }}
        >
          Built for{" "}
          <em style={{ color: t.accent, fontStyle: "italic" }}>modern</em>{" "}
          commerce
        </h2>
      </div>

      {/* Marquee row 1 – left */}
      <div style={{ position: "relative", marginBottom: 16 }}>
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            bottom: 0,
            width: 80,
            background: `linear-gradient(to right, ${t.bg}, transparent)`,
            zIndex: 2,
            pointerEvents: "none",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: 0,
            top: 0,
            bottom: 0,
            width: 80,
            background: `linear-gradient(to left, ${t.bg}, transparent)`,
            zIndex: 2,
            pointerEvents: "none",
          }}
        />
        <div
          style={{
            display: "flex",
            gap: 14,
            animation: "gh-marqueeLeft 28s linear infinite",
            width: "max-content",
          }}
        >
          {doubled.map((f, i) => (
            <div
              key={i}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                background: t.surface,
                border: `0.5px solid ${t.border}`,
                borderRadius: 12,
                padding: "14px 20px",
                minWidth: 260,
                flexShrink: 0,
                backdropFilter: "blur(8px)",
                WebkitBackdropFilter: "blur(8px)",
              }}
            >
              <span style={{ fontSize: 26, flexShrink: 0 }}>{f.emoji}</span>
              <div>
                <div
                  style={{
                    fontSize: 13,
                    fontWeight: 600,
                    color: t.text,
                    letterSpacing: "0.01em",
                    marginBottom: 2,
                  }}
                >
                  {f.title}
                </div>
                <div
                  style={{ fontSize: 11, color: t.textMid, lineHeight: 1.6 }}
                >
                  {f.desc}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Marquee row 2 – right (reversed) */}
      <div style={{ position: "relative" }}>
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            bottom: 0,
            width: 80,
            background: `linear-gradient(to right, ${t.bg}, transparent)`,
            zIndex: 2,
            pointerEvents: "none",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: 0,
            top: 0,
            bottom: 0,
            width: 80,
            background: `linear-gradient(to left, ${t.bg}, transparent)`,
            zIndex: 2,
            pointerEvents: "none",
          }}
        />
        <div
          style={{
            display: "flex",
            gap: 14,
            animation: "gh-marqueeRight 32s linear infinite",
            width: "max-content",
          }}
        >
          {[...doubled].reverse().map((f, i) => (
            <div
              key={i}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                background: `rgba(${t.accentRGB},0.04)`,
                border: `0.5px solid rgba(${t.accentRGB},0.18)`,
                borderRadius: 12,
                padding: "14px 20px",
                minWidth: 260,
                flexShrink: 0,
                backdropFilter: "blur(8px)",
                WebkitBackdropFilter: "blur(8px)",
              }}
            >
              <span style={{ fontSize: 26, flexShrink: 0 }}>{f.emoji}</span>
              <div>
                <div
                  style={{
                    fontSize: 13,
                    fontWeight: 600,
                    color: t.text,
                    letterSpacing: "0.01em",
                    marginBottom: 2,
                  }}
                >
                  {f.title}
                </div>
                <div
                  style={{ fontSize: 11, color: t.textMid, lineHeight: 1.6 }}
                >
                  {f.desc}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// 2. Trending Stores
function TrendingStoresSection({ t, darkMode }) {
  const [ref, visible] = useInView();
  const isMobile = useMaxWidth(768);

  return (
    <section
      ref={ref}
      style={{
        padding: "80px clamp(20px, 8vw, 120px)",
        borderTop: `0.5px solid ${t.border}`,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "space-between",
          marginBottom: 40,
          flexWrap: "wrap",
          gap: 12,
        }}
      >
        <div
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "none" : "translateY(20px)",
            transition: "opacity 0.6s ease, transform 0.6s ease",
          }}
        >
          <SectionLabel text="Trending Now" t={t} />
          <h2
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(1.8rem, 4vw, 3rem)",
              fontWeight: 300,
              color: t.text,
              letterSpacing: "-0.02em",
              margin: 0,
            }}
          >
            Popular{" "}
            <em style={{ color: t.accent, fontStyle: "italic" }}>Stores</em>
          </h2>
        </div>
        <button
          style={{
            background: "none",
            border: `0.5px solid ${t.border}`,
            borderRadius: 6,
            color: t.textMid,
            padding: "9px 20px",
            fontSize: 11,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            fontFamily: "'Jost', sans-serif",
            cursor: "pointer",
            transition: "all 0.2s",
            opacity: visible ? 1 : 0,
            transitionDelay: "0.2s",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.color = t.accent;
            e.currentTarget.style.borderColor = `rgba(${t.accentRGB},0.4)`;
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.color = t.textMid;
            e.currentTarget.style.borderColor = t.border;
          }}
        >
          View all →
        </button>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: isMobile ? "1fr 1fr" : "repeat(4, 1fr)",
          gap: 14,
        }}
      >
        {TRENDING_STORES_ALL.map((store, i) => (
          <TrendingStoreCard
            key={store.name}
            store={store}
            t={t}
            index={i}
            visible={visible}
          />
        ))}
      </div>
    </section>
  );
}

function TrendingStoreCard({ store, t, index, visible }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: hovered
          ? `linear-gradient(135deg, ${t.surface}, rgba(${t.accentRGB},0.05))`
          : t.surface,
        border: `0.5px solid ${hovered ? `rgba(${t.accentRGB},0.4)` : t.border}`,
        borderRadius: 12,
        padding: "20px 16px",
        cursor: "pointer",
        textAlign: "center",
        transition: "all 0.25s ease",
        transform: visible
          ? hovered
            ? "translateY(-4px)"
            : "none"
          : "translateY(24px)",
        opacity: visible ? 1 : 0,
        transitionDelay: `${index * 0.07}s`,
        boxShadow: hovered ? `0 16px 40px rgba(${t.accentRGB},0.12)` : "none",
        backdropFilter: "blur(8px)",
        WebkitBackdropFilter: "blur(8px)",
      }}
    >
      <div
        style={{
          width: 56,
          height: 56,
          borderRadius: 14,
          background: store.fallbackBg,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 26,
          margin: "0 auto 12px",
          border: `0.5px solid rgba(0,0,0,0.06)`,
        }}
      >
        {store.fallbackEmoji}
      </div>
      <div
        style={{
          fontSize: 13,
          fontWeight: 600,
          color: t.text,
          marginBottom: 4,
          letterSpacing: "0.01em",
        }}
      >
        {store.name}
      </div>
      <div
        style={{
          fontSize: 11,
          color: t.textMid,
          marginBottom: 10,
          letterSpacing: "0.03em",
        }}
      >
        {store.category}
      </div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 8,
        }}
      >
        <span style={{ fontSize: 10, color: t.accent, fontWeight: 600 }}>
          ★ {store.rating}
        </span>
        <span
          style={{
            width: 3,
            height: 3,
            borderRadius: "50%",
            background: t.border,
            display: "inline-block",
          }}
        />
        <span style={{ fontSize: 10, color: t.textMid }}>
          {store.products} items
        </span>
      </div>
    </div>
  );
}

// 3. Trending Products
function TrendingProductsSection({ t, darkMode }) {
  const [ref, visible] = useInView();
  const isMobile = useMaxWidth(768);

  return (
    <section
      ref={ref}
      style={{
        padding: "80px clamp(20px, 8vw, 120px)",
        borderTop: `0.5px solid ${t.border}`,
        background: darkMode
          ? `rgba(${t.accentRGB},0.02)`
          : `rgba(${t.accentRGB},0.015)`,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "space-between",
          marginBottom: 40,
          flexWrap: "wrap",
          gap: 12,
        }}
      >
        <div
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "none" : "translateY(20px)",
            transition: "opacity 0.6s ease, transform 0.6s ease",
          }}
        >
          <SectionLabel text="Hot Right Now" t={t} />
          <h2
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(1.8rem, 4vw, 3rem)",
              fontWeight: 300,
              color: t.text,
              letterSpacing: "-0.02em",
              margin: 0,
            }}
          >
            Trending{" "}
            <em style={{ color: t.accent, fontStyle: "italic" }}>Products</em>
          </h2>
        </div>
        <button
          style={{
            background: "none",
            border: `0.5px solid ${t.border}`,
            borderRadius: 6,
            color: t.textMid,
            padding: "9px 20px",
            fontSize: 11,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            fontFamily: "'Jost', sans-serif",
            cursor: "pointer",
            transition: "all 0.2s",
            opacity: visible ? 1 : 0,
            transitionDelay: "0.2s",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.color = t.accent;
            e.currentTarget.style.borderColor = `rgba(${t.accentRGB},0.4)`;
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.color = t.textMid;
            e.currentTarget.style.borderColor = t.border;
          }}
        >
          Browse all →
        </button>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: isMobile ? "1fr 1fr" : "repeat(3, 1fr)",
          gap: 16,
        }}
      >
        {TRENDING_PRODUCTS_ALL.map((product, i) => (
          <TrendingProductCard
            key={product.name}
            product={product}
            t={t}
            index={i}
            visible={visible}
            darkMode={darkMode}
          />
        ))}
      </div>
    </section>
  );
}

function TrendingProductCard({ product, t, index, visible, darkMode }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: t.surface,
        border: `0.5px solid ${hovered ? `rgba(${t.accentRGB},0.35)` : t.border}`,
        borderRadius: 12,
        overflow: "hidden",
        cursor: "pointer",
        transition: "all 0.25s ease",
        transform: visible
          ? hovered
            ? "translateY(-4px)"
            : "none"
          : "translateY(24px)",
        opacity: visible ? 1 : 0,
        transitionDelay: `${index * 0.08}s`,
        boxShadow: hovered
          ? `0 16px 40px rgba(${t.accentRGB},0.12)`
          : `0 2px 8px rgba(0,0,0,0.04)`,
      }}
    >
      {/* Image area */}
      <div
        style={{
          height: 160,
          background: product.fallbackBg,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 52,
          position: "relative",
          overflow: "hidden",
        }}
      >
        <span
          style={{
            transition: "transform 0.4s ease",
            transform: hovered ? "scale(1.15)" : "scale(1)",
            display: "block",
          }}
        >
          {product.fallbackEmoji}
        </span>
        {/* Sold badge */}
        <div
          style={{
            position: "absolute",
            top: 10,
            right: 10,
            background: darkMode ? "rgba(0,0,0,0.5)" : "rgba(255,255,255,0.85)",
            backdropFilter: "blur(8px)",
            borderRadius: 20,
            padding: "3px 10px",
            fontSize: 10,
            fontWeight: 600,
            color: t.text,
            letterSpacing: "0.04em",
          }}
        >
          🔥 {product.sold}
        </div>
      </div>
      {/* Info */}
      <div style={{ padding: "14px 16px" }}>
        <div
          style={{
            fontSize: 11,
            color: t.textMid,
            marginBottom: 4,
            letterSpacing: "0.04em",
          }}
        >
          {product.store}
        </div>
        <div
          style={{
            fontSize: 14,
            fontWeight: 600,
            color: t.text,
            marginBottom: 8,
            letterSpacing: "0.01em",
          }}
        >
          {product.name}
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <span style={{ fontSize: 16, fontWeight: 700, color: t.accent }}>
            {product.price}
          </span>
          <button
            style={{
              background: `linear-gradient(135deg, ${t.accent2}, ${t.accent})`,
              border: "none",
              borderRadius: 6,
              color: darkMode ? "#050402" : "#fff",
              padding: "6px 14px",
              fontSize: 10,
              fontWeight: 700,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              cursor: "pointer",
              fontFamily: "'Jost', sans-serif",
              transition: "opacity 0.2s, transform 0.2s",
              opacity: hovered ? 1 : 0.85,
              transform: hovered ? "scale(1.04)" : "none",
            }}
          >
            Add +
          </button>
        </div>
      </div>
    </div>
  );
}

// 4. About Us
function AboutSection({ t, darkMode, setPage }) {
  const [ref, visible] = useInView();
  const isMobile = useMaxWidth(768);

  return (
    <section
      ref={ref}
      style={{
        padding: "80px clamp(20px, 8vw, 120px)",
        borderTop: `0.5px solid ${t.border}`,
      }}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr",
          gap: isMobile ? 48 : 80,
          alignItems: "center",
        }}
      >
        {/* Left */}
        <div
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "none" : "translateX(-28px)",
            transition: "opacity 0.7s ease, transform 0.7s ease",
          }}
        >
          <SectionLabel text="About Us" t={t} />
          <h2
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(2rem, 4.5vw, 3.5rem)",
              fontWeight: 300,
              color: t.text,
              letterSpacing: "-0.02em",
              margin: "0 0 24px",
              lineHeight: 1.1,
            }}
          >
            We believe in{" "}
            <em style={{ color: t.accent, fontStyle: "italic" }}>
              extraordinary
            </em>{" "}
            commerce
          </h2>
          <p
            style={{
              fontSize: 14,
              color: t.textMid,
              lineHeight: 1.9,
              marginBottom: 20,
              fontWeight: 300,
              letterSpacing: "0.02em",
            }}
          >
            Gather was born from a simple idea: independent makers and creative
            brands deserve a beautiful stage. We built a platform where quality
            always wins — no race to the bottom, no dark patterns, just genuine
            connection between sellers and buyers.
          </p>
          <p
            style={{
              fontSize: 14,
              color: t.textMid,
              lineHeight: 1.9,
              marginBottom: 32,
              fontWeight: 300,
              letterSpacing: "0.02em",
            }}
          >
            Since 2021, we've onboarded over 18,000 sellers and helped 2,400
            storefronts thrive. Every feature we build starts with one question:
            does this help our community?
          </p>
          <div style={{ display: "flex", gap: 12 }}>
            <button
              onClick={() => setPage("About")}
              style={{
                background: `linear-gradient(135deg, ${t.accent2}, ${t.accent})`,
                color: darkMode ? "#050402" : "#fff",
                border: "none",
                borderRadius: 6,
                padding: "12px 28px",
                fontFamily: "'Jost', sans-serif",
                fontWeight: 700,
                fontSize: 11,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                cursor: "pointer",
                boxShadow: `0 6px 28px rgba(${t.accentRGB},0.3)`,
                transition: "transform 0.2s, opacity 0.2s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-2px)";
                e.currentTarget.style.opacity = "0.9";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "none";
                e.currentTarget.style.opacity = "1";
              }}
            >
              Our story
            </button>
          </div>
        </div>

        {/* Right — team grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 14,
            opacity: visible ? 1 : 0,
            transform: visible ? "none" : "translateX(28px)",
            transition: "opacity 0.7s ease 0.2s, transform 0.7s ease 0.2s",
          }}
        >
          {TEAM.map((member, i) => (
            <div
              key={member.name}
              style={{
                background: t.surface,
                border: `0.5px solid ${t.border}`,
                borderRadius: 12,
                padding: "24px 16px",
                textAlign: "center",
                backdropFilter: "blur(8px)",
                WebkitBackdropFilter: "blur(8px)",
                transition: "transform 0.2s ease, box-shadow 0.2s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-4px)";
                e.currentTarget.style.boxShadow = `0 16px 40px rgba(${t.accentRGB},0.1)`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "none";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              <div
                style={{
                  width: 52,
                  height: 52,
                  borderRadius: 14,
                  background: `rgba(${t.accentRGB},0.08)`,
                  border: `0.5px solid rgba(${t.accentRGB},0.2)`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 24,
                  margin: "0 auto 12px",
                }}
              >
                {member.emoji}
              </div>
              <div
                style={{
                  fontSize: 13,
                  fontWeight: 600,
                  color: t.text,
                  marginBottom: 4,
                }}
              >
                {member.name}
              </div>
              <div
                style={{
                  fontSize: 11,
                  color: t.textMid,
                  letterSpacing: "0.03em",
                }}
              >
                {member.role}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// 5. Contact Us
function ContactSection({ t, darkMode }) {
  const [ref, visible] = useInView();
  const isMobile = useMaxWidth(768);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const inputStyle = {
    width: "100%",
    boxSizing: "border-box",
    background: `rgba(${t.accentRGB},0.04)`,
    border: `0.5px solid ${t.border}`,
    borderRadius: 8,
    padding: "12px 16px",
    color: t.text,
    fontSize: 13,
    fontFamily: "'Jost', sans-serif",
    outline: "none",
    transition: "border-color 0.2s",
  };

  return (
    <section
      ref={ref}
      style={{
        padding: "80px clamp(20px, 8vw, 120px)",
        borderTop: `0.5px solid ${t.border}`,
        background: darkMode
          ? `rgba(${t.accentRGB},0.02)`
          : `rgba(${t.accentRGB},0.015)`,
      }}
    >
      <div style={{ maxWidth: 760, margin: "0 auto" }}>
        <div
          style={{
            textAlign: "center",
            marginBottom: 48,
            opacity: visible ? 1 : 0,
            transform: visible ? "none" : "translateY(20px)",
            transition: "opacity 0.6s ease, transform 0.6s ease",
          }}
        >
          <SectionLabel text="Get in touch" t={t} />
          <h2
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(1.8rem, 4vw, 3rem)",
              fontWeight: 300,
              color: t.text,
              letterSpacing: "-0.02em",
              margin: "0 0 12px",
            }}
          >
            We'd love to{" "}
            <em style={{ color: t.accent, fontStyle: "italic" }}>hear</em> from
            you
          </h2>
          <p
            style={{
              fontSize: 14,
              color: t.textMid,
              fontWeight: 300,
              lineHeight: 1.8,
              maxWidth: 480,
              margin: "0 auto",
            }}
          >
            Whether you're a seller wanting to list your shop, a buyer with a
            question, or just curious — reach out anytime.
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr",
            gap: 40,
            opacity: visible ? 1 : 0,
            transition: "opacity 0.6s ease 0.2s",
          }}
        >
          {/* Contact info */}
          <div>
            {[
              { emoji: "📧", label: "Email", value: "hello@gather.market" },
              {
                emoji: "💬",
                label: "Live chat",
                value: "Available 9am – 6pm GMT",
              },
              { emoji: "🐦", label: "Twitter", value: "@gathermarket" },
              {
                emoji: "📍",
                label: "Address",
                value: "12 Artisan Row, London, UK",
              },
            ].map((item) => (
              <div
                key={item.label}
                style={{
                  display: "flex",
                  gap: 14,
                  marginBottom: 24,
                  alignItems: "flex-start",
                }}
              >
                <div
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: 10,
                    background: `rgba(${t.accentRGB},0.08)`,
                    border: `0.5px solid rgba(${t.accentRGB},0.2)`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 18,
                    flexShrink: 0,
                  }}
                >
                  {item.emoji}
                </div>
                <div>
                  <div
                    style={{
                      fontSize: 11,
                      color: t.textMid,
                      marginBottom: 2,
                      letterSpacing: "0.06em",
                      textTransform: "uppercase",
                    }}
                  >
                    {item.label}
                  </div>
                  <div style={{ fontSize: 13, color: t.text, fontWeight: 500 }}>
                    {item.value}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Form */}
          {sent ? (
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 12,
                padding: 32,
                background: t.surface,
                border: `0.5px solid rgba(${t.accentRGB},0.3)`,
                borderRadius: 14,
              }}
            >
              <span style={{ fontSize: 48 }}>✅</span>
              <div style={{ fontSize: 16, fontWeight: 600, color: t.text }}>
                Message sent!
              </div>
              <div
                style={{ fontSize: 13, color: t.textMid, textAlign: "center" }}
              >
                We'll get back to you within 24 hours.
              </div>
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <input
                placeholder="Your name"
                value={form.name}
                onChange={(e) =>
                  setForm((f) => ({ ...f, name: e.target.value }))
                }
                style={inputStyle}
                onFocus={(e) =>
                  (e.target.style.borderColor = `rgba(${t.accentRGB},0.5)`)
                }
                onBlur={(e) => (e.target.style.borderColor = t.border)}
              />
              <input
                placeholder="Email address"
                value={form.email}
                onChange={(e) =>
                  setForm((f) => ({ ...f, email: e.target.value }))
                }
                style={inputStyle}
                onFocus={(e) =>
                  (e.target.style.borderColor = `rgba(${t.accentRGB},0.5)`)
                }
                onBlur={(e) => (e.target.style.borderColor = t.border)}
              />
              <textarea
                placeholder="Your message…"
                rows={5}
                value={form.message}
                onChange={(e) =>
                  setForm((f) => ({ ...f, message: e.target.value }))
                }
                style={{ ...inputStyle, resize: "vertical", minHeight: 120 }}
                onFocus={(e) =>
                  (e.target.style.borderColor = `rgba(${t.accentRGB},0.5)`)
                }
                onBlur={(e) => (e.target.style.borderColor = t.border)}
              />
              <button
                onClick={() => {
                  if (form.name && form.email && form.message) setSent(true);
                }}
                style={{
                  background: `linear-gradient(135deg, ${t.accent2}, ${t.accent})`,
                  color: darkMode ? "#050402" : "#fff",
                  border: "none",
                  borderRadius: 6,
                  padding: "13px",
                  fontFamily: "'Jost', sans-serif",
                  fontWeight: 700,
                  fontSize: 11,
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  cursor: "pointer",
                  transition: "opacity 0.2s, transform 0.2s",
                  boxShadow: `0 6px 24px rgba(${t.accentRGB},0.3)`,
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.opacity = "0.9";
                  e.currentTarget.style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.opacity = "1";
                  e.currentTarget.style.transform = "none";
                }}
              >
                Send message →
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

// 6. Footer
function Footer({ t, darkMode, setPage }) {
  const isMobile = useMaxWidth(768);

  const columns = [
    {
      title: "Explore",
      links: ["Marketplace", "Trending Stores", "New Arrivals", "Sale"],
    },
    {
      title: "Sellers",
      links: ["Open a Shop", "Seller Guide", "Analytics", "Pricing"],
    },
    { title: "Company", links: ["About Us", "Blog", "Careers", "Press"] },
    { title: "Support", links: ["Help Center", "Contact", "Privacy", "Terms"] },
  ];

  return (
    <footer
      style={{
        borderTop: `0.5px solid ${t.border}`,
        padding: "60px clamp(20px, 8vw, 120px) 32px",
      }}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: isMobile ? "1fr 1fr" : "1.5fr 1fr 1fr 1fr 1fr",
          gap: isMobile ? 36 : 40,
          marginBottom: 48,
        }}
      >
        {/* Brand */}
        <div style={{ gridColumn: isMobile ? "1 / -1" : "auto" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              borderLeft: `2px solid ${t.accent}`,
              paddingLeft: 10,
              marginBottom: 16,
            }}
          >
            <span
              style={{
                fontSize: 18,
                fontWeight: 600,
                color: t.text,
                letterSpacing: "-0.3px",
                fontFamily: "'Jost', sans-serif",
              }}
            >
              Gather
            </span>
          </div>
          <p
            style={{
              fontSize: 12,
              color: t.textMid,
              lineHeight: 1.8,
              maxWidth: 220,
              margin: "0 0 20px",
              fontWeight: 300,
            }}
          >
            A curated marketplace for independent makers, creative brands, and
            curious shoppers.
          </p>
          {/* Social icons */}
          <div style={{ display: "flex", gap: 10 }}>
            {["𝕏", "IG", "in", "fb"].map((s) => (
              <div
                key={s}
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: 8,
                  background: `rgba(${t.accentRGB},0.07)`,
                  border: `0.5px solid ${t.border}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 11,
                  color: t.textMid,
                  cursor: "pointer",
                  transition: "all 0.2s",
                  fontFamily: "'Jost', sans-serif",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = t.accent;
                  e.currentTarget.style.borderColor = `rgba(${t.accentRGB},0.4)`;
                  e.currentTarget.style.background = `rgba(${t.accentRGB},0.12)`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = t.textMid;
                  e.currentTarget.style.borderColor = t.border;
                  e.currentTarget.style.background = `rgba(${t.accentRGB},0.07)`;
                }}
              >
                {s}
              </div>
            ))}
          </div>
        </div>

        {/* Link columns */}
        {columns.map((col) => (
          <div key={col.title}>
            <div
              style={{
                fontSize: 11,
                fontWeight: 600,
                color: t.text,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                marginBottom: 16,
                fontFamily: "'Jost', sans-serif",
              }}
            >
              {col.title}
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {col.links.map((link) => (
                <span
                  key={link}
                  style={{
                    fontSize: 12,
                    color: t.textMid,
                    cursor: "pointer",
                    letterSpacing: "0.02em",
                    transition: "color 0.2s",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = t.accent)}
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.color = t.textMid)
                  }
                >
                  {link}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Bottom bar */}
      <div
        style={{
          borderTop: `0.5px solid ${t.border}`,
          paddingTop: 24,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: 12,
        }}
      >
        <div
          style={{ fontSize: 11, color: t.textMid, letterSpacing: "0.03em" }}
        >
          © 2025 Gather Market Ltd. All rights reserved.
        </div>
        <div style={{ display: "flex", gap: 20 }}>
          {["Privacy", "Terms", "Cookies"].map((l) => (
            <span
              key={l}
              style={{
                fontSize: 11,
                color: t.textMid,
                cursor: "pointer",
                letterSpacing: "0.03em",
                transition: "color 0.2s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = t.accent)}
              onMouseLeave={(e) => (e.currentTarget.style.color = t.textMid)}
            >
              {l}
            </span>
          ))}
        </div>
      </div>
    </footer>
  );
}

// ─── Main component ───────────────────────────────────────────────────────────

export default function GuestHome({ t, darkMode, setPage }) {
  const isMobile = useMaxWidth(768);
  const isTablet = useMaxWidth(1024);

  const leftPL = isMobile ? 20 : isTablet ? 40 : "clamp(40px, 8vw, 120px)";
  const leftPR = isMobile ? 20 : isTablet ? 28 : 40;
  const leftPT = isMobile ? 20 : 20;
  const leftPB = isMobile ? 24 : 80;

  const rightPL = isMobile ? 20 : 120;
  const rightPR = isMobile ? 20 : isTablet ? 28 : "clamp(32px, 6vw, 80px)";
  const rightPT = isMobile ? 0 : 50;
  const rightPB = isMobile ? 56 : 80;

  return (
    <div style={{ fontFamily: "'Jost', sans-serif" }}>
      <style>{`
        @keyframes gh-fadeInUp {
          from { opacity: 0; transform: translateY(18px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes gh-slideInRight {
          from { opacity: 0; transform: translateX(24px); }
          to   { opacity: 1; transform: translateX(0); }
        }
        @keyframes gh-scrollDot {
          0%   { transform: translateY(0);    opacity: 1; }
          60%  { transform: translateY(10px); opacity: 0; }
          61%  { transform: translateY(0);    opacity: 0; }
          100% { transform: translateY(0);    opacity: 1; }
        }
        @keyframes gh-shimmer {
          0%   { background-position: -200% center; }
          100% { background-position: 200% center; }
        }
        @keyframes gh-marqueeLeft {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes gh-marqueeRight {
          0%   { transform: translateX(-50%); }
          100% { transform: translateX(0); }
        }
        @media (max-width: 768px) {
          .g-desktop-nav { display: none !important; }
          .g-auth-desktop { display: none !important; }
          .g-hamburger-btn { display: flex !important; }
          .g-vr { display: none !important; }
          .g-search-desktop { display: none !important; }
        }
        @media (min-width: 769px) {
          .g-hamburger-btn { display: none !important; }
        }
        @media (max-width: 480px) {
          .gh-headline { font-size: 2.2rem !important; }
        }
        .gh-cta-primary:active { transform: scale(0.97) !important; }
        .gh-cta-secondary:active { transform: scale(0.97) !important; }
      `}</style>

      {/* ── HERO SECTION ── */}
      <div
        style={{
          position: "relative",
          minHeight: "100vh",
          overflow: "hidden",
          display: "grid",
          gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr",
          alignItems: isMobile ? "flex-start" : "center",
          color: t.text,
        }}
      >
        <GuestThreeScene t={t} />

        {/* ── LEFT ── */}
        <div
          style={{
            position: "relative",
            zIndex: 2,
            paddingLeft: leftPL,
            paddingRight: leftPR,
            paddingTop: leftPT,
            paddingBottom: leftPB,
          }}
        >
          {/* Tag */}
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 7,
              background: `rgba(${t.accentRGB},0.07)`,
              border: `0.5px solid rgba(${t.accentRGB},0.3)`,
              borderRadius: 20,
              padding: "5px 16px",
              fontSize: 11,
              fontWeight: 500,
              letterSpacing: "0.08em",
              color: t.accent,
              marginBottom: 20,
              animation: "gh-fadeInUp 0.5s ease 0.1s both",
              position: "relative",
              overflow: "hidden",
            }}
          >
            <span
              style={{
                position: "absolute",
                inset: 0,
                background: `linear-gradient(90deg, transparent 0%, rgba(${t.accentRGB},0.15) 50%, transparent 100%)`,
                backgroundSize: "200% 100%",
                animation: "gh-shimmer 2.8s linear infinite",
                pointerEvents: "none",
              }}
            />
            <span
              style={{
                width: 6,
                height: 6,
                borderRadius: "50%",
                background: t.accent,
                display: "inline-block",
                boxShadow: `0 0 6px ${t.accent}`,
              }}
            />
            Curated marketplace
          </div>

          {/* Headline */}
          <h1
            className="gh-headline"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(2.4rem, 5.5vw, 5rem)",
              fontWeight: 300,
              color: t.text,
              lineHeight: 1.08,
              marginBottom: 18,
              letterSpacing: "-0.02em",
              animation: "gh-fadeInUp 0.6s ease 0.2s both",
            }}
          >
            Browse&nbsp;
            <em
              style={{
                color: t.accent,
                fontStyle: "italic",
                textShadow: `0 0 40px rgba(${t.accentRGB},0.25)`,
              }}
            >
              Amazing
            </em>
            <br />
            Shops
          </h1>

          {/* Stats */}
          <div
            style={{
              display: "flex",
              gap: isMobile ? 20 : 28,
              flexWrap: "wrap",
              marginBottom: 24,
              paddingBottom: 20,
              borderBottom: `0.5px solid ${t.border}`,
            }}
          >
            {STATS.map((s, i) => (
              <StatPill
                key={s.label}
                value={s.value}
                label={s.label}
                t={t}
                index={i}
              />
            ))}
          </div>

          {/* Description */}
          <p
            style={{
              fontSize: isMobile ? 13 : 14,
              color: t.textMid,
              margin: "0 0 32px",
              lineHeight: 1.85,
              letterSpacing: "0.03em",
              fontWeight: 300,
              maxWidth: 420,
              animation: "gh-fadeInUp 0.6s ease 0.4s both",
            }}
          >
            Browse curated collections from independent makers and creative
            brands. Discover unique pieces you won't find anywhere else, all in
            one place.
          </p>

          {/* CTA */}
          <div
            style={{
              display: "flex",
              gap: 12,
              flexWrap: "wrap",
              animation: "gh-fadeInUp 0.6s ease 0.5s both",
            }}
          >
            <button
              className="gh-cta-primary"
              onClick={() => setPage("Marketplace")}
              style={{
                background: `linear-gradient(135deg, ${t.accent2} 0%, ${t.accent} 60%)`,
                color: darkMode ? "#050402" : "#fff",
                border: "none",
                borderRadius: 6,
                padding: isMobile ? "11px 24px" : "12px 32px",
                fontFamily: "'Jost', sans-serif",
                fontWeight: 700,
                fontSize: 11,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                cursor: "pointer",
                boxShadow: `0 6px 28px ${t.glow}, inset 0 1px 0 rgba(255,255,255,0.15)`,
                transition: "opacity 0.2s, transform 0.2s, box-shadow 0.2s",
                whiteSpace: "nowrap",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.opacity = "0.9";
                e.currentTarget.style.transform = "translateY(-2px)";
                e.currentTarget.style.boxShadow = `0 10px 36px ${t.glow}, inset 0 1px 0 rgba(255,255,255,0.15)`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.opacity = "1";
                e.currentTarget.style.transform = "none";
                e.currentTarget.style.boxShadow = `0 6px 28px ${t.glow}, inset 0 1px 0 rgba(255,255,255,0.15)`;
              }}
            >
              Explore marketplace
            </button>

            <button
              className="gh-cta-secondary"
              onClick={() => setPage("About")}
              style={{
                background: `rgba(${t.accentRGB},0.04)`,
                border: `0.5px solid ${t.border}`,
                borderRadius: 6,
                color: t.textMid,
                padding: isMobile ? "11px 20px" : "12px 28px",
                fontFamily: "'Jost', sans-serif",
                fontWeight: 500,
                fontSize: 11,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                cursor: "pointer",
                transition: "all 0.2s",
                whiteSpace: "nowrap",
                backdropFilter: "blur(6px)",
                WebkitBackdropFilter: "blur(6px)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = t.accent;
                e.currentTarget.style.borderColor = `rgba(${t.accentRGB},0.4)`;
                e.currentTarget.style.background = `rgba(${t.accentRGB},0.07)`;
                e.currentTarget.style.transform = "translateY(-2px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = t.textMid;
                e.currentTarget.style.borderColor = t.border;
                e.currentTarget.style.background = `rgba(${t.accentRGB},0.04)`;
                e.currentTarget.style.transform = "none";
              }}
            >
              Sign In
            </button>
          </div>
        </div>

        {/* ── RIGHT ── */}
        <div
          style={{
            position: "relative",
            zIndex: 2,
            paddingLeft: rightPL,
            paddingRight: rightPR,
            paddingTop: rightPT,
            paddingBottom: rightPB,
            display: "flex",
            flexDirection: "column",
            gap: 10,
            justifyContent: "center",
          }}
        >
          {STORE_CARDS.map((card, i) => (
            <StoreCard
              key={card.name}
              card={card}
              t={t}
              index={i}
              isMobile={isMobile}
            />
          ))}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: 10,
              marginTop: 4,
            }}
          >
            {PRODUCT_CARDS.map((card, i) => (
              <ProductCard
                key={card.name}
                card={card}
                t={t}
                index={i}
                isMobile={isMobile}
              />
            ))}
          </div>
        </div>
      </div>

      {/* ── NEW SECTIONS ── */}
      <AnimatedFeaturesSection t={t} darkMode={darkMode} />
      <TrendingStoresSection t={t} darkMode={darkMode} />
      <TrendingProductsSection t={t} darkMode={darkMode} />
      <AboutSection t={t} darkMode={darkMode} setPage={setPage} />
      <ContactSection t={t} darkMode={darkMode} />
      <Footer t={t} darkMode={darkMode} setPage={setPage} />
    </div>
  );
}
