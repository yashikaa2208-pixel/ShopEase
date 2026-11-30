
function Hero() {
  return (
    <section className="hero" id="home">

      <div className="hero-content">

        <p className="hero-tag">
          THE NEW WAY TO DISCOVER
        </p>

        <h1>
          Find your next
          <br />
          <span>favourite thing.</span>
        </h1>

        <p className="hero-description">
          A little something for every version of you.
          Explore everyday essentials, thoughtful designs
          and things worth keeping.
        </p>

        <a href="#products" className="hero-btn">
          Explore collection <span>↗</span>
        </a>

        <div className="hero-note">
          <span>✳</span>
          Curated finds. Everyday prices.
        </div>

      </div>

      <div className="hero-visual">

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=900"
            alt="Red sneaker product"
          />
        </div>

        <div className="floating-label">
          <span>01 / 04</span>
          <p>Everyday favourites</p>
        </div>

        <div className="hero-circle">
          GOOD
          <br />
          FINDS
          <br />
          ONLY
        </div>

      </div>

    </section>
  );
}

export default Hero;
