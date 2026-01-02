import React from 'react';
import { Link } from 'react-router-dom';
import { Building2, Phone, Mail, MapPin, Facebook, Twitter, Instagram, Linkedin, Youtube } from 'lucide-react';
import logo from '../assets/NewLogo_white.png';

const Footer = () => {
  return (
    <footer className="bg-gray-900 border-t border-gray-700 mt-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center space-x-2">
              <img src={logo} className='h-25 w-auto' />
            </Link>
            <p className="text-gray-400 text-sm">
              Building tomorrow's spaces with engineering excellence and design sensitivity.
              Your trusted partner for construction, interior design, and project management.
            </p>
            <div className="flex space-x-4">
              <a href="https://www.facebook.com/share/17YRXzThMR/" target='_blank' className="text-gray-400 hover:text-green-400 transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="https://www.youtube.com/@Lvpinfraestates" target='_blank' className="text-gray-400 hover:text-green-400 transition-colors">
                <Youtube className="h-5 w-5" />
              </a>
              <a href="https://www.instagram.com/lvpinfra_official/" target='_blank' className="text-gray-400 hover:text-green-400 transition-colors">
                <Instagram className="h-5 w-5" />
              </a>

              <a href="https://www.linkedin.com/in/lvp-infra-undefined-2438543a1?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" target='_blank' className="text-gray-400 hover:text-green-400 transition-colors">
                <Linkedin className="h-5 w-5" />
              </a>
              
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white">Quick Links</h3>
            <div className="space-y-2">
              {[
                { path: '/about', label: 'About Us' },
                { path: '/construction', label: 'Construction' },
                { path: '/interior-design', label: 'Interior Design' },
                { path: '/projects', label: 'Projects' },
                { path: '/blogs', label: 'Blogs' },
              ].map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="block text-gray-400 hover:text-green-400 transition-colors text-sm"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white">Services</h3>
            <div className="space-y-2 text-sm text-gray-400">
              <a href="/residential-construction" className="block hover:text-green-400 transition-colors">Residential Construction</a>
              <a href="" className="block hover:text-green-400 transition-colors">Commercial Building</a>
              <a href="/interior-designs" className="block hover:text-green-400 transition-colors">Interior Design</a>
              <a href="/renovation-remodeling" className="block hover:text-green-400 transition-colors">Renovation & Remodeling</a>
              <a href="/project-management" className="block hover:text-green-400 transition-colors">Project Management</a>
              <a href="/civil-engineering" className="block hover:text-green-400 transition-colors">Civil Engineering</a>
            </div>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white">Contact Info</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Phone className="h-4 w-4 text-green-400" />
                <a href="tel:+919666071639" className="text-gray-400 hover:text-green-400 transition-colors text-sm">
                  9666071639, 9154938049
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-4 w-4 text-green-400" />
                <a href="mailto:info@lvpinfra.com" className="text-gray-400 hover:text-green-400 transition-colors text-sm">
                  info@lvpinfra.com
                </a>


              </div>


              <div className="flex items-start space-x-3">
                <MapPin className="h-4 w-4 text-green-400 mt-0.5" />
                <p className="text-gray-400 text-sm">
                  Plot No 48, Shirdhi Sai Nagar, Karmanghat, Saroor Nagar, Ranga Reddy 500079
                </p>
              </div>
            </div>
            <a
              href="https://wa.me/919666071639?text=Hello, I'm interested in your services"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-green-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-green-700 transition-colors"
            >
              WhatsApp Us
            </a>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              Designed & Developed By <a href="https://www.accinford.in" target="_blank" className='text-green-400 hover:text-green-600 transition-colors'>Accinford Technologies Private Limited - Hyderabad</a>
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-gray-400 hover:text-green-400 transition-colors text-sm">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-400 hover:text-green-400 transition-colors text-sm">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;