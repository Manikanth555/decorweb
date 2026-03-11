import { useState } from "react";
import { galleryItems, galleryFilters } from "../data/gallery";

export default function Gallery({ onImageClick }) {
  const [filter, setFilter] = useState("all");

  const filtered = galleryItems.filter(
    (item) => filter === "all" || item.category === filter
  );

  return (
    <section id="gallery" className="section section-gallery">
      <div className="container">
        <p className="section-badge">Portfolio</p>
        <h2 className="section-title">Our Work Gallery</h2>
        <p className="section-desc">A glimpse of our exquisite floral arrangements</p>
        <div className="gallery-filters">
          {galleryFilters.map(({ id, label }) => (
            <button
              key={id}
              className={`filter-btn ${filter === id ? "active" : ""}`}
              onClick={() => setFilter(id)}
            >
              {label}
            </button>
          ))}
        </div>
        <div className="gallery-grid">
          {filtered.map((item, idx) => (
            <button
              key={`${item.category}-${idx}`}
              type="button"
              className="gallery-item"
              onClick={() => onImageClick(item.src, item.alt)}
              style={{ animation: "fadeIn 0.5s ease forwards" }}
            >
              <img src={item.src} alt={item.alt} loading="lazy" />
              <div className="gallery-overlay">
                <i className="fas fa-search-plus"></i>
              </div>
            </button>
          ))}
        </div>
        <div className="gallery-cta">
          <a
            href="https://photos.app.goo.gl/9prT3nc2CynGW1eC8"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
          >
            View Full Photo Gallery
          </a>
        </div>
      </div>
    </section>
  );
}
