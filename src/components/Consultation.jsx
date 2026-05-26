import "./Consultation.css";

const points = [
  "A personalised consultation to simplify the home-buying process.",
  "Guidance on taxes, fees, and hidden costs.",
  "A clear understanding of loan options and financing plans.",
  "Market analysis to help you assess property value.",
  "Answers to any specific questions you have about your home-buying journey.",
];

export default function Consultation() {
  return (
    <div className="consultation-wrapper">
      <section className="consultation" aria-label="What You'll Get for ₹99">
        {}
        <div className="consultation-left">
          <h2 className="consultation-heading">What You’ll Get for ₹99</h2>

          <div className="points">
            {points.map((text, i) => (
              <div className="point" key={i}>
                <span className="point-dot" aria-hidden="true" />

                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>

        {}
        <div className="consultation-right">
          <div className="consultation-image-wrap">
            <img
              src="https://nttidco.com/wp-content/uploads/2022/06/Liaison-Consultancy-Services.jpg"
              alt="Consultation handshake"
              className="consultation-image"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
