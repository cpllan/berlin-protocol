import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer-section">
      <div className="footer-container">
        <div className="footer-top">
          <h2 className="footer-logo">
            BERLIN <span className="highlight">PROTOCOL</span>
          </h2>
          <div className="footer-links">
            <a href="#" className="footer-link">Privacy Policy</a>
            <a href="#" className="footer-link">Terms of Service</a>
            <a href="#" className="footer-link">Refunds/Returns</a>
            <a href="#" className="footer-link">Contact Support</a>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-disclaimer">
            Supernatural Man LLC is the retailer of this product. Supernatural Man LLC is a registered trademark of Supernatural Man LLC, a Texas corporation located at 2186 Jackson Keller Rd PMB 3057, San Antonio, Texas 78213, USA and used by permission. Supernatural Man LLC role as retailer does not constitute an endorsement, approval or review of this product or any claim, statement or opinion used in promotion of this product. 'Statements on this website have not been evaluated by the Food and Drug Administration. Products are not intended to diagnose, treat, cure or prevent any disease.
          </p>
        </div>
      </div>
    </footer>
  );
}
