
import './Guarantee.css';

const bgImage = "/assets/c89561d9b13600d8e73185e44836a2d29ac628b8.png";
const badgeSvg = "/assets/0e3f5593f047711518b8cba5098136623106aa2a.svg";

export default function Guarantee() {
  return (
    <section className="guarantee-section">
      <div className="guarantee-bg-effect">
        <img src={bgImage} alt="" className="guarantee-bg-image" />
        <div className="guarantee-bg-gradient" />
      </div>

      <div className="guarantee-container">
        <div className="guarantee-image-wrapper">
          <div className="guarantee-picture-container">
            <img src={bgImage} alt="Happy couple" className="guarantee-picture" />
          </div>
          <img src={badgeSvg} alt="180 Days Money Back Guarantee" className="guarantee-badge" />
        </div>

        <div className="guarantee-content">
          <h2 className="guarantee-title">
            180 DAY MONEY<br/>
            BACK GUARANTEE
          </h2>
          
          <div className="guarantee-text">
            <p>
              When you order any amount of Berlin Protocol today—one container,
              three containers, or six— you’re covered by a
            </p>
            <span className="text-highlight-bg">100% Money Back Guarantee good for 180 days</span>
            <p>
              If you’re like the overwhelming majority of Berlin Protocol users, you’ll be
              thrilled with your results. But if it doesn’t exceed your expectations, simply
              call or email our friendly customer support team. <span className="text-bold">Say you’d like a refund,
              and your investment will be returned to you in full. Every penny.</span>
            </p>
            <p>
              You don’t need to give a reason. This Money Back Guarantee is
              “<span className="text-bold text-underline">no questions asked.</span>” It doesn’t matter if you use every scoop of powder,
              or you never get around to trying it at all.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
