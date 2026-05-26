import "./WhyChoose.css";

function WhyChoose() {
  const features = [
    {
      icon: "https://images.squarespace-cdn.com/content/v1/6516e025d78f7b38d8a97ae6/523185c7-474b-4df1-98e2-85cfc656a530/rating+%281%29.png?format=300w",

      title: "Expert Property Consultants",
      desc: "Experienced consultants providing tailored advice and expert guidance through every step of your real estate journey.",
    },
    {
      icon: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQvYbu6x4jZoxH5REEotS48VMeCpiOrR8k2l21iJrKgAzPZvs39",
      title: "Personalised Support",
      desc: "Personalized support to meet your unique requirements, helping you find the perfect property with precision and care.",
    },
    {
      icon: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRAaqkwK3BJYje8_340_5UO1CZldUPzSwnaraZ3Z8wHgg&s",
      title: "Transparent Process",
      desc: "A fully transparent process, keeping you informed at every stage, building trust and confidence in your investment.",
    },
    {
      icon: "https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcReMP9sOQ7V8EHr3io4PnSFL98Z1V_rccT04S--ZxuCbOfvh7P4",
      title: "Proven Results",
      desc: "Proven track record with successful deals and satisfied clients, delivering reliable results for all your real estate needs.",
    },
    {
      icon: "https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcTe0NZkbyx9dp1H5WVFzlmx7ehdOT08nVASCdEnmUz4FZBDdOTg",
      title: "Post-Sale Service",
      desc: "Our commitment extends beyond purchase, offering post-sale services to ensure a seamless and stress-free transition into your new home.",
    },
    {
      icon: "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcRzeG6u2EpxgcNOmTXArd6DCcvAP-5YiJKZu5X-JbTvfP3FwBVT",
      title: "Free Site Visits",
      desc: "Enjoy free site visits with our team to help you make informed decisions about your dream property.",
    },
  ];

  return (
    <section className="why">
      <h2>
        Why Choose <span>Brickfolio?</span>
      </h2>

      <div className="why-grid">
        {features.map((item, index) => (
          <div className="why-card" key={index}>
            <div className="why-icon">
              <img
                src={item.icon}
                alt=""
                width={100}
                style={{ mixBlendMode: "multiply" }}
              />
            </div>

            <h3>{item.title}</h3>

            <p>{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default WhyChoose;
