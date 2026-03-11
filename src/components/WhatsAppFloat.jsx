export default function WhatsAppFloat() {
  const message = encodeURIComponent(
    "Hello Sri Mallikarjuna Flower Decorations, I would like to inquire about decoration services."
  );
  return (
    <a
      href={`https://wa.me/919848047546?text=${message}`}
      className="whatsapp-float"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contact us on WhatsApp"
    >
      <i className="fab fa-whatsapp"></i>
      <span>Chat with us</span>
    </a>
  );
}
