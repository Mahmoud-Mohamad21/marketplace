import { useState, useEffect, useRef } from "react";
import zara from "../images/zara.jpg";
 
import lap1 from "../images/lap1.jpg";
import lap2 from "../images/lap2.jpg";
import lap3 from "../images/lap3.jpg";
import lap4 from "../images/lap4.webp";
import lap5 from "../images/lap5.webp";
import lap6 from "../images/lap6.webp";
import lap7 from "../images/lap7.webp";
import lap8 from "../images/lap8.webp";
 
import cake1 from "../images/cake1.jpg";
import cake2 from "../images/cake2.jpg";
import cake3 from "../images/cake3.jpg";
import cake4 from "../images/cake4.jpg";
import cake5 from "../images/cake5.jpg";
import cake6 from "../images/cake6.jpg";
import cake7 from "../images/cake7.jpg";
import cake8 from "../images/cake8.jpg";
 
import ard1 from "../images/ard1.jpg";
import ard2 from "../images/ard2.jpg";
import ard3 from "../images/ard3.jpg";
import ard4 from "../images/ard4.jpg";
import ard5 from "../images/ard5.jpg";
import ard6 from "../images/ard6.jpeg";
import ard7 from "../images/ard7.jpg";
import ard8 from "../images/ard8.jpg";
import ard9 from "../images/ard9.jpg";
import ard10 from "../images/ard10.jpg";
import ard11 from "../images/ard11.jpg";
import ard12 from "../images/ard12.jpg";
import ard13 from "../images/ard13.jpg";
import ard14 from "../images/ard14.jpg";
import ard15 from "../images/ard15.jpg";
 
