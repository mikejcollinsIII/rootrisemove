import Body from '../components/layout/Body.jsx';
import CentralContainer from '../components/layout/CentralContainer.jsx';
import { useContent, paragraphs, phoneHref } from '../content/ContentProvider.jsx';

export default function ContactPage() {
  const { settings, contact } = useContent();
  const tel = phoneHref(settings.phone);
  return (
    <CentralContainer>
      <Body>
        <section id="contact">
          <h2>{contact.heading}</h2>
          <div className="about-highlight about-highlight-flex">
            <div className="about-highlight-text">
              <h3>📍 Based in {contact.location}</h3>

              <div style={{ marginTop: '2rem' }}>
                <h4>Contact & Booking:</h4>
                <p>📞 <strong>Call/Text:</strong> <a href={tel} style={{ color: '#f5f1e1', textDecoration: 'underline' }}>{settings.phone.replace(/\s+/g, '')}</a></p>
                <p>📧 <strong>Email:</strong> <a href={`mailto:${contact.email}`} style={{ color: '#f5f1e1', textDecoration: 'underline' }}>{contact.email}</a></p>
                <p>📅 <strong>Book Online:</strong> <a href={settings.bookingUrl} target="_blank" rel="noopener noreferrer" style={{ color: '#f5f1e1', textDecoration: 'underline' }}>Online Booking Portal</a></p>
              </div>

              <div style={{ marginTop: '2rem' }}>
                <h4>Payment & Policies:</h4>
                <p><strong>Payment:</strong> {contact.payment}</p>
                <p><strong>Cancellation Policy:</strong> {contact.cancellationPolicy}</p>
              </div>

              <div style={{ marginTop: '2rem' }}>
                <h4>Accessibility:</h4>
                {paragraphs(contact.accessibility).map((p, i) => <p key={i}>{p}</p>)}
              </div>
            </div>
          </div>

          <div className="enquire-button-container">
            <a href={tel} className="enquire-btn">Call Now</a>
            <a href={settings.bookingUrl} target="_blank" rel="noopener noreferrer" className="gallery-btn">Book Online</a>
          </div>
        </section>
      </Body>
    </CentralContainer>
  );
}
