import { useFadeIn } from "../hooks/useFadeIn";
import { services } from "../data/services";

export default function Services() {
  const ref = useFadeIn();
  return (
    <section id="services" className="section section-services" ref={ref}>
      <div className="container">
        <p className="section-badge">What We Offer</p>
        <h2 className="section-title">Our Premium Services</h2>
        <p className="section-desc">Elegant floral arrangements for every celebration</p>
        <div className="services-grid">
          {services.map(({ icon, title, description, highlight }) => (
            <article
              key={title}
              className={`service-card fade-up ${highlight ? "service-card-haldi" : ""}`}
            >
              <div className="service-icon">
                <i className={`fas ${icon}`}></i>
              </div>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
