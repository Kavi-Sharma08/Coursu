import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import '../styles/Navbar.css';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <>
      <header className="navbar">
        <div className="navbar-container">
          <div className="navbar-brand" onClick={() => navigate('/')}>
            Coursu
          </div>

          {/* Desktop Navigation */}
          <nav className="desktop-nav">
            <NavLink to="/" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
              Home
            </NavLink>
            <NavLink to="/about" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
              About
            </NavLink>
            <button className="nav-btn" onClick={() => navigate('/recommend')}>
              Find Courses
            </button>
          </nav>

          {/* Mobile hamburger icon */}
          <button className="mobile-toggle" onClick={toggleMenu} aria-label="Toggle menu">
            <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none">
              <path d="M3 12h18M3 6h18M3 18h18" />
            </svg>
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      <div className={`mobile-drawer ${isMenuOpen ? 'open' : ''}`}>
        <div className="drawer-header">
          <h2>Menu</h2>
          <button onClick={toggleMenu} className="close-btn" aria-label="Close menu">&times;</button>
        </div>
        <nav className="drawer-nav">
          <div onClick={() => { toggleMenu(); navigate('/'); }} className="drawer-link">
            Home
          </div>
          <div onClick={() => { toggleMenu(); navigate('/recommend'); }} className="drawer-link">
            Find Courses
          </div>
          <div onClick={() => { toggleMenu(); navigate('/about'); }} className="drawer-link">
            About
          </div>
        </nav>
      </div>
      {/* Backdrop */}
      {isMenuOpen && <div className="drawer-backdrop" onClick={toggleMenu}></div>}
    </>
  );
};

export default Navbar;
