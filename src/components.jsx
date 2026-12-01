import React from 'react';
import { Link } from 'react-router-dom';
import { FaPencilRuler, FaCheckCircle, FaIndustry, FaShippingFast, FaTimes, FaChevronLeft, FaChevronRight, FaFacebookF, FaInstagram, FaStar } from 'react-icons/fa';
import { useState } from 'react';
import headerImage from './assets/rs=w_1023,m.webp';
import logoImage from './assets/logo/rootrisemove.png';
import lozImage from './assets/loz.png';
import { useContent, paragraphs, phoneHref } from './content/ContentProvider.jsx';
import { imageUrl } from './content/sanity.js';
import { GALLERY_CATEGORIES } from './content/defaults.js';

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { settings } = useContent();
  return (
    <header className="header">
      <div className="header-row">
        <Link to="/" style={{ textDecoration: 'none', color: 'inherit' }} className="header-logo-link">
          <img src={imageUrl(settings.logoUrl, 240) || logoImage} alt={settings.logoAlt || settings.businessName} className="header-logo" width="120" height="120px" />
        </Link>
        <div className="header-right">
          <div className="header-social">
            {/* <a href="https://facebook.com/customboxingrings" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="social-link">
              <FaFacebookF size={20} />
            </a> */}
            <a href={settings.instagramUrl} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="social-link">
              <FaInstagram size={32} />
            </a>
          </div>
          <a className="header-phone" href={phoneHref(settings.phone)}>{settings.phone}</a>
        </div>
      </div>
      <button
        className={`hamburger${menuOpen ? ' open' : ''}`}
        aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        aria-expanded={menuOpen}
        aria-controls="mobile-menu"
        onClick={() => setMenuOpen((v) => !v)}
      >
        <span></span><span></span><span></span>
      </button>
      <nav className="desktop-nav">
        <Link to="/">Home</Link>
        <Link to="/faq">FAQ</Link>
        <Link to="/contact">Contact</Link>
      </nav>
      <nav id="mobile-menu" className={`mobile-menu${menuOpen ? ' open' : ''}`} role="menu">
        <Link to="/" onClick={() => setMenuOpen(false)}>Home</Link>
        <Link to="/faq" onClick={() => setMenuOpen(false)}>FAQ</Link>
        <Link to="/contact" onClick={() => setMenuOpen(false)}>Contact</Link>
      </nav>
    </header>
  );
}

