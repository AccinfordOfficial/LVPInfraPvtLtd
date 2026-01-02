import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import logo from '../assets/NewLogo.png';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/about', label: 'About' },
    { path: '/construction', label: 'Construction' },
    { path: '/interior-design', label: 'Interior Design' },
    { path: '/projects', label: 'Projects' },
    { path: '/blogs', label: 'Blogs' },
    { path: '/contact', label: 'Contact Us' },
  ];

  const isActive = (path: string) => location.pathname === path;

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      setIsScrolled(scrollTop > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`sticky top-0 left-0 w-full z-50 bg-white transition-shadow duration-300 ${isScrolled ? 'shadow-md' : 'shadow-sm'}`}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link
            to="/"
            className="flex items-center space-x-2"
            data-aos="fade-right"
            data-aos-duration="600"
          >

            <img src={logo} className='h-16 w-auto' />

          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-6">
            {navLinks.map((link, index) => (
              <Link
                key={link.path}
                to={link.path}
                data-aos="fade-down"
                data-aos-duration="600"
                data-aos-delay={index * 100}
                className={`text-sm font-medium transition-all duration-300 hover:scale-105 ${isActive(link.path)
                  ? 'text-green-600 font-semibold'
                  : 'text-gray-700 hover:text-green-600'
                  }`}
              >
                {link.label}
              </Link>
            ))}
            <div
              data-aos="fade-left"
              data-aos-duration="600"
              data-aos-delay="700"
            >
              <Link
                to="/quote"
                className="bg-green-600 text-white px-6 py-2 rounded-full font-medium hover:bg-green-700 transition-all duration-300 shadow-lg hover:scale-105"
              >
                Get Free Quote
              </Link>
            </div>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`lg:hidden transition-colors duration-300 ${'text-gray-900 hover:text-green-600'
              }`}
            data-aos="fade-left"
            data-aos-duration="600"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className={`lg:hidden transition-all duration-300 ${'bg-white border-t border-gray-200 shadow-lg'
          }`}>
          <div className="px-4 pt-2 pb-4 space-y-2">
            {navLinks.map((link, index) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                data-aos="fade-right"
                data-aos-duration="400"
                data-aos-delay={index * 50}
                className={`block px-3 py-2 text-base font-medium rounded-md transition-all duration-300 ${isActive(link.path)
                  ? 'text-green-600 bg-green-50 font-semibold'
                  : 'text-gray-700 hover:text-green-600 hover:bg-green-50'
                  }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/quote"
              onClick={() => setIsOpen(false)}
              data-aos="fade-up"
              data-aos-duration="600"
              data-aos-delay="400"
              className="block w-full text-center bg-green-900 text-white px-6 py-2 rounded-full font-medium hover:bg-green-700 transition-all duration-300 mt-4"
            >
              Get Free Quote
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;