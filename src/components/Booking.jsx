import { useState } from "react";
import { supabase } from "../lib/supabase";

export default function Booking() {
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.target;
    const data = {
      name: form.name.value,
      phone: form.phone.value,
      event_type: form.eventType.value,
      event_date: form.eventDate.value,
      location: form.location.value,
      message: form.message.value || null,
    };

    setSubmitting(true);
    const { error } = await supabase.from("bookings").insert([data]);
    setSubmitting(false);

    if (error) {
      alert("Booking failed. Please try again or contact us directly.");
      console.error("Supabase error:", error);
    } else {
      alert("Booking submitted successfully! We will contact you soon.");
      form.reset();
    }
  };

  return (
    <section id="booking" className="section section-booking">
      <div className="container">
        <p className="section-badge">Reserve</p>
        <h2 className="section-title">Book Your Decoration</h2>
        <p className="section-desc">Fill the form below and we'll get back to you shortly</p>
        <form className="booking-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="name">Name <span>*</span></label>
              <input type="text" id="name" name="name" required placeholder="Your full name" />
            </div>
            <div className="form-group">
              <label htmlFor="phone">Phone Number <span>*</span></label>
              <input type="tel" id="phone" name="phone" required placeholder="+91 98480 47546" />
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="eventType">Event Type <span>*</span></label>
              <select id="eventType" name="eventType" required>
                <option value="">Select event type</option>
                <option value="wedding">Wedding</option>
                <option value="stage">Stage / Reception</option>
                <option value="birthday">Birthday</option>
                <option value="temple">Temple / Pooja</option>
                <option value="car">Car Decoration</option>
                <option value="other">Other</option>
              </select>
            </div>
            <div className="form-group">
              <label htmlFor="eventDate">Event Date <span>*</span></label>
              <input type="date" id="eventDate" name="eventDate" required />
            </div>
          </div>
          <div className="form-group">
            <label htmlFor="location">Location <span>*</span></label>
            <input type="text" id="location" name="location" required placeholder="Event venue address" />
          </div>
          <div className="form-group">
            <label htmlFor="message">Message</label>
            <textarea id="message" name="message" rows="4" placeholder="Share your vision or special requirements..."></textarea>
          </div>
          <button type="submit" className="btn btn-primary btn-full" disabled={submitting}>
            {submitting ? "Submitting..." : "Submit Booking Request"}
          </button>
        </form>
      </div>
    </section>
  );
}
