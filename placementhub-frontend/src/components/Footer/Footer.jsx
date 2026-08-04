import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-inner">
        <p className="footer-copy">
          © {currentYear} <strong>PlacementHub</strong>. Built with ❤️ by your college placement team.
        </p>
        <div className="footer-links">
          <Link to="/discussions" className="footer-link">Community</Link>
          <Link to="/roadmaps/beginner" className="footer-link">Roadmaps</Link>
          <Link to="/companies" className="footer-link">Companies</Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
