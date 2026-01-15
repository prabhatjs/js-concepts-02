import React from 'react';
import { useNavigate } from 'react-router';  // Corrected import
import './Contact.css'; // Import the CSS file

function Contact() {
    const navigate = useNavigate();

    return (
        <div className="contact-container">
            <h1>Contact Page</h1>
            <div>
                <button onClick={() => navigate('info')}>Contact Info</button>
                <button onClick={() => navigate('form')}>Contact Form</button>
            </div>
        </div>
    );
}

export default Contact;
