import "./About.css";

export default function About() {
  return (
    <div className="about-page">

      <div className="about-container">

        <div className="about-image">
          <img
            src="https://images.unsplash.com/photo-1511497584788-876760111969?w=800"
            alt="Wood"
          />
        </div>

        <div className="about-content">

          <h4>🌳 ABOUT MYWOODS</h4>

          <h1>Who We Are</h1>

          <p>
            MyWoods is your trusted destination for premium quality timber,
            plywood, hardwood and decorative wood products. We provide
            sustainable materials for homes, furniture and commercial projects.
          </p>

          <p>
            Our mission is to deliver high-quality products with affordable
            pricing, fast delivery and complete customer satisfaction.
          </p>

          <div className="about-boxes">

            <div className="box">
              <h2>500+</h2>
              <p>Happy Customers</p>
            </div>

            <div className="box">
              <h2>120+</h2>
              <p>Wood Products</p>
            </div>

            <div className="box">
              <h2>10+</h2>
              <p>Years Experience</p>
            </div>

          </div>

          <button className="about-btn">
            Explore Products
          </button>

        </div>

      </div>

    </div>
  );
}