/* ─── data ────────────────────────────────────────────────────────── */
const STORE_PRODUCTS = {
  1: [
    { id: 1, name: "Air Max Pulse", price: 149, category: "Footwear", rating: 4.9, tag: "Bestseller", stock: 8, image: null, emoji: "👟", desc: "Engineered for all-day comfort with responsive cushioning and a bold silhouette that turns heads on and off the track." },
    { id: 2, name: "Dri-FIT Run Tee", price: 45, category: "Apparel", rating: 4.7, tag: "New", stock: 24, image: null, emoji: "👕", desc: "Sweat-wicking fabric keeps you cool and dry mile after mile. Lightweight, breathable, and built to move with you." },
    { id: 3, name: "Pro Training Shorts", price: 55, category: "Apparel", rating: 4.6, tag: "Popular", stock: 16, image: null, emoji: "🩳", desc: "Four-way stretch construction gives you unrestricted movement whether you're lifting, running, or cross-training." },
    { id: 4, name: "React Infinity 4", price: 159, category: "Footwear", rating: 4.8, tag: "Trending", stock: 3, image: null, emoji: "👟", desc: "Maximized React foam delivers a bouncy, responsive feel from your first step to your last rep." },
    { id: 5, name: "Sport Duffel Bag", price: 75, category: "Accessories", rating: 4.5, tag: "", stock: 11, image: null, emoji: "🎒", desc: "Spacious main compartment with a ventilated shoe pocket. Built to handle the gym, the commute, and the weekend." },
    { id: 6, name: "Swoosh Cap", price: 30, category: "Accessories", rating: 4.4, tag: "", stock: 0, image: null, emoji: "🧢", desc: "Classic six-panel cap with an adjustable back strap. Lightweight, structured, and iconic." },
  ],
  2: [
    { id: 1, name: "Ultraboost 24", price: 189, category: "Footwear", rating: 4.9, tag: "Featured", stock: 6, image: zara, emoji: "👟", desc: "Adidas Boost midsole returns energy with every stride. A runner's shoe that doubles as an all-day lifestyle staple." },
    { id: 2, name: "Tiro Track Jacket", price: 90, category: "Apparel", rating: 4.7, tag: "New", stock: 18, image: zara, emoji: "👕", desc: "Recycled materials, a relaxed fit, and the iconic three stripes. Ready for the pitch or the street." },
    { id: 3, name: "Forum Low", price: 110, category: "Footwear", rating: 4.8, tag: "Popular", stock: 9, image: null, emoji: "👟", desc: "An '80s basketball icon reborn. Low-cut silhouette with the signature ankle strap and chunky cupsole." },
    { id: 4, name: "Essentials Hoodie", price: 70, category: "Apparel", rating: 4.6, tag: "", stock: 22, image: null, emoji: "👕", desc: "Cozy fleece interior, a kangaroo pocket, and a relaxed fit that makes this the hoodie you'll reach for every day." },
    { id: 5, name: "Stadium Backpack", price: 65, category: "Accessories", rating: 4.5, tag: "", stock: 0, image: null, emoji: "🎒", desc: "Padded laptop sleeve, exterior zip pockets, and a water-resistant base. Carry everything, everywhere." },
    { id: 6, name: "Trefoil Beanie", price: 28, category: "Accessories", rating: 4.4, tag: "", stock: 14, image: null, emoji: "🧢", desc: "Soft ribbed knit and the embroidered Trefoil logo. Simple, warm, and unmistakably Adidas." },
  ],
  3: [
    { id: 1, name: "ProSound X1 Buds", price: 129, category: "3d printers", rating: 4.8, tag: "Bestseller", stock: 7, image: ard1, emoji: "🎧", desc: "Active noise cancellation, 28-hour total battery life, and IPX5 water resistance." },
    { id: 2, name: "UltraCharge 65W GaN", price: 49, category: "3d printers", rating: 4.9, tag: "New", stock: 30, image: ard2, emoji: "🔌", desc: "GaN technology packs 65W of power into a charger barely bigger than a standard adapter." },
    { id: 3, name: "Smart LED Strip 5m", price: 39, category: "3d printers", rating: 4.6, tag: "Popular", stock: 15, image: ard3, emoji: "💡", desc: "16 million colors, voice control compatibility, and music sync mode." },
    { id: 4, name: "MechaKey TKL Board", price: 89, category: "Arduino Boards", rating: 4.7, tag: "", stock: 4, image: ard4, emoji: "⌨️", desc: "Hot-swappable switches, PBT keycaps, and a tenkeyless layout for more desk space." },
    { id: 5, name: "4K Webcam Pro", price: 119, category: "Arduino Boards", rating: 4.5, tag: "Trending", stock: 2, image: ard5, emoji: "📷", desc: "Auto-focus, built-in ring light, and 4K30fps capture. Look sharp in every meeting and stream." },
    { id: 6, name: "Magnetic Car Mount", price: 24, category: "Arduino Boards", rating: 4.4, tag: "", stock: 0, image: ard6, emoji: "🚗", desc: "MagSafe-compatible magnetic hold rated for 8kg. One-handed mounting, zero dashboard clutter." },
    { id: 7, name: "Smart Relay Module", price: 24, category: "Arduino Boards", rating: 4.4, tag: "", stock: 10, image: ard7, emoji: "🔧", desc: "5V relay module for home automation projects. Supports 10A loads and optocoupler isolation." },
    { id: 8, name: "Sensor Shield V5", price: 24, category: "Arduino Boards", rating: 4.4, tag: "", stock: 10, image: ard8, emoji: "🛡️", desc: "Expand your Arduino with this multi-purpose sensor shield. Plug-and-play with common modules." },
    { id: 9, name: "Dupont Jumper Pack", price: 24, category: "Connectors and switches", rating: 4.4, tag: "", stock: 10, image: ard9, emoji: "🔗", desc: "120-piece premium dupont jumper wire set: male-male, male-female, female-female." },
    { id: 10, name: "Toggle Switch Kit", price: 24, category: "Connectors and switches", rating: 4.4, tag: "", stock: 10, image: ard10, emoji: "🕹️", desc: "Assorted SPDT / DPDT metal toggle switches with rubber boots for waterproofing." },
    { id: 11, name: "Terminal Block Set", price: 24, category: "Connectors and switches", rating: 4.4, tag: "", stock: 10, image: ard11, emoji: "⚡", desc: "Screw-terminal barrier strips for clean, solderless wire connections in enclosures." },
    { id: 12, name: "JST Connector Kit", price: 24, category: "Connectors and switches", rating: 4.4, tag: "", stock: 0, image: ard12, emoji: "🔌", desc: "JST PH/XH connector set with crimping tool. Ideal for LiPo batteries and drones." },
    { id: 13, name: "Starter Kit Basic", price: 24, category: "DIY Kits", rating: 4.4, tag: "", stock: 10, image: ard13, emoji: "📦", desc: "Everything to kickstart your first project: breadboard, resistors, LEDs, sensors, and wires." },
    { id: 14, name: "Robotic Arm Kit", price: 24, category: "DIY Kits", rating: 4.4, tag: "", stock: 20, image: ard14, emoji: "🦾", desc: "4-DOF desktop robotic arm driven by servo motors. Full assembly guide included." },
    { id: 15, name: "IoT Weather Station", price: 24, category: "DIY Kits", rating: 4.4, tag: "", stock: 0, image: ard15, emoji: "🌦️", desc: "Build your own WiFi weather station with temperature, humidity, and pressure sensors." },
  ],
  4: [
    { id: 1, name: "Noir Satin Blazer", price: 280, category: "Outerwear", rating: 4.9, tag: "Exclusive", stock: 3, image: null, emoji: "🧥", desc: "Cut from pure satin with a structured shoulder and tapered waist." },
    { id: 2, name: "Rosette Silk Scarf", price: 95, category: "Accessories", rating: 4.8, tag: "New", stock: 9, image: null, emoji: "🧣", desc: "Hand-rolled edges, a rosette print, and 100% mulberry silk." },
    { id: 3, name: "Velvet Midi Dress", price: 220, category: "Dresses", rating: 4.9, tag: "Featured", stock: 5, image: null, emoji: "👗", desc: "Crushed velvet in a deep jewel tone with a fitted bodice and a flowing midi skirt." },
    { id: 4, name: "Pearl Drop Earrings", price: 75, category: "Jewellery", rating: 4.7, tag: "", stock: 12, image: null, emoji: "💎", desc: "Freshwater pearl drops on sterling silver posts." },
    { id: 5, name: "Croc Clutch Bag", price: 185, category: "Bags", rating: 4.8, tag: "Limited", stock: 2, image: null, emoji: "👜", desc: "Crocodile-embossed leather, a gold-tone clasp, and a silk-lined interior." },
    { id: 6, name: "Cashmere Knit Top", price: 160, category: "Tops", rating: 4.6, tag: "", stock: 7, image: null, emoji: "🧶", desc: "Grade-A cashmere in a ribbed knit. Incredibly soft and sophisticated enough to dress up or down." },
  ],
  5: [
    { id: 1, name: "Acer Aspire Lite", price: 525, category: "Acer", rating: 4.9, tag: "Pro Pick", stock: 4, image: lap1, emoji: "💻", desc: "Acer Aspire Lite AL15-72P-76WK 15.6 Laptop\n\nProcessor: Intel Core i7-13620H\nMemory: 16GB DDR5 RAM\nStorage: 512GB PCIe NVMe SSD\nConnectivity: WIFI6 + BT\nGraphic Card: Intel UHD" },
    { id: 2, name: "Apple MacBook Air 13.6", price: 1650, category: "Apple", rating: 4.7, tag: "Popular", stock: 8, image: lap2, emoji: "💻", desc: "Apple MacBook Air 13.6 M5 Chip - 10-Core, Retina Display | MDHG4LL/A\n\nProcessor: Apple M5 Chip (10-Core CPU)\nMemory: Unified memory\nStorage: SSD storage\nGPU: Advanced integrated Apple GPU" },
    { id: 3, name: "Lenovo Yoga", price: 799, category: "Lenovo", rating: 4.6, tag: "New", stock: 11, image: lap3, emoji: "💻", desc: "Lenovo Yoga 7i 2-in-1 16IML9 16 WUXGA Touch-Screen Laptop\n\nProcessor: Intel® Core™ Ultra 7 155U\nMemory:16GB Soldered LPDDR5x-7467\nStorage: 1TB SSD M.2 2242 PCIe® 4.0x4 NVMe" },
    { id: 4, name: "Apple MacBook Air 15", price: 1469, category: "Apple", rating: 4.8, tag: "", stock: 3, image: lap4, emoji: "💻", desc: "Apple MacBook Air 15 Laptop - M4 with 10-Core CPU - RAM 24GB - SSD 512GB - 10-Core GPU, Starlight" },
    { id: 5, name: "Asus ROG Strix", price: 1799, category: "Asus", rating: 4.5, tag: "", stock: 20, image: lap5, emoji: "💻", desc: "Asus ROG Strix G16 Gaming Laptop - AMD Ryzen 9 9955HX - RAM 16GB - SSD 1TB - Nvidia GeForce RTX 5070 TI 12GB" },
    { id: 6, name: "Dell XPS", price: 1099, category: "Dell", rating: 4.9, tag: "New", stock: 6, image: lap6, emoji: "💻", desc: "Dell XPS 16 9640 16.3 Laptop - Intel Core Ultra 7 155H - RAM 16GB - SSD 1TB - Intel Arc - WIN 11" },
    { id: 7, name: "Lenovo ThinkPad", price: 1699, category: "Lenovo", rating: 4.9, tag: "New", stock: 6, image: lap7, emoji: "💻", desc: "Lenovo ThinkPad X9-14 Gen 1 14 WUXGA Laptop - Intel Core Ultra 7 258V - RAM 32GB - SSD 1TB" },
    { id: 8, name: "Dell 16", price: 800, category: "Dell", rating: 4.9, tag: "New", stock: 6, image: lap8, emoji: "💻", desc: "Dell 16 Touchscreen Laptop - Intel Core 7 Series 1 150U - RAM 16GB - SSD 1TB - Intel Graphics" },
  ],
  6: [
    { id: 1, name: "Caramel Crown Drip Cake", price: 25, category: "Cake", rating: 4.9, tag: "Curated", stock: 5, image: cake1, emoji: "🎂", desc: "Silky vanilla bean buttercream wrapped in a rich caramel ganache drip. Topped with delicate meringue peaks and chocolate shavings." },
    { id: 2, name: "Royal Chocolate Fruit Symphony", price: 35, category: "Cake", rating: 4.8, tag: "Popular", stock: 99, image: cake2, emoji: "🎂", desc: "Layers of moist chocolate sponge filled with smooth chocolate ganache and a hint of vanilla cream, crowned with fresh tropical fruits." },
    { id: 3, name: "Chocolate Éclair Drip Dream", price: 25, category: "Cake", rating: 4.9, tag: "Rare", stock: 1, image: cake3, emoji: "🎂", desc: "Layers of light, fluffy sponge filled with smooth chocolate mousse and whipped cream under a silky ganache drip." },
    { id: 4, name: "Dark Chocolate Rooted Cake", price: 22, category: "Cake", rating: 4.6, tag: "", stock: 18, image: cake4, emoji: "🎂", desc: "Topped with bright red maraschino cherries. The contrast between dark chocolate and white cream is visually striking." },
    { id: 5, name: "Combinational Pistachio Style", price: 34, category: "baklawa", rating: 4.5, tag: "", stock: 14, image: cake5, emoji: "🍮", desc: "Silky layers of pistachio-infused pastry with a caramel drip. A heavenly blend of sweet, creamy, and crunchy textures." },
    { id: 6, name: "Luxury Black Forest Delight", price: 28, category: "Arabic Sweets", rating: 4.4, tag: "New", stock: 2, image: cake6, emoji: "🍰", desc: "Premium black forest cake with layers of cherry compote, vanilla cream, and dark chocolate shavings." },
    { id: 7, name: "Classic Black Forest", price: 28, category: "baklawa", rating: 4.4, tag: "New", stock: 14, image: cake7, emoji: "🍰", desc: "Silky vanilla bean buttercream with a rich caramel ganache drip. Meringue peaks and chocolate shavings." },
    { id: 8, name: "Classic Mocha Crunch Delight", price: 28, category: "Arabic Sweets", rating: 4.4, tag: "New", stock: 12, image: cake8, emoji: "🍰", desc: "Topped with bright red maraschino cherries. The contrast between dark chocolate and white cream is visually striking." },
  ],
  7: [
    { id: 1, name: "Matte Clay Vase Set", price: 119, category: "Decor", rating: 4.8, tag: "Artisan", stock: 4, image: null, emoji: "🏺", desc: "Three wheel-thrown vases in a matte clay finish. Varying heights for an effortless grouping." },
    { id: 2, name: "Hinoki Wood Board", price: 79, category: "Kitchen", rating: 4.9, tag: "Popular", stock: 9, image: null, emoji: "🪵", desc: "Japanese hinoki cypress, naturally antibacterial, beautifully grained, and pleasingly aromatic." },
    { id: 3, name: "Linen Throw 140x180", price: 95, category: "Textiles", rating: 4.7, tag: "New", stock: 12, image: null, emoji: "🛋️", desc: "Stonewashed European linen in a generous 140x180cm size. Gets softer with every wash." },
    { id: 4, name: "Pebble Diffuser", price: 65, category: "Wellness", rating: 4.8, tag: "Bestseller", stock: 7, image: null, emoji: "🌿", desc: "Ultrasonic diffusion, seven ambient light settings, and an auto-shutoff timer." },
    { id: 5, name: "Handmade Soy Candle", price: 38, category: "Candles", rating: 4.6, tag: "", stock: 22, image: null, emoji: "🕯️", desc: "100% soy wax, a cotton wick, and fragrance oils free from parabens. 45-hour burn time." },
    { id: 6, name: "Washi Paper Set", price: 24, category: "Stationery", rating: 4.5, tag: "", stock: 15, image: null, emoji: "📄", desc: "Eight sheets of hand-made washi in four textures." },
  ],
  8: [
    { id: 1, name: "Whey Isolate 2kg", price: 89, category: "Protein", rating: 4.8, tag: "Bestseller", stock: 10, image: null, emoji: "💪", desc: "90% protein per serving, cold-processed for maximum bioavailability." },
    { id: 2, name: "Resistance Band Kit", price: 45, category: "Equipment", rating: 4.7, tag: "Popular", stock: 25, image: null, emoji: "🏋️", desc: "Five resistance levels from 5 to 50lbs. Latex-free, snap-resistant, and compact." },
    { id: 3, name: "Omega-3 Ultra 90ct", price: 35, category: "Supplements", rating: 4.9, tag: "New", stock: 18, image: null, emoji: "🐟", desc: "Triglyceride-form fish oil with 1,200mg EPA+DHA per serving." },
    { id: 4, name: "Foam Roller Pro", price: 55, category: "Recovery", rating: 4.6, tag: "", stock: 8, image: null, emoji: "🧘", desc: "High-density EVA foam with a ridged surface for myofascial release." },
    { id: 5, name: "Sleep & Calm Blend", price: 42, category: "Wellness", rating: 4.8, tag: "Trending", stock: 3, image: null, emoji: "😴", desc: "Magnesium glycinate, ashwagandha, and L-theanine in one capsule." },
    { id: 6, name: "Shaker Bottle 700ml", price: 18, category: "Accessories", rating: 4.4, tag: "", stock: 0, image: null, emoji: "🥤", desc: "Leakproof flip-cap lid, a mixing ball, and measurements in ml and oz." },
  ],
  9: [
    { id: 1, name: "Wave Tab 11 Pro", price: 399, category: "Tablets", rating: 4.8, tag: "New", stock: 5, image: null, emoji: "📱", desc: "120Hz AMOLED display, an octa-core processor, and 12GB RAM." },
    { id: 2, name: "SmartHub 8-Port", price: 79, category: "Networking", rating: 4.7, tag: "Popular", stock: 12, image: null, emoji: "🔌", desc: "Eight ports including 2.5G LAN, 4K HDMI, and 100W USB-C PD." },
    { id: 3, name: "TW-ANC Headphones", price: 219, category: "Audio", rating: 4.9, tag: "Flagship", stock: 4, image: null, emoji: "🎧", desc: "Hybrid ANC with three modes, 40-hour battery, and multipoint connection." },
    { id: 4, name: "Nano SSD 1TB", price: 129, category: "Storage", rating: 4.8, tag: "Fast", stock: 7, image: null, emoji: "💾", desc: "NVMe speeds in a thumb-drive form factor. 2,000MB/s read, 1,700MB/s write." },
    { id: 5, name: "4K Streaming Stick", price: 59, category: "Smart Home", rating: 4.6, tag: "", stock: 9, image: null, emoji: "📺", desc: "4K HDR10+, Dolby Atmos, and a responsive remote with universal IR control." },
    { id: 6, name: "Braided USB-C 2m", price: 19, category: "Cables", rating: 4.5, tag: "", stock: 0, image: null, emoji: "🔗", desc: "480-strand nylon braid, 240W EPR charging, and USB 3.2 Gen 2 data speeds." },
  ],
};
 
