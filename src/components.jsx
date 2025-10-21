import React from 'react';
import { Link } from 'react-router-dom';
import { FaPencilRuler, FaCheckCircle, FaIndustry, FaShippingFast, FaTimes, FaChevronLeft, FaChevronRight, FaFacebookF, FaInstagram, FaStar } from 'react-icons/fa';
import { useState } from 'react';
import headerImage from './assets/rs=w_1023,m.webp';
import logoImage from './assets/logo/thumbnail_Root&Rise.png';
import lozImage from './assets/loz.png';

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <header className="header">
      <div className="header-row">
        <Link to="/" style={{ textDecoration: 'none', color: 'inherit' }} className="header-logo-link">
          <img src={logoImage} alt="Custom Boxing Rings" className="header-logo" />
        </Link>
        <div className="header-right">
          <div className="header-social">
            {/* <a href="https://facebook.com/customboxingrings" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="social-link">
              <FaFacebookF size={20} />
            </a> */}
            <a href="https://www.instagram.com/rootrise.move/#" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="social-link">
              <FaInstagram size={32} />
            </a>
          </div>
          <a className="header-phone" href="tel:07714459384">077144 59384</a>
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
  return (
    <div className="header-media">
      <img src={headerImage} alt="Custom Boxing Ring" />
    </div>
  );
};
export function Footer() {
  return (
    <footer className="footer">
      <section className="main-contact-section">
        <div className="main-contact-links">
          <div className="main-contact-link-col">
            <a href="tel:07714459384" style={{ textDecoration: 'none' }}>Phone: 077144 59384</a>
          </div>
          <div className="main-contact-link-col">
            <a href="mailto:info@rootrisemove.co.uk" style={{ textDecoration: 'none' }}>Email: info@rootrisemove.co.uk</a>
          </div>
          <div className="main-contact-link-col">
            <a href="tel:07714459384" style={{ textDecoration: 'none' }}>Enquire</a>
          </div>
          <div className="main-contact-link-col main-contact-social">
            <a href="https://facebook.com/customboxingrings" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="social-link">
              <FaFacebookF size={24} />
            </a>
            <a href="https://www.instagram.com/rootrise.move/#" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="social-link">
              <FaInstagram size={24} />
            </a>
          </div>
        </div>
        <a href="tel:07714459384" className="contact-btn" type="button">Contact</a>
      </section>
      <p>&copy; 2025 Root Rise Move. All rights reserved. Website by <a href="https://yourwebsite.com">MJCIII</a></p>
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
  return (
    <CentralContainer>
      <Body>
        <section id="contact">
          <h2>Location & Booking</h2>
          <div className="about-highlight about-highlight-flex">
            <div className="about-highlight-text">
              <h3>📍 Based in Siren Pole & Aerial, Borough Rd, Darwen, BB3 1PW</h3>
              
              <div style={{ marginTop: '2rem' }}>
                <h4>Contact & Booking:</h4>
                <p>📞 <strong>Call/Text:</strong> <a href="tel:07714459384" style={{ color: '#f5f1e1', textDecoration: 'underline' }}>07714459384</a></p>
                <p>📧 <strong>Email:</strong> <a href="mailto:lauren.rootrise@outlook.com" style={{ color: '#f5f1e1', textDecoration: 'underline' }}>lauren.rootrise@outlook.com</a></p>
                <p>📅 <strong>Book Online:</strong> <a href="https://clientportal.uk.zandahealth.com/clientportal/rootrisesportsmassage" target="_blank" rel="noopener noreferrer" style={{ color: '#f5f1e1', textDecoration: 'underline' }}>Online Booking Portal</a></p>
              </div>

              <div style={{ marginTop: '2rem' }}>
                <h4>Payment & Policies:</h4>
                <p><strong>Payment:</strong> Cash and online payments accepted.</p>
                <p><strong>Cancellation Policy:</strong> Please provide at least 48 hours' notice for cancellations or rescheduling. A 50% deposit is required at the time of booking to secure your appointment. Deposits are non-refundable, but if you need to reschedule, your deposit can be transferred to another appointment within the 48-hour cancellation period.</p>
              </div>

              <div style={{ marginTop: '2rem' }}>
                <h4>Accessibility:</h4>
                <p>Please note - the treatment room is located down a flight of stairs.</p>
                <p>If you have mobility needs or cannot manage stairs, mobile sessions can be arranged. Please contact me to discuss options.</p>
              </div>
            </div>
          </div>
          
          <div className="enquire-button-container">
            <a href="tel:07714459384" className="enquire-btn">Call Now</a>
            <a href="https://clientportal.uk.zandahealth.com/clientportal/rootrisesportsmassage" target="_blank" rel="noopener noreferrer" className="gallery-btn">Book Online</a>
          </div>
        </section>
      </Body>
    </CentralContainer>
  );
}

export function FAQ() {
  const faqs = [
    {
      id: 1,
      question: "Do I need to be an athlete to book a sports massage?",
      answer: "Not at all! Despite its name, Sports Massage is for anyone who wants to reduce pain, improve mobility, or just feel better in their body."
    },
    {
      id: 2,
      question: "What should I wear for my session?",
      answer: "Loose, comfortable clothing is best, and you can always bring a pair of shorts with you. You might need to adjust or remove layers depending on the area being treated, but towels and blankets are used to ensure comfort and privacy."
    },
    {
      id: 3,
      question: "Is sports massage painful?",
      answer: "Some pressure or mild discomfort is completely normal during a sports massage treatment, but it should never be unbearable. I will always check-in with you and work within your pain threshold and comfort level."
    },
    {
      id: 4,
      question: "How long should I book - 60 or 90 minutes?",
      answer: "A 60 minute session is ideal for general maintenance, recovery, or focusing on one main area of tension.\n\nA 90 minute session covers multiple areas or allows a full body approach, ideal if you're training intensely or just want that extra bit of relaxation.\n\nContact me if you're undecided about which appointment you should book."
    },
    {
      id: 5,
      question: "How often should I get a sports massage?",
      answer: "This all depends on your goals! Some people benefit from monthly maintenance, while others book weekly sessions for recovery and performance. We will always discuss this in your appointment."
    },
    {
      id: 6,
      question: "What happens in my first appointment?",
      answer: "We'll start with an initial consultation to discuss your needs and health history. This is then followed by specific assessments, including posture, range of movement, and any other relevant tests, to understand your body's unique requirements. From there, I'll create a tailored massage plan targeting your areas of tension, supporting recovery, and improving mobility. Throughout the session, I'll check in with you to ensure pressure and techniques are comfortable, and I'll provide aftercare advice and programmes to help you maintain the benefits."
    },
    {
      id: 7,
      question: "Do you offer packages and memberships?",
      answer: "Yes! I offer flexible packages (3–5 sessions) and memberships (monthly massages at a discounted rate). Please see the Packages & Memberships section of the website."
    },
    {
      id: 8,
      question: "How do I get a membership?",
      answer: "Sign up directly with me. Memberships renew monthly, giving you a massage each month at a reduced rate. You can upgrade or cancel anytime."
    },
    {
      id: 9,
      question: "Do you offer gift vouchers?",
      answer: "Yes! Perfect for birthdays, Christmas, or treating someone special."
    }
  ];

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
                <div key={faq.id} className="faq-item">
                  <button 
                    className={`faq-question ${openFAQ === faq.id ? 'active' : ''}`}
                    onClick={() => toggleFAQ(faq.id)}
                    aria-expanded={openFAQ === faq.id}
                  >
                    <span>{faq.question}</span>
                    <span className="faq-icon">{openFAQ === faq.id ? '−' : '+'}</span>
                  </button>
                  <div className={`faq-answer ${openFAQ === faq.id ? 'open' : ''}`}>
                    <div className="faq-answer-content">
                      {faq.answer.split('\n\n').map((paragraph, index) => (
                        <p key={index}>{paragraph}</p>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="enquire-button-container" style={{ marginTop: '3rem' }}>
              <a href="tel:07714459384" className="enquire-btn">Book Now</a>
              <a href="https://clientportal.uk.zandahealth.com/clientportal/rootrisesportsmassage" target="_blank" rel="noopener noreferrer" className="gallery-btn">Online Booking</a>
            </div>
          </div>
        </section>
      </Body>
    </CentralContainer>
  );
}


// Dynamic image loading function
function importAllImages() {
  const images = [];
  
  // Import all images from all-work folder
  const allWorkContext = import.meta.glob('./assets/gallery/all-work/*.{png,jpg,jpeg,webp}', { eager: true });
  Object.entries(allWorkContext).forEach(([path, module], index) => {
    const fileName = path.split('/').pop().split('.')[0];
    images.push({
      id: `all-work-${index + 1}`,
      src: module.default,
      thumb: module.default,
      title: `Custom Boxing Work #${index + 1}`,
      description: `Professional custom boxing equipment and ring accessories`,
      category: "All Our Work",
      fileName: fileName
    });
  });

  // Import images from custom-bags folder
  const customBagsContext = import.meta.glob('./assets/gallery/custom-bags/*.{png,jpg,jpeg,webp}', { eager: true });
  Object.entries(customBagsContext).forEach(([path, module], index) => {
    const fileName = path.split('/').pop().split('.')[0];
    images.push({
      id: `custom-bags-${index + 1}`,
      src: module.default,
      thumb: module.default,
      title: `Custom Training Bag #${index + 1}`,
      description: `Professional custom training bags with reinforced stitching`,
      category: "Custom Bags",
      fileName: fileName
    });
  });

  // Import images from corner-pads folder (renamed from corner-posts)
  const cornerPadsContext = import.meta.glob('./assets/gallery/corner-pads/*.{png,jpg,jpeg,webp}', { eager: true });
  Object.entries(cornerPadsContext).forEach(([path, module], index) => {
    const fileName = path.split('/').pop().split('.')[0];
    images.push({
      id: `corner-pads-${index + 1}`,
      src: module.default,
      thumb: module.default,
      title: `Corner Pad Covers #${index + 1}`,
      description: `Professional corner pad covers with safety padding`,
      category: "Corner Pads",
      fileName: fileName
    });
  });

  // Import images from ring-covers folder
  const ringCoversContext = import.meta.glob('./assets/gallery/ring-covers/*.{png,jpg,jpeg,webp}', { eager: true });
  Object.entries(ringCoversContext).forEach(([path, module], index) => {
    const fileName = path.split('/').pop().split('.')[0];
    images.push({
      id: `ring-covers-${index + 1}`,
      src: module.default,
      thumb: module.default,
      title: `Ring Canvas #${index + 1}`,
      description: `High-quality ring canvas with custom graphics and branding`,
      category: "Ring Covers",
      fileName: fileName
    });
  });

  // Import images from rope-spacers folder (new category)
  const ropeSpacersContext = import.meta.glob('./assets/gallery/rope-spacers/*.{png,jpg,jpeg,webp}', { eager: true });
  Object.entries(ropeSpacersContext).forEach(([path, module], index) => {
    const fileName = path.split('/').pop().split('.')[0];
    images.push({
      id: `rope-spacers-${index + 1}`,
      src: module.default,
      thumb: module.default,
      title: `Rope Spacer #${index + 1}`,
      description: `Custom rope spacers for boxing rings`,
      category: "Rope Spacers",
      fileName: fileName
    });
  });
  // Import images from rope-covers folder (new category)
  const ropeCoversContext = import.meta.glob('./assets/gallery/rope-covers/*.{png,jpg,jpeg,webp}', { eager: true });
  Object.entries(ropeCoversContext).forEach(([path, module], index) => {
    const fileName = path.split('/').pop().split('.')[0];
    images.push({
      id: `rope-covers-${index + 1}`,
      src: module.default,
      thumb: module.default,
      title: `Rope Cover #${index + 1}`,
      description: `Custom rope covers for boxing rings`,
      category: "Rope Covers",
      fileName: fileName
    });
  });
  return images;
}

// Get all gallery images dynamically
const galleryImages = importAllImages();

export function Gallery() {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImage, setCurrentImage] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState('All Our Work');
  const [visibleImages, setVisibleImages] = React.useState({});

  // Updated categories
  const categories = ['All Our Work', 'Custom Bags', 'Corner Pads', 'Ring Covers', 'Rope Spacers', 'Rope Covers'];
  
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
  return (
    <>
      <div className="about-highlight about-highlight-flex sports-therapist">
        <div className="about-highlight-img">
          <img src={lozImage} alt="Lauren - Sports Massage Therapist" />
        </div>
        <div className="about-highlight-text">
          <h3>Meet Your Therapist</h3>
          <p>
            Hi, I'm Lauren, a Sports Massage Therapist in Darwen, Lancashire.
          </p>
          <p>
            I'm passionate about all things fitness and wellbeing, and I love helping people to feel their best - free from tension and pain, and balanced in both body and mind.
          </p>
          <p>
            Alongside my work as a Sports Massage Therapist, I'm a certified Aerial Hoop Instructor, Gym Instructor, and I'm currently working towards my Level 3 Personal Trainer qualification. I combine massage techniques, personalised guidance, and tailored sessions to meet your body's unique needs - whether that's recovering from the gym, training for an event, preventing or managing an injury, or simply just to wind down after a busy week.
          </p>
          <div className="enquire-button-container">
            <a href="tel:07714459384" className="enquire-btn">Book Session</a>
          </div>
        </div>
      </div>

      <div className="sports-massage-info">
        <div className="about-highlight">
          <div className="about-highlight-text">
            <h3>Why Sports Massage?</h3>
            <p>
              Sports massage isn't just for athletes. In fact, it's for anyone who wants to move more freely, feel less tension, and support their overall wellbeing. You might be training hard, recovering from an injury, sitting at a desk for hours each day, or just juggling the demands of everyday life. All of these things can cause aches, tightness, or discomfort. A sports massage helps to ease those areas, improve mobility, and leave your body feeling lighter, more balanced, and ready to take on whatever comes your way.
            </p>

            <h4>Benefits</h4>
            <ul className="benefits-list">
              <li>Reduce muscle tension & stiffness</li>
              <li>Improve recovery & performance</li>
              <li>Prevent or manage injuries</li>
              <li>Relieve stress & boost wellbeing</li>
              <li>Improve mobility & flexibility</li>
            </ul>

            <h4>Who can benefit?</h4>
            <p>
              Pretty much everyone! Sports massage can help anyone who wants to feel looser, move better, and reduce tension. Some examples include:
            </p>
            <ul className="who-benefits-list">
              <li><strong>Athletes & gym-goers</strong> - whether you're training for an event, lifting weights, or building endurance</li>
              <li><strong>Aerialists, pole dancers & other movement artists</strong> - to improve mobility, prevent injuries, and recover faster</li>
              <li><strong>Musicians & performers</strong> - to ease repetitive strain, tension, and posture-related discomfort</li>
              <li><strong>Office workers & desk-bound folks</strong> - easing back, neck, and shoulder stiffness</li>
              <li><strong>Manual workers & tradespeople</strong> - to relieve tight muscles and prevent overuse injuries</li>
              <li><strong>Busy parents or anyone juggling life</strong> - finding time to relax and recharge</li>
              <li><strong>Anyone experiencing aches, pains, or stress</strong> - everyday life can affect us all, and massage helps</li>
            </ul>

            <div className="what-to-expect-section">
              <h4>What to expect</h4>
              <p>
                Every session begins with a consultation to discuss your specific needs, goals, and health history.
              </p>
              <p>
                This is followed by a physical assessment to understand your body's unique requirements, including posture, range of movement, and any relevant special tests.
              </p>
              <p>
                I then provide a tailored massage, checking in as needed to ensure your comfort.
              </p>
              <p>
                You'll also receive aftercare advice to help maintain your results and keep your body moving well.
              </p>
            </div>

            <div className="before-after-care-section">
              <h4>Before & After Care Tips</h4>
              <p style={{ marginBottom: '1rem', fontStyle: 'italic' }}>
                To get the most out of your sports massage in Darwen.
              </p>
              
              <div className="care-tips">
                <div className="care-tip-section">
                  <h5>Before:</h5>
                  <p>Hydrate well, have a light meal or snack (but avoid anything heavy), and wear comfortable clothing.</p>
                </div>
                
                <div className="care-tip-section">
                  <h5>After:</h5>
                  <p>Drink plenty of water, take it easy on strenuous exercise for the rest of the day, and continue with any stretches, mobility drills, or strengthening exercises recommended during your session to maintain your results.</p>
                </div>
              </div>
            </div>

            <div className="enquire-button-container">
              <a href="tel:07714459384" className="enquire-btn">Book Now</a>
              <a href="https://clientportal.uk.zandahealth.com/clientportal/rootrisesportsmassage" target="_blank" rel="noopener noreferrer" className="gallery-btn">Online Booking</a>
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

  const reviews = [
    {
      id: 1,
      name: "Jake Thompson",
      gym: "Elite Boxing Academy",
      text: "Root Rise Move transformed our gym with a complete custom ring setup. The quality is outstanding and the canvas design really makes our fights look professional. Highly recommended!",
      rating: 5
    },
    {
      id: 2,
      name: "Sarah Mitchell",
      gym: "Knockout Fitness",
      text: "Amazing service from start to finish. The custom corner pads and rope covers exceeded our expectations. The team was professional and delivered exactly what they promised.",
      rating: 5
    },
    {
      id: 3,
      name: "Marcus Rodriguez",
      gym: "Champions MMA",
      text: "We've worked with Root Rise Move for multiple events. Their attention to detail and quality craftsmanship is unmatched. Our ring always looks incredible on fight night.",
      rating: 5
    },
    {
      id: 4,
      name: "Lisa Chen",
      gym: "Urban Fight Club",
      text: "The custom bags and ring accessories have completely elevated our gym's appearance. Members constantly comment on how professional everything looks. Worth every penny!",
      rating: 5
    },
    {
      id: 5,
      name: "Tommy O'Brien",
      gym: "Iron Fist Boxing",
      text: "Loz's sports massage service is incredible. Having professional recovery support right at our gym has made a huge difference for our fighters' performance and injury prevention.",
      rating: 5
    }
  ];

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
        <h2>What Our Clients Say</h2>
        <p>Trusted by gyms and promoters across the UK</p>
      </div>
      
      <div className="review-carousel-container">
        <button className="review-nav review-nav-prev" onClick={prevReview} aria-label="Previous review">
          <FaChevronLeft />
        </button>
        
        <div className="review-slides">
          {reviews.map((review, index) => (
            <div 
              key={review.id}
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
                  <span className="review-gym">{review.gym}</span>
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
