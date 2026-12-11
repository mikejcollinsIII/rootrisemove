import { useState } from 'react';
import Body from '../components/layout/Body.jsx';
import CentralContainer from '../components/layout/CentralContainer.jsx';
import { useContent, paragraphs, phoneHref } from '../content/ContentProvider.jsx';

export default function FaqPage() {
  const { faqs, settings } = useContent();

  const [openFAQ, setOpenFAQ] = useState(null);

  const toggleFAQ = (id) => {
    setOpenFAQ(openFAQ === id ? null : id);
  };

  return (
    <CentralContainer>
      <Body>
        <section id="faq">
          <h2>Frequently Asked Questions</h2>
          <div className="about-highlight">
            <div className="faq-container">
              {faqs.map((faq) => (
                <div key={faq._id} className="faq-item">
                  <button 
                    className={`faq-question ${openFAQ === faq._id ? 'active' : ''}`}
                    onClick={() => toggleFAQ(faq._id)}
                    aria-expanded={openFAQ === faq._id}
                  >
                    <span>{faq.question}</span>
                    <span className="faq-icon">{openFAQ === faq._id ? '−' : '+'}</span>
                  </button>
                  <div className={`faq-answer ${openFAQ === faq._id ? 'open' : ''}`}>
                    <div className="faq-answer-content">
                      {paragraphs(faq.answer).map((paragraph, index) => (
                        <p key={index}>{paragraph}</p>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="enquire-button-container" style={{ marginTop: '3rem' }}>
              <a href={phoneHref(settings.phone)} className="enquire-btn">Book Now</a>
              <a href={settings.bookingUrl} target="_blank" rel="noopener noreferrer" className="gallery-btn">Online Booking</a>
            </div>
          </div>
        </section>
      </Body>
    </CentralContainer>
  );
}