const STORE_ABOUT = {
  1: { founded: "1964", location: "Beaverton, Oregon", story: "Born from a handshake between a coach and his athlete, Nike has spent six decades pushing the boundaries of sport and style.", values: ["Innovation", "Sustainability", "Inclusion"] },
  2: { founded: "1949", location: "Herzogenaurach, Germany", story: "Three stripes, one vision. Adidas has redefined athletic culture across generations, bridging sport, street, and high fashion.", values: ["Performance", "Creativity", "Community"] },
  3: { founded: "2018", location: "Beirut, Lebanon", story: "Electros Lab was built by tech enthusiasts for tech enthusiasts. We source only the most reliable, cutting-edge components.", values: ["Quality", "Innovation", "Support"] },
  4: { founded: "2015", location: "Paris, France", story: "Velvet Rose was born from a love of texture, silhouette, and the quiet confidence of a well-made garment.", values: ["Craftsmanship", "Femininity", "Elegance"] },
  5: { founded: "2020", location: "Amsterdam, Netherlands", story: "Pixel & Frame exists to equip creatives who refuse to compromise. The right tools help you see the world differently.", values: ["Creativity", "Precision", "Community"] },
  6: { founded: "2012", location: "Edinburgh, Scotland", story: "The Reading Nook started as a tiny second-hand shop on a cobbled street. Today it ships to readers in 47 countries.", values: ["Literature", "Discovery", "Community"] },
  7: { founded: "2019", location: "Kyoto, Japan", story: "Zen Space sources artisan goods from Japanese and Scandinavian makers who share one philosophy: calm over chaos.", values: ["Minimalism", "Craft", "Mindfulness"] },
  8: { founded: "2016", location: "Dubai, UAE", story: "Vitality Hub was founded by a personal trainer and a nutritionist who believed wellness shouldn't be complicated.", values: ["Health", "Transparency", "Empowerment"] },
  9: { founded: "2021", location: "Seoul, South Korea", story: "TechWave moves at the speed of innovation, partnering directly with manufacturers to bring next-gen electronics to market first.", values: ["Speed", "Value", "Technology"] },
};
 
