import "./Refund.css";

function Refund() {
  return (
    <section className="refund">
      <div className="refund-content">
        <h2>100% Money-Back</h2>

        <p className="refund-text">
          Your ₹99 ensures a dedicated consultant for your
          <br />
          one-on-one session. <strong>But here’s the best part</strong>
          <br />
          if you schedule and attend the meeting,
        </p>

        <div className="refund-box">We’ll refund the full amount!</div>

        <p className="win-text">It’s a win-win</p>

        <button>Book My Consultation for ₹99</button>
      </div>
    </section>
  );
}

export default Refund;
