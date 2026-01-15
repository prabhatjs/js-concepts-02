import React from 'react';
import './ContactForm.css'; // Import the CSS file

function ContactForm() {
  return (
    <div className="contact-form-container">
      <form className="contact-form">
        <input type="text" placeholder="Name" /><br />
        <input type="email" placeholder="Email" /><br />
        <input type="tel" placeholder="Phone" /><br />
        <textarea placeholder="Message"></textarea><br />
        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default ContactForm;
