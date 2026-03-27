import './Testimonials.css';

const imgAvatar1 = "/assets/f8f66f57ec2e00cf636541c379ad26c0e03fe1f5.png";
const imgAvatar2 = "/assets/38b0b3ed0a738e7a0a010b8050c1d09f9979d33d.png";
const imgAvatar3 = "/assets/7392b3bb18aade203057c8ab4c5ccb09cd3d2b31.png";

const iconStar = "/assets/954f52f391f69626f71762a7fe5c3c28836d7604.svg";
const iconVerified = "/assets/17cb01967fb48ade3c0d74799103fdd3451f3d5b.svg";

export default function Testimonials() {
  const testimonials = [
    {
      id: 1,
      bottles: '6 Bottles',
      text: (
        <>
          <p>
            <b>“Berlin Protocol gave me back the confidence I thought I'd lost forever.</b> The
            formula works fast, and my erections are stronger than they were in my twenties.
          </p>
          <p>
            My wife says she's never seen me this energized, and <b>our intimacy has reached
            incredible new heights.”</b>
          </p>
        </>
      ),
      name: 'Marcus Thompson',
      location: 'San Diego, California',
      avatar: imgAvatar1
    },
    {
      id: 2,
      bottles: '6 Bottles',
      text: (
        <>
          <p>
            <b>“I was skeptical about the Hitler bunker story, but the science is real.</b> Berlin
            Protocol not only restored my rock-solid erections—it saved my relationship. We're
            more connected than ever, and I feel like a new man.”
          </p>
        </>
      ),
      name: 'James W.',
      location: 'Austin, Texas',
      avatar: imgAvatar2
    },
    {
      id: 3,
      bottles: '6 Bottles',
      text: (
        <>
          <p>
            <b>“The transformation has been unbelievable.</b> Berlin Protocol addressed
            issues I didn't even know I had. My erections are powerful, my stamina is
            through the roof, and my prostate issues have completely disappeared. This formula
            is the real deal.”
          </p>
        </>
      ),
      name: 'James Anderson',
      location: 'Miami, Florida',
      avatar: imgAvatar3
    }
  ];

  return (
    <section className="testimonials-section">
      <div className="testimonials-container">
        
        <h2 className="testimonials-title">
          Real <span className="highlight">Berlin Protocol</span> Users.<br/>
          Real Life-Changing Results.
        </h2>

        <div className="testimonials-grid">
          {testimonials.map((t) => (
            <div key={t.id} className="testimonial-card">
              <div className="testimonial-header">
                <div className="stars-container">
                  {[...Array(5)].map((_, i) => (
                    <img key={i} src={iconStar} alt="Star" className="star-icon" />
                  ))}
                </div>
                <div className="bottles-badge">{t.bottles}</div>
              </div>

              <div className="testimonial-text">
                {t.text}
              </div>

              <div className="testimonial-user">
                <img src={t.avatar} alt={t.name} className="user-avatar" />
                <div className="user-info">
                  <h4 className="user-name">{t.name}</h4>
                  <p className="user-location">{t.location}</p>
                  <div className="verified-purchase">
                    <img src={iconVerified} alt="Verified" className="verified-icon" />
                    <p className="verified-text">Verified Purchase</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
