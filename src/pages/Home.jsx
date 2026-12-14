
import { Link } from "react-router-dom";

function Home() {
  return (
    <section className="hero">
      <p className="eyebrow">WELCOME TO GONGCODES</p>

      <h1>GongCodes Coffee House</h1>

      <p>
        Discover exceptional coffee, carefully selected from
        the world's finest coffee-growing regions.
      </p>

      <p>
        From rich, bold roasts to smooth, flavourful blends,
        there's a perfect cup waiting for you.
      </p>

      <Link to="/shop" className="primary-button">
        Explore Our Coffee
      </Link>
    </section>
  );
}

export default Home;
