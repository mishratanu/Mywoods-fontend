import Card from "../components/molecule/card";
import CardData from "../sampleData/cardData";
import { useNavigate } from "react-router-dom";

const HomeDetail = () => {
  const navigate = useNavigate();

  return (
    <>
      <section className="hero">
        <div className="hero-content">
          <h1>Premium Wood Collection</h1>

          <p>
            Discover sustainable and premium quality woods for furniture,
            interiors and construction projects.
          </p>

          <div className="hero-buttons">
            <button
              className="primary-btn"
              onClick={() => navigate("/woods")}
            >
              Explore Woods
            </button>

            <button
              className="secondary-btn"
              onClick={() => navigate("/contact")}
            >
              Contact Us
            </button>
          </div>
        </div>
      </section>

      <section className="why-us">
        <h2>Why Choose MyWoods?</h2>

        <div className="features">
          <div className="feature-card">
            <h3>🌳 Premium Quality</h3>
            <p>Premium hardwood selected with the best quality.</p>
          </div>

          <div className="feature-card">
            <h3>🚚 Fast Delivery</h3>
            <p>Quick delivery across India.</p>
          </div>

          <div className="feature-card">
            <h3>♻ Sustainable</h3>
            <p>Eco-friendly and responsibly sourced wood.</p>
          </div>
        </div>
      </section>

      <section className="featured">
        <h2>Featured Woods</h2>

        <div className="cardsClass">
          {CardData.map((item) => (
            <Card key={item.id} item={item} />
          ))}
        </div>
      </section>

      <section className="about-home">
        <div className="about-text">
          <h2>About MyWoods</h2>

          <p>
            We provide premium quality timber for homes, furniture and
            construction with sustainable sourcing and excellent customer
            service.
          </p>

          <button className="primary-btn">
            Learn More
          </button>
        </div>

        <div className="about-image">
          <img
            src="https://images.unsplash.com/photo-1517048676732-d65bc937f952?w=900"
            alt="Wood"
          />
        </div>
      </section>

      <section className="stats">
        <div>
          <h1>500+</h1>
          <p>Happy Customers</p>
        </div>

        <div>
          <h1>100+</h1>
          <p>Wood Types</p>
        </div>

        <div>
          <h1>10+</h1>
          <p>Years Experience</p>
        </div>

        <div>
          <h1>99%</h1>
          <p>Satisfaction</p>
        </div>
      </section>

      <section className="cta">
        <h2>Ready to Build Something Amazing?</h2>

        <p>Explore our premium collection today.</p>

        <button
          className="primary-btn"
          onClick={() => navigate("/woods")}
        >
          Shop Now
        </button>
      </section>
    </>
  );
};

export default HomeDetail;