export function HeaderMedia()  {
  const { settings } = useContent();
  return (
    <div className="header-media">
      <img src={imageUrl(settings.headerImageUrl, 2000) || headerImage} alt={settings.headerImageAlt || settings.businessName} />
    </div>
  );
};
export function Footer() {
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

export function Body({ children }) {
  return <main className="main-content">{children}</main>;
}

export function Stage({ number, label, active, icon }) {
  return (
    <div className={`stage${active ? " active" : ""}`}>
      <span className="stage-number"><span className="stage-num">{number}</span></span>
      <span className="stage-icon">{icon}</span>
      <span className="stage-label">{label}</span>
    </div>
  );
}

export function StagesIndicator({ current = 1 }) {
  return (
    <div className="stages-indicator">
      <Stage number={1} label="Design Mockup" active={current === 1} icon={<FaPencilRuler size={32} />} />
      <Stage number={2} label="Confirm & Pay 60%" active={current === 2} icon={<FaCheckCircle size={32} />} />
      <Stage number={3} label="Production in Thailand" active={current === 3} icon={<FaIndustry size={32} />} />
      <Stage number={4} label="Balance Paid & Shipping" active={current === 4} icon={<FaShippingFast size={32} />} />
    </div>
  );
}

export function CentralContainer({ children }) {
  return <div className="central-container">{children}</div>;
}

export function AboutHighlight() {
  return (
    <>
       <div className="about-highlight about-highlight-flex">
        <div className="about-highlight-text">
          <h3>Our Mission</h3>
          <p>
            At Custom Boxing Rings UK, we create high-end, fully customised ring dressings at a price that works for real fight gyms and professional promoters alike. Whether you’re running a grassroots Muay Thai academy or hosting a major combat sports event, we’re here to make your ring stand out.
          </p>
          <p>
            We specialise in complete custom setups—canvas design, corner pads, skirts, rope covers, and more. Every piece is crafted with durability, clean aesthetics, and maximum brand impact in mind. From everyday training rings to high-level event setups, our products are built to perform and made to impress.
          </p>
          <h4>Featured At:</h4>
          <div className="featured-list">
            <div>Hitman Fight League</div>
            <div>Top King Europe Series</div>
            <div>Ultimate Fight Night</div>
            <div>The Hideout Arena</div>
            <div>The PBL Boxing</div>
            <div>Right 2’Fight Boxing Show</div>
            <div>Infightstyle Junior League</div>
            <div>…and many more gyms and promotions across the UK and Europe.</div>
          </div>
          <p>
            We’re passionate about supporting the growth of combat sports by helping gyms and promoters bring a professional, polished look to every ring—without breaking the budget.
          </p>
          <blockquote style={{fontWeight:600, marginTop:'1.2em', fontStyle:'italic'}}>
            Custom Boxing Rings UK – Built for fighters. Designed for promoters. Priced for everyone.
          </blockquote>
        </div>
      </div>
      <div className="enquire-button-container">
        <a href="https://wa.me/447931239316" className="enquire-btn" target="_blank" rel="noopener noreferrer">Enquire Now</a>
        <Link to="/products" className="gallery-btn">View Gallery</Link>
      </div>
    </>
  );
}

export function HomeHighlight() {
  return (
    <div className="about-highlight about-highlight-flex">
      <div className="about-highlight-text">
        <p style={{ fontSize: '1.5rem', fontWeight: 400, textAlign: 'center', margin: 0 }}>
          Custom Boxing Rings UK delivers premium, fully custom ring dressings and accessories for gyms and promoters. From bespoke canvases to branded corner pads and rope covers, we help you create a professional look for any event—crafted for durability, style, and impact.
        </p>
      </div>
    </div>
  );
}

export function Products() {
  return (
    <Body>
      <div className="wrapper">
        <section className="fullwidth-title-widget">
          <h1>Our Products & Gallery</h1>
        </section>
      </div>
      <Gallery />
    </Body>
  );
}

export function About() {
  return (
    <CentralContainer>
      <Body>
        <section id="about">
          <h2>About Us</h2>
          <AboutHighlight />
        </section>
      </Body>
    </CentralContainer>
  );
}

export function Contact() {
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

export function FAQ() {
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


export function Gallery() {
  const { gallery } = useContent();
  const galleryImages = gallery.map((g) => ({
    id: g._id,
    title: g.title,
    description: g.description,
    category: g.category,
    thumb: imageUrl(g.src, 600),
    src: imageUrl(g.src, 1800),
  }));
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImage, setCurrentImage] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState('All Our Work');
  const [visibleImages, setVisibleImages] = React.useState({});

  // Updated categories
  const categories = ['All Our Work', ...GALLERY_CATEGORIES];
  
  const filteredImages = selectedCategory === 'All Our Work' 
    ? galleryImages
    : galleryImages.filter(img => img.category === selectedCategory);

  // Scroll to top on mount or category change
  React.useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [selectedCategory]);

  // Intersection Observer for lazy loading
  const imageRefs = React.useRef([]);
  React.useEffect(() => {
    const observer = new window.IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setVisibleImages(prev => ({ ...prev, [entry.target.dataset.index]: true }));
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '100px', threshold: 0.1 }
    );
    imageRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });
    return () => observer.disconnect();
  }, [filteredImages]);

  const openLightbox = (index) => {
    setCurrentImage(index);
    setLightboxOpen(true);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
    document.body.style.overflow = 'unset';
  };

  const nextImage = () => {
    setCurrentImage((prev) => (prev + 1) % filteredImages.length);
  };

  const prevImage = () => {
    setCurrentImage((prev) => (prev - 1 + filteredImages.length) % filteredImages.length);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') nextImage();
    if (e.key === 'ArrowLeft') prevImage();
  };

  React.useEffect(() => {
    if (lightboxOpen) {
      window.addEventListener('keydown', handleKeyDown);
      return () => window.removeEventListener('keydown', handleKeyDown);
    }
  }, [lightboxOpen]);

  return (
    <div className="gallery-container">
      <div className="gallery-header">
        <h2>Our Product Gallery</h2>
        <p>Browse our custom boxing equipment and ring accessories</p>
      </div>

      {/* Category Filter */}
      <div className="gallery-filters">
        {categories.map(category => (
          <button
            key={category}
            className={`filter-btn ${selectedCategory === category ? 'active' : ''}`}
            onClick={() => setSelectedCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Masonry Grid */}
      <div className="gallery-grid">
        {filteredImages.map((image, index) => (
          <div 
            key={image.id} 
            className="gallery-item"
            onClick={() => openLightbox(index)}
            ref={el => imageRefs.current[index] = el}
            data-index={index}
          >
            {visibleImages[index] ? (
              <img 
                src={image.thumb} 
                alt={image.title}
                loading="lazy"
              />
            ) : (
              <div style={{width:'100%',height:'250px',background:'#222',borderRadius:'12px'}}></div>
            )}
            <div className="gallery-overlay">
              <h3>{image.title}</h3>
              <p>{image.description}</p>
              <span className="category-tag">{image.category}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox */}
      {lightboxOpen && (
        <div className="lightbox-overlay" onClick={closeLightbox}>
          <div className="lightbox-container" onClick={(e) => e.stopPropagation()}>
            <button className="lightbox-close" onClick={closeLightbox}>
              <FaTimes />
            </button>
            <button className="lightbox-prev" onClick={prevImage}>
              <FaChevronLeft />
            </button>
            <button className="lightbox-next" onClick={nextImage}>
              <FaChevronRight />
            </button>
            
            <div className="lightbox-content">
              <img 
                src={filteredImages[currentImage]?.src} 
                alt={filteredImages[currentImage]?.title}
              />
              <div className="lightbox-info">
                <h3>{filteredImages[currentImage]?.title}</h3>
                <p>{filteredImages[currentImage]?.description}</p>
                <span className="lightbox-counter">
                  {currentImage + 1} of {filteredImages.length}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export function SportsTherapist() {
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

export function ReviewCarousel() {
  const [currentReview, setCurrentReview] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const { reviews, home } = useContent();

  // Auto-play functionality
  React.useEffect(() => {
    let interval;
    if (isAutoPlaying) {
      interval = setInterval(() => {
        setCurrentReview((prev) => (prev + 1) % reviews.length);
      }, 5000); // Change review every 5 seconds
    }
    return () => clearInterval(interval);
  }, [isAutoPlaying, reviews.length]);

  const nextReview = () => {
    setCurrentReview((prev) => (prev + 1) % reviews.length);
  };

  const prevReview = () => {
    setCurrentReview((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  const goToReview = (index) => {
    setCurrentReview(index);
  };

  const handleMouseEnter = () => setIsAutoPlaying(false);
  const handleMouseLeave = () => setIsAutoPlaying(true);

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <span key={i} className={`star ${i < rating ? 'filled' : ''}`}>★</span>
    ));
  };

  return (
    <div className="review-carousel" onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
      <div className="review-carousel-header">
        <h2>{home.reviewsHeading}</h2>
        <p>{home.reviewsSubheading}</p>
      </div>
      
      <div className="review-carousel-container">
        <button className="review-nav review-nav-prev" onClick={prevReview} aria-label="Previous review">
          <FaChevronLeft />
        </button>
        
        <div className="review-slides">
          {reviews.map((review, index) => (
            <div 
              key={review._id}
              className={`review-slide ${index === currentReview ? 'active' : ''}`}
            >
              <div className="review-content">
                <div className="review-stars">
                  {renderStars(review.rating)}
                </div>
                <blockquote className="review-text">
                  "{review.text}"
                </blockquote>
                <div className="review-author">
                  <strong>{review.name}</strong>
                  <span className="review-gym">{review.subtitle}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <button className="review-nav review-nav-next" onClick={nextReview} aria-label="Next review">
          <FaChevronRight />
        </button>
      </div>
      
      <div className="review-indicators">
        {reviews.map((_, index) => (
          <button
            key={index}
            className={`review-indicator ${index === currentReview ? 'active' : ''}`}
            onClick={() => goToReview(index)}
            aria-label={`Go to review ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
