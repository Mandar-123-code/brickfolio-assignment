import "./Testimonials.css";
import { FaStar, FaStarHalfAlt } from "react-icons/fa";

function Testimonials() {
  const reviews = [
    {
      text: "I had a fantastic experience with Brickfolio, largely due to Himanshu kumar. He was clear in explaining the next steps of the bank procedure and kept me updated about the referral bonus until I received it. His professionalism and support made the process much smoother. Highly recommend!",
      name: "Ritu sharma",
      img: "https://www.hridayica.com/images/testimonial/review-1.png",
    },
    {
      text: "I have a good experience with Brickfolio abd specially would like to thank Chirag for helping us at each step to buy our home. He was polite and very sincere towards resolving the issues whatever we had during search of the property. He was always one call away to deal with any of our concerns. Highly recommend",
      name: "PRERANA CHAVAN",
      img: "https://www.fmlogistic.in/app/uploads/sites/3/2023/06/Join-offices-India-career.jpg",
    },
    {
      text: "We had a good experience with Brickfolio. All team members like Onkar, Nipun, Saswata hold very good information about the market. They are very polite and ready for resolving the issues whatever we had during search of the property. Highly recommended!",
      name: "umesh agrawal",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSgoayZ3ssGNFlTlgHKRvTuNU3QDHsctWAy25s9oeCvhr39rZ0v",
    },
  ];

  return (
    <section className="testimonials">
      <div className="testimonial-wrapper">
        {}
        <div className="testimonial-left">
          <h2>Testimonials</h2>

          <div className="google-card">
            <div className="rating-section">
              <h3 style={{ textAlign: "center", fontSize: "5em" }}>4.7</h3>

              <div className="stars">
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStarHalfAlt />
              </div>
            </div>

            <div className="google-section">
              <h4>Google</h4>
              <p>average rating</p>

              <div className="google-logo">
                <img
                  src="https://s3-figma-hubfile-images-production.figma.com/hub/file/carousel/img/c8fd260bd00730736bcd50bac2a6b6a5240f678d"
                  alt=""
                  width={100}
                  height={70}
                  style={{ marginLeft: "10px" }}
                />
              </div>
            </div>
          </div>
        </div>

        {}
        <div className="testimonial-grid">
          {reviews.map((item, index) => (
            <div className="testimonial-card" key={index}>
              <p className="review-text">{item.text}</p>

              <div className="user-info">
                <img src={item.img} alt={item.name} />

                <div>
                  <h4>{item.name}</h4>

                  <div className="review-stars">
                    <FaStar />
                    <FaStar />
                    <FaStar />
                    <FaStar />
                    <FaStar />
                    <span
                      style={{
                        color: "black",
                        fontSize: "0.6em",
                        textAlign: "center",
                        padding: "5px",
                      }}
                    >
                      {3 - index} weeks ago
                    </span>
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

export default Testimonials;
