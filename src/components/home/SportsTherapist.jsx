import lozImage from '../../assets/loz.png';
import { useContent, paragraphs } from '../../content/ContentProvider.jsx';
import { imageUrl } from '../../content/sanity.js';

export default function SportsTherapist() {
  const { home, settings } = useContent();
  return (
    <>
      <div className="about-highlight about-highlight-flex sports-therapist">
        <div className="about-highlight-img">
          <img src={imageUrl(home.therapistImageUrl, 1000) || lozImage} alt={home.therapistImageAlt || 'Lauren - Sports Massage Therapist'} />
        </div>
        <div className="about-highlight-text">
          <h3>{home.therapistHeading}</h3>
          {paragraphs(home.therapistBio).map((p, i) => <p key={i}>{p}</p>)}
          <div className="enquire-button-container">
            <a href={settings.bookingUrl} target="_blank" rel="noopener noreferrer" className="enquire-btn">Book Online</a>
          </div>
        </div>
      </div>

      <div className="sports-massage-info">
        <div className="about-highlight">
          <div className="about-highlight-text">
            <h3>{home.whyHeading}</h3>
            {paragraphs(home.whyIntro).map((p, i) => <p key={i}>{p}</p>)}

            <h4>Benefits</h4>
            <ul className="benefits-list">
              {home.benefits.map((b, i) => <li key={i}>{b}</li>)}
            </ul>

            <h4>Who can benefit?</h4>
            <p>{home.whoIntro}</p>
            <ul className="who-benefits-list">
              {home.whoBenefits.map((w, i) => (
                <li key={i}><strong>{w.title}</strong>{w.description ? ` - ${w.description}` : ''}</li>
              ))}
            </ul>

            <div className="what-to-expect-section">
              <h4>What to expect</h4>
              {paragraphs(home.whatToExpect).map((p, i) => <p key={i}>{p}</p>)}
            </div>

            <div className="before-after-care-section">
              <h4>Before & After Care Tips</h4>
              <p style={{ marginBottom: '1rem', fontStyle: 'italic' }}>
                {home.careTipsIntro}
              </p>
              
              <div className="care-tips">
                <div className="care-tip-section">
                  <h5>Before:</h5>
                  <p>{home.careBefore}</p>
                </div>
                
                <div className="care-tip-section">
                  <h5>After:</h5>
                  <p>{home.careAfter}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
