export default function Contact() {
  return (
    <section id="contact" className="section section-contact">
      <div className="container">
        <p className="section-badge">Get in Touch</p>
        <h2 className="section-title">Contact Us</h2>
        <p className="section-desc">We'd love to hear from you</p>
        <div className="contact-grid">
          <div className="contact-info">
            <div className="contact-item">
              <i className="fas fa-phone-alt"></i>
              <div>
                <a href="tel:+919848047546">+91 98480 47546</a>
                <a href="tel:+917989479902">+91 79894 79902</a>
              </div>
            </div>
            <div className="contact-item">
              <i className="fas fa-map-marker-alt"></i>
              <span>Hyderabad, Telangana</span>
            </div>
            <div className="contact-item">
              <i className="fas fa-envelope"></i>
              <a href="mailto:manikanth903@gmail.com">manikanth903@gmail.com</a>
            </div>
            <div className="contact-social">
              <a href="https://wa.me/919848047546" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
                <i className="fab fa-whatsapp"></i>
              </a>
              <a href="#" aria-label="Facebook">
                <i className="fab fa-facebook-f"></i>
              </a>
              <a href="#" aria-label="Instagram">
                <i className="fab fa-instagram"></i>
              </a>
            </div>
          </div>
          <div className="contact-map">
            <iframe
              src="https://www.google.com/maps?q=17.4845511,78.57436&hl=en&z=16&output=embed"
              width="100%"
              height="300"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              title="Sri Mallikarjuna Flower Decorations Location - Hyderabad"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
