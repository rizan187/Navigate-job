import React from 'react';
import { Facebook, Twitter, Youtube, Instagram, Linkedin } from 'lucide-react';
import "../styles/main.css";
const Footer = () => {
  // Navigation menu items
  const menuLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Jobseeker', href: '#jobseeker' },
    { name: 'Employer', href: '#employer' },
    { name: 'Blog', href: '#blog' },
    { name: 'Contact Us', href: '#contact' }
  ];
  const legalLinks = [
    { name: 'Terms of Use', href: '#terms' },
    { name: 'Privacy Policy', href: '#privacy' },
    { name: 'Advertise Your Business Here', href: '#advertise' }
  ];

  const socialLinks = [
    { name: 'Facebook', icon: Facebook, href: '#facebook', ariaLabel: 'Visit our Facebook page' },
    { name: 'Twitter', icon: Twitter, href: '#twitter', ariaLabel: 'Visit our Twitter profile' },
    { name: 'YouTube', icon: Youtube, href: '#youtube', ariaLabel: 'Visit our YouTube channel' },
    { name: 'Instagram', icon: Instagram, href: '#instagram', ariaLabel: 'Visit our Instagram profile' },
    { name: 'LinkedIn', icon: Linkedin, href: '#linkedin', ariaLabel: 'Visit our LinkedIn page' }
  ];

  return (
    <footer className="footer">
      <div className="footer-wave">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M0,0 C300,80 600,80 900,40 C1050,20 1150,20 1200,40 L1200,120 L0,120 Z" />
        </svg>
      </div>

      {/* Main Footer Content */}
      <div className="footer-content">
        <div className="footer-container">
          
          {/* Brand Section with Tagline */}
          <div className="footer-section footer-brand">
            <h2 className="footer-logo">NAVIGATE JOB</h2>
            <p className="footer-tagline">Find Your Dream Career</p>
          </div>

          {/* Menu Links Section */}
          <div className="footer-section">
            <h3 className="section-title">Menu</h3>
            <nav aria-label="Footer navigation">
              <ul className="footer-links">
                {menuLinks.map((link) => (
                  <li key={link.name}>
                    <a href={link.href} className="footer-link">
                      <span className="link-dot"></span>
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Legal Links Section */}
          <div className="footer-section">
            <h3 className="section-title">Legal</h3>
            <nav aria-label="Legal navigation">
              <ul className="footer-links">
                {legalLinks.map((link) => (
                  <li key={link.name}>
                    <a href={link.href} className="footer-link">
                      <span className="link-dot"></span>
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Social Media Section */}
          <div className="footer-section footer-social-section">
            <h3 className="section-title">Connect With Us</h3>
            <div className="social-links" role="group" aria-label="Social media links">
              {socialLinks.map((social) => {
                const IconComponent = social.icon;
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    aria-label={social.ariaLabel}
                    className="social-link"
                  >
                    <IconComponent size={20} />
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar with Copyright */}
      <div className="footer-bottom">
        <div className="footer-container">
          <div className="copyright-content">
            <p className="copyright-text">
              © 2025 Navigate Job. All rights reserved.
            </p>
            <div className="divider-dot"></div>
            <p className="developer-credit">
              Crafted with ❤️ by <span className="highlight">NMSR INFOTECH</span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
export default Footer;