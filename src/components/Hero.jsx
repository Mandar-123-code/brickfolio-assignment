import "./Hero.css";

import user from "./user.png";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-left">
        <h1 className="hero-title">
          Tired of Confusing <span>Home-Buying</span>
          <br />
          <span>Processes?</span> Taxes, Fees, & Hidden
          <br />
          Costs Holding You Back?
        </h1>

        <p className="hero-description">
          In this consultation, <strong>Gain Expert Guidance</strong> to make
          informed <strong>Home Buying Decisions</strong>, avoid hidden costs,
          and <strong>Buy Confidently.</strong>
        </p>

        <button className="hero-btn">Book Now for ₹99</button>
      </div>

      <div className="hero-right">
        <img src={user} alt="Consultant" className="hero-image" />
      </div>
    </section>
  );
}

export default Hero;