const STORE_REVIEWS = [
  { name: "Lara M.", avatar: "LM", rating: 5, text: "Absolutely love the quality. Fast delivery and everything was packaged beautifully. Will definitely order again.", date: "2 days ago" },
  { name: "James T.", avatar: "JT", rating: 5, text: "Best store on the platform. The product descriptions are accurate and customer service responded within an hour.", date: "1 week ago" },
  { name: "Sofia K.", avatar: "SK", rating: 4, text: "Great selection and competitive prices. Only minor gripe is I wish there were more size options.", date: "2 weeks ago" },
  { name: "Rami A.", avatar: "RA", rating: 5, text: "Third order from this store and they keep exceeding expectations. The packaging is incredible.", date: "3 weeks ago" },
];
 
/* ─── helpers ─────────────────────────────────────────────────────── */
function hexToRgb(hex) {
  const r = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return r ? `${parseInt(r[1], 16)},${parseInt(r[2], 16)},${parseInt(r[3], 16)}` : "139,167,199";
}
 
function StarRating({ rating, size = 12 }) {
  return (
    <span style={{ display: "inline-flex", gap: 2 }}>
      {[1, 2, 3, 4, 5].map((s) => (
        <svg key={s} width={size} height={size} viewBox="0 0 12 12" fill={s <= Math.round(rating) ? "#f59e0b" : "rgba(245,158,11,0.2)"}>
          <polygon points="6,1 7.5,4.5 11.5,5 8.5,7.8 9.5,11.5 6,9.5 2.5,11.5 3.5,7.8 0.5,5 4.5,4.5" />
        </svg>
      ))}
    </span>
  );
}
 
/* ─── Qty Stepper ─────────────────────────────────────────────────── */
function QtyStepper({ qty, onQtyChange, accent, disabled }) {
  const rgb = hexToRgb(accent);
  return (
    <div style={{
      display: "flex", alignItems: "center", gap: 0,
      border: `1px solid rgba(${rgb},0.25)`, borderRadius: 10, overflow: "hidden",
      opacity: disabled ? 0.35 : 1, pointerEvents: disabled ? "none" : "auto",
    }}>
      {["-", qty, "+"].map((item, i) =>
        i === 1 ? (
          <span key="val" style={{ fontSize: 12, fontWeight: 700, minWidth: 26, textAlign: "center", color: accent }}>{item}</span>
        ) : (
          <button key={item}
            onClick={(e) => { e.stopPropagation(); onQtyChange(item === "-" ? -1 : 1); }}
            style={{ width: 26, height: 26, border: "none", background: "transparent", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, color: accent, fontWeight: 700 }}>
            {item}
          </button>
        )
      )}
    </div>
  );
}
 
