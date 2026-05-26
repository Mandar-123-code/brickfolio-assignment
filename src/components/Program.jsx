import "./program.css";

function Program() {
  const users = [
    {
      image:
        "https://images.bhaskarassets.com/web2images/521/2023/09/26/new-project-1_1695702080.jpg",
      text: "First-time home buyers who feel overwhelmed by the process.",
    },
    {
      image:
        "https://5.imimg.com/data5/SELLER/Default/2024/8/440929255/HS/RR/IG/212530034/important-home-loan-lessons-500x500.jpg",
      text: "Those confused about financing options and loan terms.",
    },
    {
      image:
        "https://mldlprodstorage.blob.core.windows.net/live/2025/07/Property-tax-blog.jpg",
      text: "Buyers unsure about taxes, fees, and hidden costs.",
    },
    {
      image:
        "https://c8.alamy.com/zooms/9/51dba405824047fcbc4b8122ba184bc7/pnec0p.jpg",
      text: "Anyone looking to buy a new home but not sure where to start.",
    },
  ];

  return (
    <section className="program">
      <div className="program-heading">
        <h2>
          Who is this
          <span> Consultation Program For?</span>
        </h2>
      </div>

      <div className="program-grid">
        {users.map((item, index) => (
          <div className="program-card" key={index}>
            <img src={item.image} alt="program-user" />

            <p>{item.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Program;
