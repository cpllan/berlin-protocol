import './QualityAssurance.css';

const imgBg = "/assets/9f24420c444c039666cc5533eae584e24c242649.png";
const iconLeaf = "/assets/30f50186f776af46e56137b1eaab9558ebb72d79.svg";
const iconPlant = "/assets/06599b57cfb39407e2fe6f7a01e3b68f3373ca7b.svg";
const iconDna = "/assets/3ea289ca2ac94b65ff42f3d621d8de6a552387f1.svg";
const iconPill = "/assets/3f10c2bb6b6c4b993a6b09fc29e0762528bd1212.svg";
const iconBottle = "/assets/3ecd304fabc7aa0e0dfb5d4fe559527ee35782e7.svg";
const iconCross = "/assets/2fd3295583b4c1faed294ed6f2c0ab6b9dd0371b.svg";

const imgGmp = "/assets/e0f9456421832c86d6b031fc7fb6af19fe21acc3.svg";
const imgUsaFlag = "/assets/cf9338747c33be865d46bc844e6185544cdcdb97.svg";
const imgFda = "/assets/1beb3dc2e704b1c9d5b6b1dfd0a843bb4654ab08.svg";

export default function QualityAssurance() {
  return (
    <section className="quality-section">
      <div className="quality-bg-wrapper">
        <img src={imgBg} alt="" className="quality-bg-image" />
        <div className="quality-bg-gradient" />
      </div>

      <div className="quality-top-container">
        <div className="features-column">
          <h2 className="features-title">
            Purity Without<br />
            <span className="highlight">Compromise</span>
          </h2>
          
          <div className="features-grid">
            <div className="feature-badge">
              <img src={iconLeaf} className="feature-badge-icon" alt="" />
              <p className="feature-badge-text">Natural Formula</p>
            </div>
            <div className="feature-badge">
              <img src={iconPlant} className="feature-badge-icon" alt="" />
              <p className="feature-badge-text">Plant Ingredients</p>
            </div>
            <div className="feature-badge">
              <img src={iconDna} className="feature-badge-icon" alt="" />
              <p className="feature-badge-text">Non GMO</p>
            </div>
            <div className="feature-badge">
              <img src={iconPill} className="feature-badge-icon" alt="" />
              <p className="feature-badge-text">Easy To Swallow</p>
            </div>
            <div className="feature-badge">
              <img src={iconBottle} className="feature-badge-icon" alt="" />
              <p className="feature-badge-text">No Stimulants</p>
            </div>
            <div className="feature-badge">
              <img src={iconCross} className="feature-badge-icon" alt="" />
              <p className="feature-badge-text">Non-Habit Forming</p>
            </div>
          </div>
        </div>

        <div className="shipping-card">
          <h3 className="shipping-card-title">
            Every 3 or 6<br />Bottles Order Gets<br />
            <span className="highlight">FREE Shipping Too!</span>
          </h3>
          <p className="shipping-card-subtitle">*96% Of Customers Order 6 Bottles</p>
          <div className="recommended-badge">Our Recommended Option</div>
        </div>
      </div>

      <div className="quality-bottom-container">
        <div className="quality-assurance-card">
          <div className="quality-assurance-content">
            <h2 className="qa-title">100% Quality Assurance</h2>
            <p className="qa-text">
              Berlin Protocol is soy-free, dairy-free, vegetarian, non-GMO, and
              subjected to third-party inspections to ensure high quality and purity.
              Each container is manufactured in the USA at a facility certified by Good
              Manufacturing Practices (GMP). The facility uses ultra-modern, precision-engineered machinery and infrared spectroscopy testing, operated under
              the strictest and most sterile conditions.
            </p>
            <p className="qa-disclaimer">
              However, we always recommend consulting your doctor before starting any new supplement.
              Additionally, never stop taking any medications without first speaking with your doctor.
            </p>
          </div>

          <div className="qa-badges-grid">
            <div className="qa-badge qa-badge-gmp">
              <img src={imgGmp} alt="GMP" />
              <span>Certified</span>
            </div>
            
            <div className="qa-badge qa-badge-usa">
              <img src={imgUsaFlag} alt="USA Flag" />
              <span>Assembled<br/>In The<br/>USA</span>
            </div>

            <div className="qa-badge qa-badge-fda">
              <span>Manufactured<br/>In A</span>
              <img src={imgFda} alt="FDA" />
              <span>Registered &<br/>Inspected Facility</span>
            </div>

            <div className="qa-badge qa-badge-tested">
              <div className="tested-number">
                <span className="tested-3">3</span>
                <span className="tested-rd-party"><span>rd</span><span>Party</span></span>
              </div>
              <div className="tested-btn">TESTED</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
