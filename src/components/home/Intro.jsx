import { useContent, phoneHref } from '../../content/ContentProvider.jsx';

export default function Intro() {
  const { home, settings } = useContent();
  return (
    <section className="intro">
      <h1>{home.introHeading}</h1>
      <p>{home.introText}</p>
      <div className="enquire-button-container">
        <a href={settings.bookingUrl} target="_blank" rel="noopener noreferrer" className="enquire-btn">Book Online</a>
        <a href={phoneHref(settings.phone)} className="gallery-btn">Call {settings.phone}</a>
      </div>
    </section>
  );
}