/* ─── Flip Product Card ───────────────────────────────────────────── */
function FlipProductCard({ product, store, darkMode, onAddToCart, justAdded }) {
  const [qty, setQty] = useState(1);
  const dm = darkMode;
  const accent = store.accent;
  const rgb = hexToRgb(accent);
  const uid = `fc-${store.id}-${product.id}`;
  const outOfStock = product.stock === 0;
 
  const frontBg = dm ? "#111318" : "#eceae4";
  const backBg = dm ? "#0d0f1a" : "#ffffff";
  const backText = dm ? "#e2e8f0" : "#111827";
  const backMuted = dm ? "rgba(226,232,240,0.5)" : "rgba(17,24,39,0.45)";
  const dividerClr = dm ? "rgba(255,255,255,0.07)" : "rgba(0,0,0,0.07)";
 
  return (
    <>
      <style>{`
        .${uid}{position:relative;width:100%;height:360px;perspective:1100px;cursor:pointer;}
        .${uid}-inner{width:100%;height:100%;transform-style:preserve-3d;transition:transform 0.6s cubic-bezier(0.4,0.2,0.2,1);border-radius:16px;position:relative;}
        .${uid}:hover .${uid}-inner{transform:rotateY(180deg);}
        .${uid}-front,.${uid}-back{position:absolute;inset:0;border-radius:16px;backface-visibility:hidden;-webkit-backface-visibility:hidden;overflow:hidden;}
        .${uid}-front{background:${frontBg};border:1px solid ${dm ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.09)"};display:flex;align-items:center;justify-content:center;}
        .${uid}-back{background:${backBg};border:1px solid ${dm ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.1)"};box-shadow:0 8px 32px rgba(0,0,0,0.16);transform:rotateY(180deg);padding:20px 18px 18px;display:flex;flex-direction:column;justify-content:space-between;box-sizing:border-box;}
        .${uid}-add{transition:all 0.2s;white-space:nowrap;padding:10px 14px;font-size:11px;font-weight:800;border-radius:11px;cursor:pointer;letter-spacing:0.06em;text-transform:uppercase;}
        .${uid}-add:hover:not(:disabled){transform:translateY(-1px);}
      `}</style>
      <div className={uid}>
        <div className={`${uid}-inner`}>
          {/* Front */}
          <div className={`${uid}-front`}>
            {product.tag && (
              <span style={{ position: "absolute", top: 12, right: 12, zIndex: 2, fontSize: 9, padding: "3px 9px", borderRadius: 99, background: `rgba(${rgb},0.18)`, color: accent, fontWeight: 800, letterSpacing: "0.08em", border: `1px solid rgba(${rgb},0.3)`, textTransform: "uppercase" }}>
                {product.tag}
              </span>
            )}
            <span style={{ position: "absolute", top: 12, left: 12, zIndex: 2, fontSize: 9, color: "rgba(255,255,255,0.6)", background: "rgba(0,0,0,0.3)", padding: "3px 9px", borderRadius: 99, letterSpacing: "0.05em" }}>
              hover to flip
            </span>
            {outOfStock && (
              <div style={{ position: "absolute", inset: 0, zIndex: 3, background: "rgba(0,0,0,0.45)", backdropFilter: "blur(2px)", display: "flex", alignItems: "center", justifyContent: "center", borderRadius: 16 }}>
                <span style={{ fontSize: 11, fontWeight: 800, color: "#fff", background: "rgba(239,68,68,0.75)", padding: "6px 16px", borderRadius: 99, letterSpacing: "0.1em", textTransform: "uppercase" }}>Out of Stock</span>
              </div>
            )}
            {product.image ? (
              <img src={product.image} alt={product.name} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", filter: outOfStock ? "grayscale(80%)" : "none" }} />
            ) : (
              <div style={{ width: 90, height: 90, borderRadius: 18, background: `rgba(${rgb},0.12)`, border: `1.5px solid rgba(${rgb},0.22)`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 40, opacity: outOfStock ? 0.4 : 1 }}>
                {product.emoji}
              </div>
            )}
            <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "36px 16px 14px", background: "linear-gradient(to top,rgba(0,0,0,0.65) 0%,transparent 100%)" }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: "rgba(255,255,255,0.85)", letterSpacing: "0.08em", textTransform: "uppercase" }}>{product.name}</div>
              <div style={{ fontSize: 14, fontWeight: 800, color: "#fff", marginTop: 3 }}>${product.price}</div>
            </div>
          </div>
 
          {/* Back */}
          <div className={`${uid}-back`}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 6 }}>
              <div style={{ fontSize: 9, color: accent, fontWeight: 800, letterSpacing: "0.14em", textTransform: "uppercase" }}>{product.category}</div>
              {product.stock === 0 ? (
                <span style={{ fontSize: 9, padding: "3px 8px", borderRadius: 99, background: "rgba(239,68,68,0.12)", color: "#ef4444", border: "1px solid rgba(239,68,68,0.28)", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.07em" }}>Out of Stock</span>
              ) : product.stock <= 4 ? (
                <span style={{ fontSize: 9, padding: "3px 8px", borderRadius: 99, background: "rgba(245,158,11,0.12)", color: "#f59e0b", border: "1px solid rgba(245,158,11,0.28)", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.07em" }}>Only {product.stock} left</span>
              ) : (
                <span style={{ fontSize: 9, padding: "3px 8px", borderRadius: 99, background: `rgba(${rgb},0.08)`, color: accent, border: `1px solid rgba(${rgb},0.2)`, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.07em" }}>In Stock</span>
              )}
            </div>
            <h3 style={{ margin: "0 0 8px", fontSize: 14, fontWeight: 800, color: accent, letterSpacing: "-0.02em", lineHeight: 1.25, textTransform: "uppercase" }}>{product.name}</h3>
            <p style={{ margin: "0 0 8px", fontSize: 11.5, color: backText, lineHeight: 1.65, flex: 1, whiteSpace: "pre-line" }}>{product.desc}</p>
            <div style={{ marginBottom: 10 }}>
              <StarRating rating={product.rating} size={11} />
              <span style={{ fontSize: 10, color: backMuted, marginLeft: 5 }}>{product.rating}/5</span>
            </div>
            <div style={{ height: 1, background: dividerClr, marginBottom: 12 }} />
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
              <div>
                <div style={{ fontSize: 9, color: backMuted, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 2 }}>Price</div>
                <span style={{ fontSize: 20, fontWeight: 800, color: accent, lineHeight: 1 }}>${product.price}</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                {!outOfStock && (
                  <QtyStepper qty={qty} onQtyChange={(d) => setQty(q => Math.max(1, Math.min(product.stock, q + d)))} accent={accent} disabled={outOfStock} />
                )}
                <button
                  className={`${uid}-add`}
                  disabled={outOfStock}
                  onClick={(e) => { e.stopPropagation(); if (!outOfStock) onAddToCart(product, qty); }}
                  style={{
                    background: outOfStock ? (dm ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.06)") : justAdded ? `rgba(${rgb},0.12)` : `linear-gradient(135deg,${accent}e0,${accent})`,
                    border: outOfStock || justAdded ? `1.5px solid ${outOfStock ? (dm ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.1)") : accent}` : "none",
                    color: outOfStock ? (dm ? "rgba(255,255,255,0.2)" : "rgba(0,0,0,0.2)") : justAdded ? accent : "#fff",
                    boxShadow: justAdded || outOfStock ? "none" : `0 4px 12px rgba(${rgb},0.35)`,
                    cursor: outOfStock ? "not-allowed" : "pointer",
                  }}
                >
                  {outOfStock ? "Unavailable" : justAdded ? "✓ Added" : "Add"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
 
/* ─── Toast ───────────────────────────────────────────────────────── */
function CartToast({ toast, accent, onGoToCart }) {
  if (!toast) return null;
  const rgb = hexToRgb(accent);
  return (
    <div style={{
      position: "fixed", bottom: 24, right: 24, zIndex: 1200,
      background: "rgba(8,10,18,0.97)", backdropFilter: "blur(20px)",
      border: `1px solid rgba(${rgb},0.28)`,
      borderRadius: 14, padding: "12px 16px",
      display: "flex", alignItems: "center", gap: 12,
      boxShadow: `0 8px 32px rgba(0,0,0,0.4)`,
      animation: "toastIn 0.3s cubic-bezier(0.34,1.56,0.64,1)",
      minWidth: 260, maxWidth: 320,
    }}>
      <style>{`@keyframes toastIn{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:translateY(0)}}`}</style>
      <div style={{ width: 34, height: 34, borderRadius: 9, background: `rgba(${rgb},0.12)`, border: `1px solid rgba(${rgb},0.2)`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 17, flexShrink: 0 }}>
        {toast.emoji}
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <p style={{ margin: "0 0 1px", fontSize: 10, color: "rgba(255,255,255,0.45)" }}>Added to cart</p>
        <p style={{ margin: 0, fontSize: 12, fontWeight: 700, color: "#fff", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{toast.name}</p>
      </div>
      <button onClick={onGoToCart} style={{ padding: "6px 11px", fontSize: 10, fontWeight: 800, background: accent, border: "none", borderRadius: 7, color: "#fff", cursor: "pointer", letterSpacing: "0.05em", textTransform: "uppercase", flexShrink: 0 }}>
        View Cart
      </button>
    </div>
  );
}
 
/* ─── Main component ──────────────────────────────────────────────── */
export default function StoreOverlay({ store, darkMode, onClose, onAddToCart, onGoToCart }) {
  const [visible, setVisible] = useState(false);
  const [activeTab, setActiveTab] = useState("products");
  const [cartFlash, setCartFlash] = useState(null);
  const [toast, setToast] = useState(null);
  const [filterCat, setFilterCat] = useState("All");
  const [sortBy, setSortBy] = useState("default");
  const [contactForm, setContactForm] = useState({ name: "", email: "", message: "" });
  const [contactSent, setContactSent] = useState(false);
  const toastTimer = useRef(null);
 
  useEffect(() => { requestAnimationFrame(() => setVisible(true)); }, []);
 
  const handleClose = () => { setVisible(false); setTimeout(onClose, 380); };
 
  const handleAddToCart = (product, qty = 1) => {
    if (typeof onAddToCart === "function") {
      onAddToCart({ ...product, qty, storeId: store.id, storeName: store.name.trim(), storeAccent: store.accent });
    }
    setCartFlash(product.id);
    setTimeout(() => setCartFlash(null), 900);
    clearTimeout(toastTimer.current);
    setToast({ name: product.name, emoji: product.emoji, qty });
    toastTimer.current = setTimeout(() => setToast(null), 3200);
  };
 
  const products = STORE_PRODUCTS[store.id] || [];
  const about = STORE_ABOUT[store.id] || {};
  const categories = ["All", ...Array.from(new Set(products.map((p) => p.category)))];
  const visibleProducts = products
    .filter((p) => filterCat === "All" || p.category === filterCat)
    .sort((a, b) => {
      if (sortBy === "price-asc") return a.price - b.price;
      if (sortBy === "price-desc") return b.price - a.price;
      if (sortBy === "rating") return b.rating - a.rating;
      return 0;
    });
 
  const dm = darkMode;
  const rgb = hexToRgb(store.accent);
 
  const c = {
    pageBg: dm ? "#0a0c13" : "#f4f3f0",
    panelBg: dm ? "#0f1117" : "#ffffff",
    sideBg: dm ? "#111318" : "#f9f8f6",
    border: dm ? "rgba(255,255,255,0.07)" : "rgba(0,0,0,0.08)",
    text: dm ? "#f1f5f9" : "#0f172a",
    textMid: dm ? "rgba(241,245,249,0.55)" : "rgba(15,23,42,0.52)",
    textSoft: dm ? "rgba(241,245,249,0.3)" : "rgba(15,23,42,0.35)",
    inputBg: dm ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.04)",
    hover: dm ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.04)",
  };
 
  const tabs = ["products", "about", "reviews", "contact"];
  const inStockCount = products.filter(p => p.stock > 0).length;
 
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700;800&display=swap');
        * { box-sizing: border-box; }
        .so-root { font-family: 'DM Sans', system-ui, sans-serif; }
        .so-scroll::-webkit-scrollbar { width: 4px; }
        .so-scroll::-webkit-scrollbar-track { background: transparent; }
        .so-scroll::-webkit-scrollbar-thumb { background: ${dm ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.1)"}; border-radius: 4px; }
        .so-nav-item { transition: all 0.18s; cursor: pointer; }
        .so-nav-item:hover { background: ${c.hover}; }
        .so-tab-btn { transition: all 0.2s; cursor: pointer; border: none; background: transparent; }
        .so-tab-btn:hover { color: ${store.accent} !important; }
        .so-chip { transition: all 0.18s; cursor: pointer; border: none; }
        .so-chip:hover { opacity: 0.8; }
        .so-close-btn { transition: background 0.18s; }
        .so-close-btn:hover { background: ${dm ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.07)"} !important; }
        .so-cart-btn { transition: all 0.18s; }
        .so-cart-btn:hover { background: ${store.accent} !important; color: #fff !important; }
        .so-review-card { transition: border-color 0.2s, transform 0.18s; }
        .so-review-card:hover { transform: translateY(-2px); border-color: rgba(${rgb},0.3) !important; }
      `}</style>
 
      {/* Backdrop */}
      <div
        onClick={handleClose}
        style={{
          position: "fixed", inset: 0, zIndex: 998,
          background: dm ? "rgba(0,0,0,0.6)" : "rgba(0,0,0,0.35)",
          opacity: visible ? 1 : 0,
          transition: "opacity 0.35s ease",
          backdropFilter: "blur(4px)",
        }}
      />
 
      {/* Full panel */}
      <div
        className="so-root so-scroll"
        style={{
          position: "fixed",
          top: 0, left: 0, right: 0, bottom: 0,
          zIndex: 999,
          background: c.pageBg,
          transform: visible ? "translateY(0)" : "translateY(100%)",
          transition: "transform 0.42s cubic-bezier(0.32,0.72,0,1)",
          overflowY: "auto",
          color: c.text,
        }}
      >
        {/* ── Top navbar ── */}
        <div style={{
          position: "sticky", top: 0, zIndex: 50,
          background: dm ? "rgba(10,12,19,0.95)" : "rgba(244,243,240,0.95)",
          backdropFilter: "blur(16px)",
          borderBottom: `1px solid ${c.border}`,
          display: "flex", alignItems: "center", gap: 12,
          padding: "0 28px", height: 56,
        }}>
          {/* Close */}
          <button
            className="so-close-btn"
            onClick={handleClose}
            style={{
              width: 32, height: 32, borderRadius: 8,
              border: `1px solid ${c.border}`,
              background: "transparent",
              display: "flex", alignItems: "center", justifyContent: "center",
              cursor: "pointer", color: c.textMid, flexShrink: 0,
            }}
          >
            <svg width={12} height={12} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}>
              <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" />
            </svg>
          </button>
 
          {/* Breadcrumb */}
          <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13 }}>
            <span style={{ color: c.textSoft }}>Marketplace</span>
            <span style={{ color: c.textSoft }}>/</span>
            <span style={{ color: c.text, fontWeight: 600 }}>{store.name.trim()}</span>
          </div>
 
          {/* Status dot */}
          <div style={{
            width: 7, height: 7, borderRadius: "50%",
            background: store.status === "Open" ? "#4ade80" : "#f87171",
            boxShadow: store.status === "Open" ? "0 0 6px #4ade80" : "0 0 6px #f87171",
          }} />
 
          <div style={{ flex: 1 }} />
 
          {/* Tab pills — center nav */}
          <div style={{ display: "flex", gap: 2 }}>
            {tabs.map((tab) => (
              <button
                key={tab}
                className="so-tab-btn"
                onClick={() => setActiveTab(tab)}
                style={{
                  padding: "6px 14px", fontSize: 12, fontWeight: 600,
                  borderRadius: 8,
                  color: activeTab === tab ? store.accent : c.textMid,
                  background: activeTab === tab ? `rgba(${rgb},0.1)` : "transparent",
                  textTransform: "capitalize", letterSpacing: "0.02em",
                }}
              >
                {tab}
                {tab === "products" && (
                  <span style={{
                    marginLeft: 5, fontSize: 10,
                    background: activeTab === tab ? store.accent : (dm ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.08)"),
                    color: activeTab === tab ? "#fff" : c.textMid,
                    padding: "1px 6px", borderRadius: 99, fontWeight: 700,
                  }}>
                    {products.length}
                  </span>
                )}
              </button>
            ))}
          </div>
 
          <div style={{ flex: 1 }} />
 



















































 
          {/* View Cart */}
          {typeof onGoToCart === "function" && (
            <button
              className="so-cart-btn"
              onClick={() => { handleClose(); setTimeout(onGoToCart, 420); }}
              style={{
                display: "flex", alignItems: "center", gap: 6,
                padding: "7px 14px", fontSize: 12, fontWeight: 700,
                background: "transparent",
                border: `1px solid rgba(${rgb},0.3)`,
                borderRadius: 9, color: store.accent,
                cursor: "pointer", letterSpacing: "0.03em",
              }}
            >
              <svg width={13} height={13} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.7}>
                <path d="M1.5 1.5h2l2.2 8.5h6.8l1.5-5.5H4.8" strokeLinecap="round" strokeLinejoin="round" />
                <circle cx={7.5} cy={13.5} r={0.9} fill="currentColor" stroke="none" />
                <circle cx={11.5} cy={13.5} r={0.9} fill="currentColor" stroke="none" />
              </svg>
              View Cart
            </button>
          )}













































        </div>
 
        {/* ── Hero banner ── */}
        <div style={{ position: "relative", height: 260, overflow: "hidden" }}>
          <img
            src={store.bgimg}
            alt={store.name}
            style={{
              width: "100%", height: "100%", objectFit: "cover",
              filter: dm ? "brightness(0.38) saturate(0.85)" : "brightness(0.48) saturate(0.85)",
            }}
          />
          {/* Gradient overlays */}
          <div style={{ position: "absolute", inset: 0, background: `linear-gradient(to right, rgba(0,0,0,0.5) 0%, transparent 60%)` }} />
          <div style={{ position: "absolute", inset: 0, background: `linear-gradient(to top, ${c.pageBg} 0%, transparent 50%)` }} />
          <div style={{ position: "absolute", inset: 0, background: `radial-gradient(ellipse at 15% 70%, rgba(${rgb},0.15) 0%, transparent 55%)` }} />
 
          {/* Hero content */}
          <div style={{
            position: "absolute", bottom: 0, left: 0, right: 0,
            padding: "0 48px 32px",
            display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: 24,
          }}>
            <div>
              <div style={{ display: "flex", gap: 8, marginBottom: 10, flexWrap: "wrap" }}>
                <span style={{
                  fontSize: 10, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase",
                  padding: "4px 12px", borderRadius: 99,
                  background: store.status === "Open" ? "rgba(74,222,128,0.15)" : "rgba(248,113,113,0.15)",
                  color: store.status === "Open" ? "#4ade80" : "#f87171",
                  border: `1px solid ${store.status === "Open" ? "rgba(74,222,128,0.3)" : "rgba(248,113,113,0.3)"}`,
                  display: "flex", alignItems: "center", gap: 5,
                }}>
                  <span style={{ width: 5, height: 5, borderRadius: "50%", background: "currentColor", display: "inline-block" }} />
                  {store.status}
                </span>
                {about.location && (
                  <span style={{
                    fontSize: 10, fontWeight: 500,
                    padding: "4px 12px", borderRadius: 99,
                    background: "rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.75)",
                    border: "1px solid rgba(255,255,255,0.15)",
                  }}>
                    📍 {about.location}
                  </span>
                )}
                {store.tier && (
                  <span style={{
                    fontSize: 10, fontWeight: 700,
                    padding: "4px 12px", borderRadius: 99,
                    background: `rgba(${rgb},0.18)`, color: store.accent,
                    border: `1px solid rgba(${rgb},0.3)`,
                  }}>
                    {store.tier}
                  </span>
                )}
              </div>
              <h1 style={{
                margin: "0 0 8px", color: "#fff",
                fontSize: "clamp(26px,4vw,44px)", fontWeight: 800,
                letterSpacing: "-0.03em", lineHeight: 1.1,
                textShadow: "0 2px 20px rgba(0,0,0,0.5)",
              }}>
                {store.name.trim()}
              </h1>
              <p style={{ margin: 0, fontSize: 13, color: "rgba(255,255,255,0.55)", maxWidth: 480, lineHeight: 1.65 }}>
                {store.description}
              </p>
            </div>
 
            {/* Rating card */}
            <div style={{
              background: "rgba(0,0,0,0.45)", backdropFilter: "blur(14px)",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: 14, padding: "16px 24px",
              textAlign: "center", flexShrink: 0,
            }}>
              <p style={{ margin: "0 0 2px", fontSize: 36, fontWeight: 800, color: "#f59e0b", lineHeight: 1 }}>
                {store.rating}
              </p>
              <div style={{ margin: "6px 0" }}>
                <StarRating rating={store.rating} size={13} />
              </div>
              <p style={{ margin: 0, fontSize: 10, color: "rgba(255,255,255,0.35)" }}>
                {store.reviews?.toLocaleString()} reviews
              </p>
            </div>
          </div>
        </div>
 
        {/* ── Body: sidebar + content ── */}
        <div style={{
          display: "flex",
          maxWidth: 1280,
          margin: "0 auto",
          padding: "0 28px 80px",
          gap: 28,
          alignItems: "flex-start",
        }}>
          {/* Sidebar */}
          <aside style={{
            width: 220,
            flexShrink: 0,
            position: "sticky",
            top: 72,
            paddingTop: 28,
          }}>
            {/* Store quick stats */}
            <div style={{
              background: c.sideBg,
              border: `1px solid ${c.border}`,
              borderRadius: 14,
              padding: "18px",
              marginBottom: 16,
            }}>
              <p style={{ margin: "0 0 14px", fontSize: 10, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: c.textSoft }}>
                Store Info
              </p>
              {[
                { label: "Founded", value: about.founded || "—" },
                { label: "Products", value: `${products.length} listed` },
                { label: "In Stock", value: `${inStockCount} available` },
                { label: "Category", value: store.category },
              ].map(({ label, value }) => (
                <div key={label} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                  <span style={{ fontSize: 11, color: c.textSoft }}>{label}</span>
                  <span style={{ fontSize: 11, fontWeight: 600, color: c.text }}>{value}</span>
                </div>
              ))}
            </div>
 
            {/* Category filter */}
            {activeTab === "products" && (
              <div style={{
                background: c.sideBg,
                border: `1px solid ${c.border}`,
                borderRadius: 14,
                padding: "18px",
                marginBottom: 16,
              }}>
                <p style={{ margin: "0 0 12px", fontSize: 10, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: c.textSoft }}>
                  Categories
                </p>
                <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      className="so-nav-item"
                      onClick={() => setFilterCat(cat)}
                      style={{
                        display: "flex", alignItems: "center", justifyContent: "space-between",
                        padding: "7px 10px", borderRadius: 8, border: "none",
                        background: filterCat === cat ? `rgba(${rgb},0.1)` : "transparent",
                        color: filterCat === cat ? store.accent : c.textMid,
                        fontSize: 12, fontWeight: filterCat === cat ? 700 : 500,
                        textAlign: "left", cursor: "pointer",
                      }}
                    >
                      <span>{cat}</span>
                      <span style={{
                        fontSize: 10, fontWeight: 700,
                        background: filterCat === cat ? store.accent : (dm ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.07)"),
                        color: filterCat === cat ? "#fff" : c.textSoft,
                        padding: "1px 6px", borderRadius: 99,
                      }}>
                        {cat === "All" ? products.length : products.filter(p => p.category === cat).length}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}
 
            {/* Store values */}
            {(about.values || []).length > 0 && (
              <div style={{
                background: c.sideBg,
                border: `1px solid ${c.border}`,
                borderRadius: 14,
                padding: "18px",
              }}>
                <p style={{ margin: "0 0 12px", fontSize: 10, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: c.textSoft }}>
                  Our Values
                </p>
                <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                  {(about.values || []).map((v) => (
                    <div key={v} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <div style={{ width: 6, height: 6, borderRadius: "50%", background: store.accent, flexShrink: 0 }} />
                      <span style={{ fontSize: 12, color: c.text, fontWeight: 500 }}>{v}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </aside>
 
          {/* Main content */}
          <main style={{ flex: 1, minWidth: 0, paddingTop: 28 }}>
 
            {/* PRODUCTS TAB */}
            {activeTab === "products" && (
              <div>
                {/* Sort + count bar */}
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20, gap: 12 }}>
                  <p style={{ margin: 0, fontSize: 13, color: c.textSoft }}>
                    <span style={{ fontWeight: 700, color: c.text }}>{visibleProducts.length}</span> {visibleProducts.length !== 1 ? "items" : "item"}
                    {filterCat !== "All" ? ` in ${filterCat}` : " total"}
                  </p>
                  <div style={{ position: "relative" }}>
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                      style={{
                        appearance: "none",
                        padding: "7px 32px 7px 12px",
                        fontSize: 12, fontWeight: 600,
                        borderRadius: 9,
                        border: `1px solid ${c.border}`,
                        background: c.sideBg,
                        color: c.textMid,
                        outline: "none",
                        fontFamily: "'DM Sans', sans-serif",
                        cursor: "pointer",
                      }}
                    >
                      <option value="default">Sort: Default</option>
                      <option value="price-asc">Price: Low → High</option>
                      <option value="price-desc">Price: High → Low</option>
                      <option value="rating">Top Rated</option>
                    </select>
                    <svg style={{ position: "absolute", right: 10, top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }} width={9} height={9} viewBox="0 0 10 10" fill="none">
                      <path d="M2 3.5L5 6.5L8 3.5" stroke={c.textSoft} strokeWidth={1.5} strokeLinecap="round" />
                    </svg>
                  </div>
                </div>
 
                {visibleProducts.length === 0 ? (
                  <div style={{ textAlign: "center", padding: "60px 0", color: c.textSoft, fontSize: 13 }}>
                    No products in this category.
                  </div>
                ) : (
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: 16 }}>
                    {visibleProducts.map((product) => (
                      <FlipProductCard
                        key={product.id}
                        product={product}
                        store={store}
                        darkMode={darkMode}
                        onAddToCart={handleAddToCart}
                        justAdded={cartFlash === product.id}
                      />
                    ))}
                  </div>
                )}
              </div>
            )}
 
            {/* ABOUT TAB */}
            {activeTab === "about" && (
              <div style={{ maxWidth: 680 }}>
                <h2 style={{ margin: "0 0 6px", fontSize: 22, fontWeight: 800, color: c.text, letterSpacing: "-0.02em" }}>
                  About {store.name.trim()}
                </h2>
                <p style={{ margin: "0 0 32px", fontSize: 13, color: c.textMid }}>
                  Est. {about.founded} · {about.location}
                </p>
 
                {/* Story */}
                <div style={{
                  background: c.panelBg,
                  border: `1px solid ${c.border}`,
                  borderLeft: `3px solid ${store.accent}`,
                  borderRadius: "0 12px 12px 0",
                  padding: "20px 22px",
                  marginBottom: 24,
                }}>
                  <p style={{ margin: 0, fontSize: 15, color: c.text, lineHeight: 1.8, fontWeight: 500 }}>
                    "{about.story}"
                  </p>
                </div>
 
                {/* Metadata grid */}
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 28 }}>
                  {[
                    { label: "Founded", value: about.founded, icon: "📅" },
                    { label: "Location", value: about.location, icon: "📍" },
                    { label: "Status", value: store.status, icon: "🟢" },
                    { label: "Store Tier", value: store.tier, icon: "⭐" },
                  ].map((m) => (
                    <div key={m.label} style={{
                      background: c.panelBg,
                      border: `1px solid ${c.border}`,
                      borderRadius: 12,
                      padding: "16px 18px",
                      display: "flex", alignItems: "center", gap: 14,
                    }}>
                      <span style={{ fontSize: 20 }}>{m.icon}</span>
                      <div>
                        <p style={{ margin: "0 0 2px", fontSize: 10, color: c.textSoft, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase" }}>{m.label}</p>
                        <p style={{ margin: 0, fontSize: 14, fontWeight: 700, color: c.text }}>{m.value}</p>
                      </div>
                    </div>
                  ))}
                </div>
 
                {/* Values */}
                <div>
                  <p style={{ margin: "0 0 14px", fontSize: 10, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: c.textSoft }}>
                    Core Values
                  </p>
                  <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                    {(about.values || []).map((v) => (
                      <span key={v} style={{
                        padding: "10px 18px", borderRadius: 10,
                        fontSize: 13, fontWeight: 600,
                        background: `rgba(${rgb},0.07)`,
                        border: `1px solid rgba(${rgb},0.18)`,
                        color: store.accent,
                      }}>
                        {v}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}
 
            {/* REVIEWS TAB */}
            {activeTab === "reviews" && (
              <div>
                {/* Summary */}
                <div style={{
                  background: c.panelBg,
                  border: `1px solid ${c.border}`,
                  borderRadius: 14,
                  padding: "24px 28px",
                  marginBottom: 20,
                  display: "flex", alignItems: "center", gap: 32, flexWrap: "wrap",
                }}>
                  <div style={{ textAlign: "center" }}>
                    <p style={{ margin: "0 0 6px", fontSize: 46, fontWeight: 800, color: store.accent, lineHeight: 1 }}>{store.rating}</p>
                    <StarRating rating={store.rating} size={14} />
                    <p style={{ margin: "6px 0 0", fontSize: 11, color: c.textSoft }}>{store.reviews?.toLocaleString()} reviews</p>
                  </div>
                  <div style={{ flex: 1, minWidth: 200 }}>
                    {[5, 4, 3, 2, 1].map((n) => {
                      const pct = n === 5 ? 72 : n === 4 ? 18 : n === 3 ? 6 : n === 2 ? 3 : 1;
                      return (
                        <div key={n} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
                          <span style={{ fontSize: 11, color: c.textSoft, width: 8, textAlign: "right" }}>{n}</span>
                          <div style={{ flex: 1, height: 5, background: dm ? "rgba(255,255,255,0.07)" : "rgba(0,0,0,0.07)", borderRadius: 99, overflow: "hidden" }}>
                            <div style={{ height: "100%", width: `${pct}%`, background: `linear-gradient(to right,${store.accent}66,${store.accent})`, borderRadius: 99 }} />
                          </div>
                          <span style={{ fontSize: 10, color: c.textSoft, width: 26 }}>{pct}%</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
 
                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  {STORE_REVIEWS.map((review, i) => (
                    <div key={i} className="so-review-card" style={{
                      background: c.panelBg,
                      border: `1px solid ${c.border}`,
                      borderRadius: 13,
                      padding: "18px 20px",
                    }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12, flexWrap: "wrap", gap: 8 }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                          <div style={{
                            width: 40, height: 40, borderRadius: 10,
                            background: `rgba(${rgb},0.1)`,
                            border: `1px solid rgba(${rgb},0.18)`,
                            display: "flex", alignItems: "center", justifyContent: "center",
                            fontSize: 13, fontWeight: 800, color: store.accent,
                          }}>
                            {review.avatar}
                          </div>
                          <div>
                            <p style={{ margin: "0 0 3px", fontSize: 13, fontWeight: 700, color: c.text }}>{review.name}</p>
                            <StarRating rating={review.rating} size={11} />
                          </div>
                        </div>
                        <span style={{ fontSize: 11, color: c.textSoft }}>{review.date}</span>
                      </div>
                      <p style={{ margin: 0, fontSize: 13, color: c.textMid, lineHeight: 1.7 }}>{review.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
 
            {/* CONTACT TAB */}
            {activeTab === "contact" && (
              <div style={{ maxWidth: 560 }}>
                <h2 style={{ margin: "0 0 6px", fontSize: 22, fontWeight: 800, color: c.text, letterSpacing: "-0.02em" }}>
                  Get in Touch
                </h2>
                <p style={{ margin: "0 0 24px", fontSize: 13, color: c.textMid }}>
                  Send a message directly to the {store.name.trim()} team.
                </p>
 
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 24 }}>
                  {[
                    { icon: "📍", label: "Location", val: about.location },
                    { icon: "🕐", label: "Status", val: store.status },
                    { icon: "⭐", label: "Tier", val: store.tier },
                    { icon: "📦", label: "Products", val: `${products.length} listed` },
                  ].map((info) => (
                    <div key={info.label} style={{
                      background: c.panelBg, border: `1px solid ${c.border}`,
                      borderRadius: 11, padding: "14px 16px",
                      display: "flex", alignItems: "center", gap: 12,
                    }}>
                      <span style={{ fontSize: 18 }}>{info.icon}</span>
                      <div>
                        <p style={{ margin: "0 0 2px", fontSize: 9, color: c.textSoft, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase" }}>{info.label}</p>
                        <p style={{ margin: 0, fontSize: 12, fontWeight: 600, color: c.text }}>{info.val}</p>
                      </div>
                    </div>
                  ))}
                </div>
 
                {contactSent ? (
                  <div style={{
                    textAlign: "center", padding: "48px 24px",
                    background: `rgba(${rgb},0.05)`,
                    border: `1px solid rgba(${rgb},0.15)`,
                    borderRadius: 16,
                  }}>
                    <p style={{ fontSize: 36, margin: "0 0 14px" }}>✉️</p>
                    <p style={{ margin: "0 0 6px", fontSize: 16, fontWeight: 700, color: c.text }}>Message Sent!</p>
                    <p style={{ margin: 0, fontSize: 13, color: c.textSoft }}>The store team will get back to you soon.</p>
                  </div>
                ) : (
                  <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                    {[{ key: "name", placeholder: "Your name", type: "text" }, { key: "email", placeholder: "Email address", type: "email" }].map((field) => (
                      <input
                        key={field.key}
                        type={field.type}
                        placeholder={field.placeholder}
                        value={contactForm[field.key]}
                        onChange={(e) => setContactForm({ ...contactForm, [field.key]: e.target.value })}
                        style={{
                          padding: "12px 14px", borderRadius: 10,
                          border: `1px solid ${c.border}`,
                          background: c.inputBg, color: c.text,
                          fontSize: 13, fontFamily: "'DM Sans', sans-serif", outline: "none",
                        }}
                        onFocus={(e) => (e.target.style.borderColor = store.accent)}
                        onBlur={(e) => (e.target.style.borderColor = c.border)}
                      />
                    ))}
                    <textarea
                      placeholder="Your message…"
                      value={contactForm.message}
                      onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                      rows={5}
                      style={{
                        padding: "12px 14px", borderRadius: 10,
                        border: `1px solid ${c.border}`,
                        background: c.inputBg, color: c.text,
                        fontSize: 13, fontFamily: "'DM Sans', sans-serif",
                        outline: "none", resize: "vertical",
                      }}
                      onFocus={(e) => (e.target.style.borderColor = store.accent)}
                      onBlur={(e) => (e.target.style.borderColor = c.border)}
                    />
                    <button
                      onClick={() => { if (!contactForm.name || !contactForm.email || !contactForm.message) return; setContactSent(true); }}
                      style={{
                        padding: "13px 22px", fontSize: 13, fontWeight: 700,
                        background: `linear-gradient(135deg,${store.accent}cc,${store.accent})`,
                        border: "none", borderRadius: 10, color: "#fff",
                        cursor: "pointer", letterSpacing: "0.03em",
                        alignSelf: "flex-start",
                        opacity: (!contactForm.name || !contactForm.email || !contactForm.message) ? 0.4 : 1,
                        transition: "opacity 0.2s",
                        boxShadow: `0 4px 14px rgba(${rgb},0.28)`,
                      }}
                    >
                      Send Message →
                    </button>
                  </div>
                )}
              </div>
            )}
          </main>
        </div>
      </div>
 
      <CartToast toast={toast} accent={store.accent} onGoToCart={() => { handleClose(); setTimeout(onGoToCart, 420); }} />
    </>
  );
}