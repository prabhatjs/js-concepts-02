import React from 'react';
import { NavLink, useNavigate } from 'react-router'; // Correct the import for NavLink
import './Navbar.css'; // Import the CSS file

function Navbar() {
    const navigate = useNavigate();

    return (
        <div className="navbar">
            <ul>
                <NavLink to="/" activeClassName="active">
                    <li>Home</li>
                </NavLink>
                <NavLink to="/products" activeClassName="active">
                    <li>Products</li>
                </NavLink>
                <NavLink to="/about" activeClassName="active">
                    <li>About</li>
                </NavLink>
                <NavLink to="/contacts" activeClassName="active">
                    <li>Contacts</li>
                </NavLink>
                <NavLink to="/jobs" activeClassName="active">
                    <li>Jobs</li>
                </NavLink>
            </ul>
            <button onClick={() => navigate('/contacts', { replace: true })}>
                Get Started
            </button>
        </div>
    );
}

export default Navbar;
