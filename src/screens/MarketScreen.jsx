import { useEffect, useState } from "react";
import { getMandiPrice } from "../services/mandiService.js";
import { MandiPrices } from "../components/market/MandiPrices.jsx";
import { Marketplace } from "../components/market/Marketplace.jsx";

const FEATURED_CROPS = ["Wheat", "Mustard", "Chickpea", "Corn"];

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
        if (active) setError("Failed to load market prices. Please check your network.");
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
          <h2 className="screen-title">Marketplace 🛒</h2>
          <p className="screen-subtitle">Live market prices and farmer marketplace</p>
        </div>
        <span className="badge success">Dadri Market</span>
      </div>

      {/* Mandi Prices Section */}
      <p className="section-title"><span className="emoji">📈</span> Today's Market Rates</p>
      <MandiPrices prices={prices} loading={loading} error={error} />

      <div className="divider" />

      {/* Farmer Marketplace */}
      <p className="section-title"><span className="emoji">🤝</span> Farmer Marketplace</p>
      <Marketplace />
    </div>
  );
}
