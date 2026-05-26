import "./stats.css";
import user from "./rating.png";
import review from "./review.png";

function Stats() {
  return (
    <section className="stats">
      <div className="stats-left">
        <h1>Numbers that speak for themselves</h1>
      </div>

      <div className="stats-right">
        <div className="stat-card">
          <div className="icon">
            <img src={user} alt="Users" width={100} />
          </div>

          <h2>718,000+</h2>
          <p>Happy Home Buyers</p>
        </div>

        <div className="stat-card">
          <div className="icon">
            <img src={review} alt="Users" width={100} />
          </div>

          <h2>4.7/5</h2>
          <p>Avg Ratings</p>
        </div>

        <div className="stat-card">
          <div className="icon">
            <img
              src="https://www.meritconformity.com/assets/images/red1.png"
              alt=""
              width={120}
              style={{ border: "10px solid white" }}
            />
          </div>

          <h2>100+</h2>
          <p>Property Expert</p>
        </div>
      </div>
    </section>
  );
}

export default Stats;
