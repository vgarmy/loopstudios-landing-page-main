import './nav.css'
import { useState } from 'react';
import logo from '../../images/logo.svg';
import hamburgerIcon from '../../images/icon-hamburger.svg';
import closeIcon from '../../images/icon-close.svg';

function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (

        <nav className="hero__nav flex flex-row justify-between items-end px-4 md:px-0 relative z-50">
          <div className="hero__nav-logo z-50">
            <img src={logo} alt="loopstudios logo" />
          </div>

          {/* Hamburger */}
          <button
            type="button"
            className="md:hidden text-white text-3xl z-50"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? (
              <img src={closeIcon} alt="close menu"/>
            ) : (
              <img src={hamburgerIcon} alt="toggle menu"/>
            )}
          </button>

          {/* Desktop Menu */}
          <ul className="hero__nav-list hidden md:flex gap-6 text-[var(--Grey)]">
            <li className="hero__nav-item">About</li>
            <li className="hero__nav-item">Careers</li>
            <li className="hero__nav-item">Events</li>
            <li className="hero__nav-item">Products</li>
            <li className="hero__nav-item">Support</li>
          </ul>

          {/* Mobile Menu – glider in från vänster */}
          <div
          tabIndex={0} 
            className={`fixed top-0 left-0 h-full w-full bg-black bg-opacity-90 z-40 transform transition-transform duration-300 ${menuOpen ? 'translate-x-0' : '-translate-x-full'
              } md:hidden`}
          >
            {/* Menylänkar */}
            <ul className="flex flex-col items-start justify-center h-full gap-8 text-white text-4xl [font-family:var(--second-font)] px-5 pt-20">
              <li onClick={() => setMenuOpen(false)}>About</li>
              <li onClick={() => setMenuOpen(false)}>Careers</li>
              <li onClick={() => setMenuOpen(false)}>Events</li>
              <li onClick={() => setMenuOpen(false)}>Products</li>
              <li onClick={() => setMenuOpen(false)}>Support</li>
            </ul>
          </div>
        </nav>
  )
}

export default Nav
