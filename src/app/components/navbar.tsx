'use client';

import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [hideNavbar, setHideNavbar] = useState(false);
  const [hovering, setHovering] = useState(false);

  // Scroll handler
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY > lastScrollY && currentScrollY > 50 && !hovering) {
        setHideNavbar(true);
      } else {
        setHideNavbar(false);
      }
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY, hovering]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
      setIsOpen(false);
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 bg-transparent backdrop-blur-md transform transition-transform duration-300 ${
        hideNavbar && !hovering ? '-translate-y-full' : 'translate-y-0'
      }`}
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
    >
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        <a
          href="#hero"
          onClick={(e) => handleNavClick(e, 'hero')}
          className="text-white text-2xl font-bold"
        >
          <span className="bg-orange-500 rounded-full text-white px-3 py-1 mr-2">C</span>
          CawKondangin
        </a>

        <nav className="hidden md:flex items-center space-x-8 text-white">
          <a
            href="#hero"
            onClick={(e) => handleNavClick(e, 'hero')}
            className="hover:text-orange-500 transition"
          >
            Home
          </a>
          <a
            href="#about"
            onClick={(e) => handleNavClick(e, 'about')}
            className="hover:text-orange-500 transition"
          >
            Work
          </a>
          <a
            href="#services"
            onClick={(e) => handleNavClick(e, 'services')}
            className="hover:text-orange-500 transition"
          >
            Service
          </a>
          <a
            href="#customers"
            onClick={(e) => handleNavClick(e, 'customers')}
            className="hover:text-orange-500 transition"
          >
            Our Theme
          </a>
          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, 'contact')}
            className="bg-orange-500 px-4 py-2 rounded hover:bg-orange-600 transition text-white"
          >
            Contact
          </a>
        </nav>

        <button
          className="md:hidden text-white"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {isOpen && (
        <div className="md:hidden bg-gray-900 px-4 pb-4 text-white space-y-2">
          <a href="#hero" onClick={(e) => handleNavClick(e, 'hero')} className="block">Home</a>
          <a href="#about" onClick={(e) => handleNavClick(e, 'about')} className="block">Work</a>
          <a href="#services" onClick={(e) => handleNavClick(e, 'services')} className="block">Service</a>
          <a href="#customers" onClick={(e) => handleNavClick(e, 'customers')} className="block">Our Customer</a>
          <a href="#contact" onClick={(e) => handleNavClick(e, 'contact')} className="block bg-orange-500 px-3 py-2 rounded mt-2 text-center">Contact</a>
        </div>
      )}
    </header>
  );
}
