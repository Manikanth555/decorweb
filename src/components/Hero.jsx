export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-bg">
        <div className="hero-video-wrap">
          <video
            className="hero-video"
            autoPlay
            muted
            loop
            playsInline
            poster="https://images.unsplash.com/photo-1728566849631-f394d468f4be?q=80&w=1920&auto=format&fit=crop"
          >
            <source
              src="https://cdn.coverr.co/videos/coverr-elegant-wedding-floral-decoration-4845219/1080p.mp4"
              type="video/mp4"
            />
          </video>
        </div>
        <div className="hero-overlay"></div>
      </div>
      <div className="hero-content">
        <p className="hero-badge">Premium Floral Artistry</p>
        <h1 className="hero-title">Sri Mallikarjuna Flower Decorations</h1>
        <p className="hero-subtitle">Premium Wedding & Event Decoration Services</p>
        <p className="hero-desc">
          Transforming celebrations with exquisite floral designs across Hyderabad & Telangana
        </p>
        <div className="hero-buttons">
          <a href="#gallery" className="btn btn-primary">View Gallery</a>
          <a href="#booking" className="btn btn-outline">Book Decoration</a>
        </div>
      </div>
      <div className="hero-scroll">
        <a href="#services" className="hero-scroll-link" aria-label="Scroll to services">
          <i className="fas fa-chevron-down"></i>
        </a>
      </div>
    </section>
  );
}
