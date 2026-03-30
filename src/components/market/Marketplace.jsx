// ── Marketplace ───────────────────────────────────────────────────────────────
// Farmer-to-farmer listing cards with seller avatar, contact button, sell/buy tags

import { useState } from "react";

const LISTINGS = [
  {
    id: 1, type: "sell",
    title: "Gehu — Premium Quality",
    seller: "Rakesh Yadav",
    location: "Charkhi Dadri",
    qty: "50 quintal",
    price: "₹2,300/q",
    desc: "Newly harvested, moisture < 12%. Ready for immediate delivery.",
    badge: "🔥 Hot",
    badgeType: "danger",
    postedAgo: "2 ghante pehle"
  },
  {
    id: 2, type: "buy",
    title: "Sarson Khareednee Hai",
    seller: "Suresh Sharma",
    location: "Bhiwani",
    qty: "20 quintal",
    price: "₹5,100/q",
    desc: "Top rate par kharidenge. Grading aur testing ki suvidha uplabdh.",
    badge: "✅ Verified",
    badgeType: "success",
    postedAgo: "Kal"
  },
  {
    id: 3, type: "sell",
    title: "Chana Dal — Dehusked",
    seller: "Mohan Patel",
    location: "Hisar",
    qty: "15 quintal",
    price: "₹5,800/q",
    desc: "Machine-cleaned, uniform size. Bulk discount available.",
    badge: "📦 Ready",
    badgeType: "info",
    postedAgo: "3 din pehle"
  },
  {
    id: 4, type: "sell",
    title: "Makka (Yellow)",
    seller: "Vijay Singh",
    location: "Rohtak",
    qty: "80 quintal",
    price: "₹1,950/q",
    desc: "Poultry feed grade. Moisture 12.5%. Transport upalabdh.",
    badge: "🌽 Fresh",
    badgeType: "success",
    postedAgo: "5 ghante pehle"
  }
];

function getInitials(name) {
  return name.split(" ").map((w) => w[0]).slice(0, 2).join("").toUpperCase();
}

const AVATAR_COLORS = ["#1a7a4a", "#1e5fa8", "#7c3aed", "#d97706", "#dc2626"];

export function Marketplace() {
  const [contactedId, setContactedId] = useState(null);

  function handleContact(id) {
    setContactedId(id);
    setTimeout(() => setContactedId(null), 2500);
  }

  return (
    <div className="item-grid">
      {LISTINGS.map((item, idx) => {
        const avatarColor = AVATAR_COLORS[idx % AVATAR_COLORS.length];
        const isContacted = contactedId === item.id;
        const isBuy = item.type === "buy";

        return (
          <div key={item.id} className="market-item-card">
            {/* Header */}
            <div className="market-item-header">
              <div style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
                {/* Seller avatar */}
                <div style={{
                  width: "40px", height: "40px", borderRadius: "50%",
                  background: avatarColor, color: "white",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: "13px", fontWeight: "800", flexShrink: 0
                }}>
                  {getInitials(item.seller)}
                </div>
                <div>
                  <div className="market-item-title">{item.title}</div>
                  <div style={{ fontSize: "11px", color: "var(--text-muted)", marginTop: "1px" }}>
                    👤 {item.seller} · 📍 {item.location}
                  </div>
                </div>
              </div>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "4px", flexShrink: 0 }}>
                <span className={`badge ${item.badgeType}`}>{item.badge}</span>
                <span style={{
                  fontSize: "10px", fontWeight: "700",
                  padding: "2px 8px", borderRadius: "9999px",
                  background: isBuy ? "rgba(59,130,246,0.12)" : "rgba(26,122,74,0.12)",
                  color: isBuy ? "var(--blue-800)" : "var(--green-700)"
                }}>
                  {isBuy ? "KHARIDNA HAI" : "BECHNA HAI"}
                </span>
              </div>
            </div>

            {/* Details */}
            <div className="market-item-meta">
              <div style={{ display: "flex", gap: "16px", marginBottom: "6px" }}>
                <span>📦 {item.qty}</span>
                <span style={{ fontWeight: "700", color: "var(--green-600)" }}>{item.price}</span>
              </div>
              <div style={{ color: "var(--text-secondary)", marginBottom: "4px" }}>{item.desc}</div>
              <div style={{ fontSize: "10px", color: "var(--text-muted)" }}>🕐 {item.postedAgo}</div>
            </div>

            {/* Contact button */}
            <button
              type="button"
              id={`contact-seller-${item.id}`}
              className="contact-btn"
              onClick={() => handleContact(item.id)}
              style={{
                background: isContacted ? "var(--green-500)" : undefined,
                color: isContacted ? "white" : undefined,
                transition: "all 0.2s ease"
              }}
            >
              {isContacted ? "✅ Message Bheja Gaya!" : `📞 ${item.seller} se Sampark Karo`}
            </button>
          </div>
        );
      })}
    </div>
  );
}
