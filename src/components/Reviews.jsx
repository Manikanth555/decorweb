import { useFadeIn } from "../hooks/useFadeIn";
import { reviews } from "../data/reviews";

export default function Reviews() {
  const ref = useFadeIn();
  return (
    <section id="reviews" className="section section-reviews" ref={ref}>
      <div className="container">
        <p className="section-badge">Testimonials</p>
        <h2 className="section-title">What Our Clients Say</h2>
        <p className="section-desc">
          Trusted by hundreds of families for their special occasions
        </p>
        <div className="reviews-grid">
          {reviews.map(({ stars, text, author }) => (
            <article key={author} className="review-card fade-up">
              <div className="review-stars">{"★".repeat(stars)}</div>
              <p className="review-text">{text}</p>
              <p className="review-author">{author}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
