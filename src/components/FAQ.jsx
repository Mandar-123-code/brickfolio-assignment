import "./FAQ.css";

function FAQ() {
  const faqs = [
    {
      question: "What will I learn during the consultation?",
      answer:
        "You’ll get a detailed understanding of taxes, fees, loan options, property values, and the home-buying process tailored to your needs.",
    },
    {
      question: "How long is the consultation?",
      answer: "",
    },
    {
      question: "How do I schedule the consultation?",
      answer: "",
    },
    {
      question: "What happens if I don’t find the consultation helpful?",
      answer: "",
    },
  ];

  return (
    <section className="faq-container">
      {}
      <div className="faq-left">
        <h2>Still Not Convinced?</h2>

        <p>
          You’ve read the whole page. Why not take the next step and meet with
          us directly in the consultation? For just ₹99, you’ve got nothing to
          lose and everything to gain!
        </p>

        <button>Book Now 99rs</button>
      </div>

      {}
      <div className="faq-right">
        <h2>FAQs</h2>

        {faqs.map((item, index) => (
          <details
            key={index}
            className={`faq-item ${index === 0 ? "active" : ""}`}
            open={index === 0}
          >
            <summary>{item.question}</summary>

            {item.answer && <p>{item.answer}</p>}
          </details>
        ))}
      </div>
    </section>
  );
}

export default FAQ;
