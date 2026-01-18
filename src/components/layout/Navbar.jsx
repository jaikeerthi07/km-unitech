import React, { useState, useEffect } from 'react';
import { motion, useScroll, useMotionValueEvent } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { scrollY } = useScroll();
  const location = useLocation();
  const navigate = useNavigate();

  useMotionValueEvent(scrollY, "change", (latest) => {
    if (latest > 50) {
      setIsScrolled(true);
    } else {
      setIsScrolled(false);
    }
  });

  const navLinks = [
    { title: "Home", href: "/#hero" },
    { title: "About", href: "/#about" },
    { title: "Offerings", href: "/#offerings" },
    { title: "Solutions", href: "/#solutions" },
    { title: "Collaborations", href: "/#collaborations" },
    { title: "Social Impact", href: "/social-impact" },
    { title: "Contact", href: "/#contact" },
  ];

  const handleNavClick = (e, href) => {
    if (href.startsWith('/#')) {
      e.preventDefault();
      const hash = href.replace('/', '');
      if (location.pathname === '/') {
        const element = document.querySelector(hash);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
          setIsMobileMenuOpen(false);
        }
      } else {
        navigate('/');
        // Delay scrolling to allow navigation to complete
        setTimeout(() => {
          const element = document.querySelector(hash);
          if (element) element.scrollIntoView({ behavior: 'smooth' });
        }, 100);
        setIsMobileMenuOpen(false);
      }
    } else {
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <motion.nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'glass-card m-4 py-2' : 'bg-transparent py-6'
        }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 no-underline group">
          <motion.img
            src="/logo.jpg"
            alt="KM UniTech Logo"
            className={`rounded-full transition-all duration-300 ${isScrolled ? 'w-10 h-10' : 'w-14 h-14'
              } group-hover:shadow-glow`}
            layout
          />
          <span className={`font-heading font-bold text-xl tracking-tight transition-colors ${isScrolled ? 'text-deep-green' : 'text-deep-green'
            }`}>
            KM UniTech
          </span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            link.href.startsWith('/#') ? (
              <a
                key={link.title}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="text-deep-green font-medium hover:text-accent-green transition-colors relative no-underline group cursor-pointer"
              >
                {link.title}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent-green transition-all group-hover:w-full"></span>
              </a>
            ) : (
              <Link
                key={link.title}
                to={link.href}
                className="text-deep-green font-medium hover:text-accent-green transition-colors relative no-underline group"
              >
                {link.title}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent-green transition-all group-hover:w-full"></span>
              </Link>
            )
          ))}
          <a href="#contact" onClick={(e) => handleNavClick(e, '/#contact')} className="btn btn-primary text-sm py-2 px-6">
            Get Started
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-deep-green p-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <motion.div
          className="md:hidden absolute top-full left-0 right-0 bg-white shadow-lg p-4 mx-4 rounded-xl border border-gray-100"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              link.href.startsWith('/#') ? (
                <a
                  key={link.title}
                  href={link.href}
                  className="text-deep-green font-medium p-2 hover:bg-gray-50 rounded-lg block"
                  onClick={(e) => handleNavClick(e, link.href)}
                >
                  {link.title}
                </a>
              ) : (
                <Link
                  key={link.title}
                  to={link.href}
                  className="text-deep-green font-medium p-2 hover:bg-gray-50 rounded-lg block"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.title}
                </Link>
              )
            ))}
          </div>
        </motion.div>
      )}
    </motion.nav>
  );
};

export default Navbar;
