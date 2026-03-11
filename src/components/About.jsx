import { useEffect, useRef, useState } from "react";

const stats = [
  { target: 20, label: "Years Experience", suffix: "+" },
  { target: 1000, label: "Events Completed", suffix: "+" },
  { target: 100, label: "Client Satisfaction", suffix: "%" },
];

export default function About() {
  const sectionRef = useRef(null);
  const [animated, setAnimated] = useState(false);
  const countersRef = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !animated) {
          setAnimated(true);
          sectionRef.current?.querySelectorAll(".fade-up").forEach((el) => el.classList.add("visible"));
        }
      },
      { threshold: 0.3 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, [animated]);

  useEffect(() => {
    if (!animated) return;
    const timers = countersRef.current.map((el, i) => {
      if (!el) return null;
      const target = stats[i].target;
      const duration = 2000;
      const step = target / (duration / 16);
      let current = 0;
      const update = () => {
        current += step;
        if (current < target) {
          el.textContent = Math.floor(current);
          return requestAnimationFrame(update);
        }
        el.textContent = target;
      };
      return setTimeout(update, 300);
    });
    return () => timers.forEach(clearTimeout);
  }, [animated]);

  return (
    <section id="about" className="section section-about" ref={sectionRef}>
      <div className="container">
        <div className="about-grid">
          <div className="about-content fade-up">
            <p className="section-badge">About Us</p>
            <h2 className="section-title">Crafting Memories with Flowers</h2>
            <p className="about-text">
              Sri Mallikarjuna Flower Decorations provides premium flower decoration
              services for weddings, events, and celebrations across Andhra Pradesh
              and Telangana.
            </p>
            <p className="about-text">
              With over two decades of experience, we specialize in mandap decoration,
              stage floral backdrops, car decoration, Bonalu Thottela designs, pooja
              setups, haldi ceremonies and complete event styling. We use fresh premium
              flowers and creative design concepts to deliver unforgettable experiences.
            </p>
            <div className="about-stats">
              {stats.map(({ target, label, suffix }, i) => (
                <div key={label} className="about-stat">
                  <span
                    className="about-stat-num"
                    ref={(el) => (countersRef.current[i] = el)}
                  >
                    0
                  </span>
                  {suffix}
                  <span className="about-stat-label">{label}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="about-image fade-up">
            <img
              src="https://png.pngtree.com/background/20250309/original/pngtree-unique-wedding-background-hd-photos-for-trendy-decor-picture-image_16311421.jpg"
              alt="Sri Mallikarjuna Flower Decorations team at work"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
