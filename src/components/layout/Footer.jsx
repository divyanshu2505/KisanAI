export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div className="footer-brand-col">
          <div className="footer-logo">
            <div className="footer-logo-icon">🌾</div>
            <span className="footer-brand-name">Kisan AI</span>
          </div>
          <p className="footer-desc">
            India's intelligent farming platform. AI-powered crop management, market intelligence, and precision agriculture for modern farmers.
          </p>
        </div>

        <div className="footer-col">
          <div className="footer-col-title">Features</div>
          <ul>
            <li>AI Crop Assistant</li>
            <li>Disease Detection</li>
            <li>Market Prices</li>
            <li>Finance Tracker</li>
            <li>Irrigation Control</li>
          </ul>
        </div>

        <div className="footer-col">
          <div className="footer-col-title">Resources</div>
          <ul>
            <li>Documentation</li>
            <li>API Reference</li>
            <li>Community</li>
            <li>Blog</li>
          </ul>
        </div>

        <div className="footer-col">
          <div className="footer-col-title">Company</div>
          <ul>
            <li>About Us</li>
            <li>Contact</li>
            <li>Privacy Policy</li>
            <li>Terms of Service</li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© 2026 Kisan AI. All rights reserved.</span>
        <span>Made in India 🇮🇳</span>
      </div>
    </footer>
  );
}
