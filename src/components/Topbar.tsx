import React, { useState, useEffect } from 'react';
import { Phone, Mail, Facebook, Twitter, Instagram, Linkedin, Youtube, } from 'lucide-react';

const Topbar = () => {
  return (
    <div className="w-full bg-green-900 text-white py-2 text-sm">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-2 md:space-y-0">
          {/* Contact Information */}
          <div className="flex flex-wrap items-center space-x-6">
            <div className="flex items-center space-x-2">
              <Phone className="h-4 w-4" />
              <a href="tel:+919666071639" className="hover:text-green-200 transition-colors">
                9666071639, 9154938049
              </a>
            </div>
            <div className="flex items-center space-x-2">
              <Mail className="h-4 w-4" />
              <a href="mailto:info@lvpinfra.com" className="hover:text-green-200 transition-colors">
                info@lvpinfra.com
              </a>
            </div>

          </div>

          {/* Social Media Links */}
          <div className="flex items-center space-x-4">
            <span className="hidden md:inline text-green-200">Follow us:</span>
            <div className="flex space-x-3">
              <a
                href="https://www.facebook.com/share/17YRXzThMR/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-green-200 transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="h-4 w-4" />
              </a>
             
              <a
                href="https://www.instagram.com/lvpinfra_official/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-green-200 transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href="https://www.youtube.com/@Lvpinfraestates"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-green-200 transition-colors"
                aria-label="LinkedIn"
              >
                <Youtube className="h-4 w-4" />
              </a>
               <a
                href="https://www.linkedin.com/in/lvp-infra-undefined-2438543a1?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-green-200 transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Topbar;