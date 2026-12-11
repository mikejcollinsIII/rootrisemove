import { FaFacebookF, FaInstagram } from 'react-icons/fa';
import { useContent, phoneHref } from '../../content/ContentProvider.jsx';

export default function Footer() {
  const { settings } = useContent();
  const tel = phoneHref(settings.phone);
  return (
    <footer className="footer">
      <section className="main-contact-section">
        <div className="main-contact-links">
          <div className="main-contact-link-col">
            <a href={tel} style={{ textDecoration: 'none' }}>Phone: {settings.phone}</a>
          </div>
          <div className="main-contact-link-col">
            <a href={`mailto:${settings.email}`} style={{ textDecoration: 'none' }}>Email: {settings.email}</a>
          </div>
          <div className="main-contact-link-col">
            <a href={tel} style={{ textDecoration: 'none' }}>Enquire</a>
          </div>
          <div className="main-contact-link-col main-contact-social">
            <a href={settings.facebookUrl} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="social-link">
              <FaFacebookF size={24} />
            </a>
            <a href={settings.instagramUrl} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="social-link">
              <FaInstagram size={24} />
            </a>
          </div>
        </div>
        <a href={tel} className="contact-btn" type="button">Contact</a>
      </section>
      <p>&copy; 2025 {settings.businessName}. All rights reserved. Website by <a href="https://yourwebsite.com">MJCIII</a></p>
    </footer>
  );
}
