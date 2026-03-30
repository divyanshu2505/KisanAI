import { useEffect, useState } from "react";
import { getMandiPrice } from "../services/mandiService.js";
import { MandiPrices } from "../components/market/MandiPrices.jsx";
import { Marketplace } from "../components/market/Marketplace.jsx";

const FEATURED_CROPS = ["Gehu", "Sarson", "Chana", "Makka"];

export function MarketScreen() {
  const [prices, setPrices]   = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);

    async function load() {
      try {
        const results = await Promise.all(
          FEATURED_CROPS.map((crop) =>
            getMandiPrice({ crop, state: "Haryana", market: "Dadri" })
          )
        );
        if (active) setPrices(results);
      } catch (err) {
        if (active) setError("Mandi prices load nahi huye. Network check karo.");
      } finally {
        if (active) setLoading(false);
      }
    }

    load();
    return () => { active = false; };
  }, []);

  return (
    <div>
      {/* Title */}
      <div className="screen-title-bar">
        <div>
          <h2 className="screen-title">Bazaar 🛒</h2>
          <p className="screen-subtitle">Live mandi bhav aur farmer marketplace</p>
        </div>
        <span className="badge success">Dadri Mandi</span>
      </div>

      {/* Mandi Prices Section */}
      <p className="section-title"><span className="emoji">📈</span> Aaj ke Mandi Bhav</p>
      <MandiPrices prices={prices} loading={loading} error={error} />

      <div className="divider" />

      {/* Farmer Marketplace */}
      <p className="section-title"><span className="emoji">🤝</span> Farmer Marketplace</p>
      <Marketplace />
    </div>
  );
}
