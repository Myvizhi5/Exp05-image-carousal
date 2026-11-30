import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
const images = [
  {
    url: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=1600",
    title: "Discover Your Elegance",
    description: "Find your perfect look and express your unique style."
  },
  {
    url: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=1600",
    title: "Fashion Meets Confidence",
    description: "Make every moment a stylish one."
  },
  {
    url: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=1600",
    title: "Be Bold. Be Beautiful.",
    description: "Explore a collection made for your lifestyle."
  }
];

  const [current, setCurrent] = useState(0);

  const nextImage = () => {
    setCurrent((prev) => (prev + 1) % images.length);
  };

  const previousImage = () => {
    setCurrent((prev) =>
      (prev - 1 + images.length) % images.length
    );
  };

  useEffect(() => {
    const interval = setInterval(nextImage, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="website">

      <header>
        <h2 className="logo">LUMA<span>.</span></h2>

        <nav>
          <a href="#home">Home</a>
          <a href="#collection">Collection</a>
          <a href="#about">About</a>
        </nav>

        <a href="#collection" className="nav-btn">Explore</a>
      </header>

      <section className="carousel" id="home">

        <img
          src={images[current].url}
          alt="Fashion collection"
          className="carousel-image"
        />

        <div className="overlay"></div>

        <div className="carousel-content">
          <p className="eyebrow">THE EVERYDAY COLLECTION</p>

          <h1>{images[current].title}</h1>

          <p>{images[current].description}</p>

          <a href="#collection" className="shop-btn">
            Shop Collection →
          </a>
        </div>

        <div className="controls">
          <button onClick={previousImage}>❮</button>

          <span>{current + 1} / {images.length}</span>

          <button onClick={nextImage}>❯</button>
        </div>

        <div className="indicators">
          {images.map((image, index) => (
            <button
              key={index}
              className={current === index ? "active" : ""}
              onClick={() => setCurrent(index)}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

      </section>

      <section className="about" id="about">
        <p>WELCOME TO LUMA</p>
        <h2>Good Things, Beautifully Chosen.</h2>
        <p>
          Discover a carefully selected collection of fashion,
          accessories and everyday essentials.
        </p>
      </section>

      <section className="collection" id="collection">
        <h2>Our Popular Collection</h2>

        <div className="products">

          <div className="product">
            <img
              src="https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600"
              alt="Handbag"
            />
            <h3>Classic Handbag</h3>
            <p>₹1,499</p>
          </div>

          <div className="product">
            <img
              src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600"
              alt="Shoes"
            />
            <h3>Everyday Sneakers</h3>
            <p>₹2,299</p>
          </div>

          <div className="product">
            <img
              src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600"
              alt="Watch"
            />
            <h3>Minimal Watch</h3>
            <p>₹1,899</p>
          </div>

        </div>
      </section>

      <footer>
        <h2>LUMA<span>.</span></h2>
        <p>Designed for everyday living.</p>

        <hr />

        <h4>Designed & Developed by MYVIZHI S</h4>
        <p>Register Number: 212224040209</p>

        <p>© 2026 LUMA. All Rights Reserved.</p>
      </footer>

    </div>
  );
}

export default App;