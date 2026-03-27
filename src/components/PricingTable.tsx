
import './PricingTable.css';

const img1Bottle = "/assets/abccd4172054d9f57727ff73a6fef121b6678eb3.png";
const imgMultipleBottles = "/assets/0a91f48924d43dd2324746ac107262bdd8f2d6cf.png";
const paymentMethods = "/assets/0b86c2666cbd1a819ca98d12566d7b56daaefecb.png";

const iconCross = "/assets/9374ce4bf9066a656837902cd5675d4e4af825d5.svg";
const iconRibbon = "/assets/0570d14b35454ae951035f7c663038c07d32e948.svg";
const iconBooks = "/assets/a004ec3cb18e262f0f523bc4a9902d532fd4b30d.svg";
const iconTruck = "/assets/5de4f15e00b9a5506bf3171370346824e04e29c2.svg";

const iconCart = "/assets/cbcbd0000d9d5515d9bce8054a635414c74f1aa7.svg";
const iconArrow = "/assets/32da2c41c85153d42ba5c8b8920b9ead4a159801.svg";

export default function PricingTable() {
  return (
    <section className="pricing-section">
      <div className="pricing-container">
        
        <div className="pricing-header">
          <h2 className="pricing-title">
            Claim your <span className="highlight">discounted</span> Berlin Protocol while stocks last 
            <span className="pricing-timer">4:13</span>
          </h2>
        </div>

        <div className="pricing-cards">
          {/* Card 1: 1 Bottle */}
          <div className="pricing-card">
            <div className="circle-badge">
              <span>Save</span>
              <span>$128</span>
            </div>
            
            <div className="card-header">
              <h3 className="card-title">1 Bottle</h3>
              <p className="card-subtitle">30 Day Supply</p>
            </div>

            <img src={img1Bottle} alt="1 Bottle" className="product-image" />

            <div className="price-display">
              <span className="amount">$69</span>
              <span className="unit">/bottle</span>
            </div>

            <div className="features-list">
              <div className="feature-item">
                <img src={iconCross} alt="" className="feature-icon" />
                <span>2 Free E-books</span>
              </div>
              <div className="feature-item">
                <img src={iconRibbon} alt="" className="feature-icon" />
                <span>180 Days Guarantee</span>
              </div>
            </div>

            <div className="total-display">
              <p className="total-price">
                Total <span className="strikethrough">$197</span> $69
              </p>
              <p className="shipping-fee">+ $6.95 US SHIPPING</p>
            </div>

            <a href="#" className="add-to-cart-btn">
              <img src={iconCart} alt="" className="btn-icon-left" />
              <span className="btn-text">Add to Cart</span>
              <img src={iconArrow} alt="" className="btn-icon-right" />
            </a>

            <img src={paymentMethods} alt="Payment Methods" className="payment-methods" />
          </div>

          {/* Card 2: 6 Bottles (Featured) */}
          <div className="pricing-card featured">
            <div className="pricing-tag">Best Value</div>
            <div className="circle-badge">
              <span>Save</span>
              <span>$888</span>
            </div>
            
            <div className="card-header">
              <h3 className="card-title">6 Bottles</h3>
              <p className="card-subtitle">180 Day Supply</p>
            </div>

            <img src={imgMultipleBottles} alt="6 Bottles" className="product-image" />

            <div className="price-display">
              <span className="amount">$49</span>
              <span className="unit">/bottle</span>
            </div>

            <div className="features-list">
              <div className="feature-item">
                <img src={iconBooks} alt="" className="feature-icon" />
                <span>2 Free E-books</span>
              </div>
              <div className="feature-item">
                <img src={iconTruck} alt="" className="feature-icon" />
                <span>Biggest Discount</span>
              </div>
              <div className="feature-item">
                <img src={iconRibbon} alt="" className="feature-icon" />
                <span>180 Days Guarantee</span>
              </div>
            </div>

            <div className="total-display">
              <p className="total-price">
                Total <span className="strikethrough">$1182</span> $294
              </p>
            </div>

            <a href="#" className="add-to-cart-btn">
              <img src={iconCart} alt="" className="btn-icon-left" />
              <span className="btn-text">Add to Cart</span>
              <img src={iconArrow} alt="" className="btn-icon-right" />
            </a>

            <img src={paymentMethods} alt="Payment Methods" className="payment-methods" style={{marginTop: '32px'}} />
          </div>

          {/* Card 3: 3 Bottles */}
          <div className="pricing-card">
            <div className="pricing-tag pricing-tag-dark">Most Popular</div>
            <div className="circle-badge">
              <span>Save</span>
              <span>$414</span>
            </div>
            
            <div className="card-header">
              <h3 className="card-title">3 Bottles</h3>
              <p className="card-subtitle">90 Day Supply</p>
            </div>

            {/* Note: In the design mock, the 3 bottles image also shows 6 bottles in the URL exported, but we'll use the supplied asset */}
            <img src={imgMultipleBottles} alt="3 Bottles" className="product-image" />

            <div className="price-display">
              <span className="amount">$59</span>
              <span className="unit">/bottle</span>
            </div>

            <div className="features-list">
              <div className="feature-item">
                <img src={iconBooks} alt="" className="feature-icon" />
                <span>2 Free E-books</span>
              </div>
              <div className="feature-item">
                <img src={iconRibbon} alt="" className="feature-icon" />
                <span>180 Days Guarantee</span>
              </div>
            </div>

            <div className="total-display">
              <p className="total-price">
                Total <span className="strikethrough">$1182</span> $294
              </p>
            </div>

            <a href="#" className="add-to-cart-btn">
              <img src={iconCart} alt="" className="btn-icon-left" />
              <span className="btn-text">Add to Cart</span>
              <img src={iconArrow} alt="" className="btn-icon-right" />
            </a>

            <img src={paymentMethods} alt="Payment Methods" className="payment-methods" />
          </div>

        </div>
      </div>
    </section>
  );
}
