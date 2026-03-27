
import './Hero.css';

const bgImage = "/assets/790e73c4b29f039118e1c8e530ba2c1fab617b2d.png";
const iconPlay = "/assets/6489c53a5ec900539444606625b202e0f1d58f35.svg";
const iconContinue = "/assets/d3b1b575b3815672f2de6a4d25fd3cc13dd23cb6.svg";
const iconRestart = "/assets/a7d7ee84ee3b73758476c9aaa1e11ef2c117043a.svg";

// Logos
const logoNejm = "/assets/f0c8ae69bb6885e1a9a31c9509eb81c00f302c41.svg";
const logoPubmed = "/assets/851255754778dd357062beb7fd7446a3ea64fb6d.svg";
const logoNih = "/assets/63ea42b33f5621d35de035ac89ca7db20aa21930.svg";
const logoHopkins = "/assets/0fb3cb425466ee5b3f8f9f6db4c40c65262ffb71.svg";

export default function Hero() {
  return (
    <section className="hero-section">
      <div className="hero-bg-wrapper">
        <div className="hero-bg-overlay" />
        <div className="hero-bg-image-wrapper">
          <img src={bgImage} alt="" className="hero-bg-image" />
        </div>
        <div className="hero-bg-gradient" />
      </div>
      
      <div className="hero-content">
        <div className="hero-title-container">
          <h1 className="hero-title">
            ‘The Secret Hidden In Hitler's Bunker That <span className="highlight">SAVED MY MARRIAGE</span>’…
          </h1>
          <p className="hero-subtitle">
            (Now I Have The <span className="highlight">Rock-Hard Erections</span> Of A 20-Year-Old!)
          </p>
        </div>

        <div className="video-container">
          <div className="video-bg-wrapper">
            <div className="video-bg-overlay" />
            <div className="video-bg-image-wrapper">
              <img src={bgImage} alt="" className="video-bg-image" />
            </div>
            <div className="video-gradient" />
          </div>

          <div className="play-button-wrapper">
            <div className="play-button">
              <img src={iconPlay} alt="Play" className="play-icon" />
            </div>
          </div>

          <h2 className="welcome-back">Welcome Back</h2>
          <p className="already-watching">You’ve already starting watching this video</p>

          <div className="video-controls">
            <button className="control-btn btn-continue">
              <img src={iconContinue} alt="" className="btn-icon" />
              Continue watching
            </button>
            <button className="control-btn btn-restart">
              <img src={iconRestart} alt="" className="btn-icon" />
              Start from the beggining
            </button>
          </div>
        </div>

        <p className="load-warning">
          Video may take 10 seconds to load. Make sure your sound is on.
        </p>

        <div className="logos-container">
          <div className="logos-track">
            <div className="logos-group">
              <img src={logoNejm} alt="NEJM" className="logo-item logo-nejm" />
              <img src={logoPubmed} alt="PubMed" className="logo-item" />
              <img src={logoNih} alt="NIH" className="logo-item" />
              <img src={logoHopkins} alt="Johns Hopkins" className="logo-item" />
            </div>
            <div className="logos-group" aria-hidden="true">
              <img src={logoNejm} alt="NEJM" className="logo-item logo-nejm" />
              <img src={logoPubmed} alt="PubMed" className="logo-item" />
              <img src={logoNih} alt="NIH" className="logo-item" />
              <img src={logoHopkins} alt="Johns Hopkins" className="logo-item" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
