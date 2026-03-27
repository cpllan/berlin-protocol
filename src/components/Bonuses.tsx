import './Bonuses.css';

const imgBonus1 = "/assets/d9883486b825f451638dcdae0828f461934885c0.png";
const imgBonus2 = "/assets/8d1b00fba98b6a25f984f15847d5f4a551b3259d.png";

export default function Bonuses() {
  return (
    <section className="bonuses-section">
      <div className="bonuses-container">
        
        <div className="bonuses-header">
          <p className="limited-time-offer">Limited Time Offer</p>
          <h2 className="bonuses-title">
            Order <span className="highlight">6 Bottles</span> or <span className="highlight">3 Bottles</span> of<br/>
            Berlin Protocol and Get <span className="bonuses-title-badge-bg">2 FREE BONUSES!</span>
          </h2>
        </div>

        <div className="bonuses-grid">
          {/* Bonus 1 */}
          <div className="bonus-card">
            <div className="bonus-image-wrapper">
              <img src={imgBonus1} alt="The Testosterone Optimization Protocol" className="bonus-image" />
              <div className="bonus-badge" style={{ right: '-20px' }}>
                <span className="bonus-badge-text-top">Digital<br/>Bonus</span>
                <span className="bonus-badge-number">#1</span>
              </div>
            </div>

            <div className="bonus-card-content">
              <h3 className="bonus-card-title">The Testosterone Optimization Protocol</h3>
              
              <div className="bonus-price">
                <span className="bonus-rrp">RRP $73.50</span>
                <span className="bonus-free">Today FREE</span>
              </div>

              <p className="bonus-description">
                <b>This manual reveals the classified techniques for maximizing your results with Berlin Protocol.</b> Discover <u>the optimal times to take it</u> for <b>peak testosterone optimization</b>…foods that work synergistically with the formula to enhance blood flow…powerful smoothie recipes that amplify the effects… and Commander Ward's personal protocols for maximum performance.
              </p>
            </div>
          </div>

          {/* Bonus 2 */}
          <div className="bonus-card">
            <div className="bonus-image-wrapper">
              <img src={imgBonus2} alt="The Alpha Male Bedroom Playbook" className="bonus-image" />
              <div className="bonus-badge" style={{ right: '-20px' }}>
                <span className="bonus-badge-text-top">Digital<br/>Bonus</span>
                <span className="bonus-badge-number">#2</span>
              </div>
            </div>

            <div className="bonus-card-content">
              <h3 className="bonus-card-title">The Alpha Male<br/>Bedroom Playbook</h3>
              
              <div className="bonus-price">
                <span className="bonus-rrp">RRP $73.50</span>
                <span className="bonus-free">Today FREE</span>
              </div>

              <p className="bonus-description">
                <b>This is the ultimate guide to sexual dominance and all-night stamina.</b> Learn the secret techniques used by elite military operatives to <b>maintain peak performance under pressure</b>… proven methods to delay climax and prolong her pleasure…and confidence-building strategies to <b>eliminate performance anxiety forever.</b>
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
