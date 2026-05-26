import "./StickyBar.css";

function StickyBar() {
  return (
    <div className="sticky-bar">
      <div className="sticky-left">
        <div className="price-row">
          <h3>₹99</h3>

          <span>499/-</span>
        </div>

        <p>Limited Appointments Lefts</p>
      </div>

      <button>Schedule Now</button>
    </div>
  );
}

export default StickyBar;
