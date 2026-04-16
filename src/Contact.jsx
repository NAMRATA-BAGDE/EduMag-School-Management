import React from 'react';
import './index.css'; // CSS file ko link kiya

function Contact() {
  // Simple form submit function (Fresher level logic)
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you! Your message has been sent.");
  };

  return (
    <div className="contact-container">
      <div className="contact-header">
        <h3>We'd love to hear from you!</h3>
        <p>Whether you have a question, feedback, or a support request, our team is here to help.</p>
      </div>

      <div className="contact-form-card">
        <h2>Contact Us</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Name:</label>
            <input type="text" name="name" placeholder="Enter your name" required />
          </div>

          <div className="form-group">
            <label>Email:</label>
            <input type="email" name="email" placeholder="Enter your email" required />
          </div>

          <div className="form-group">
            <label>Subject:</label>
            <input type="text" name="subject" placeholder="Subject" />
          </div>

          <div className="form-group">
            <label>Message:</label>
            <textarea name="message" rows="4" placeholder="How can we help?" required></textarea>
          </div>

          <button type="submit" className="send-btn">Send Message</button>
        </form>
      </div>
    </div>
  );
}

export default Contact;