import "./Challenges.css";

const challengesData = [
  {
    id: "1",
    emoji: "😡",
    title: "I can’t identify the various real estate taxes and fees.",
    desc: "Our experts will simplify all the costs, ensuring no hidden fees surprise you.",
  },
  {
    id: "2",
    emoji: "😵‍💫",
    title: "Confused between fixed-rate and floating-rate loans?",
    desc: "We'll guide you through the right financing options based on your unique needs.",
  },
  {
    id: "3",
    emoji: "😕",
    title: "Legal paperwork and documentation are confusing.",
    desc: "Get help navigating legal paperwork to meet all home-buying requirements.",
  },
  {
    id: "4",
    emoji: "🤔",
    title: "Unsure if you're paying too much?",
    desc: "Our consultants will help you assess the true market value so you don’t overpay.",
  },
];

function Challenges() {
  return (
    <section className="challenges-section">
      <div className="challenges-container">
        {}
        <div className="heading-wrapper">
          <h3 className="small-heading">Overcome with Common</h3>

          <h1 className="main-heading">Home-Buying Challenges</h1>
        </div>

        {}
        <div className="cards-grid">
          {challengesData.map((item) => (
            <div className="challenge-card" key={item.id}>
              {}
              <div className="icon-wrapper">
                <div className="icon-circle">
                  <span className="emoji">{item.emoji}</span>
                </div>

                <div className="badge-number">{item.id}</div>
              </div>

              {}
              <div className="card-content">
                <h2>{item.title}</h2>

                <p>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {}
        <div className="button-wrapper">
          <button className="consult-btn">
            Book Your Personalized Consultation Now
          </button>
        </div>
      </div>
    </section>
  );
}

export default Challenges;
