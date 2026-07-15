import React from 'react';
import './App.css'

function App() {
  const [activeSection, setActiveSection] = React.useState('home');
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  React.useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.3 }
    );

    const sections = ['home', 'services', 'about', 'contact'];
    sections.forEach(id => {
      const element = document.getElementById(id);
      if (element) {
        observer.observe(element);
      }
    });

    return () => {
      sections.forEach(id => {
        const element = document.getElementById(id);
        if (element) {
          observer.unobserve(element);
        }
      });
    };
  }, []);

  const handleNavClick = (e, section) => {
    e.preventDefault();
    setActiveSection(section);
    const element = document.getElementById(section);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="app">
      <Navbar activeSection={activeSection} onNavClick={handleNavClick} scrolled={scrolled} />
      <Hero />
      <Services />
      <About />
      <Contact />
      <Footer />
    </div>
  )
}

function Navbar({ activeSection, onNavClick, scrolled }) {
  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'services', label: 'Services' },
    { id: 'about', label: 'About' },
    { id: 'contact', label: 'Contact' }
  ];

  return (
    <nav className={`navbar animate-fade-in ${scrolled ? 'scrolled' : ''}`}>
      <div className="container navbar-container">
        <div className="logo">
          <span className="logo-dot animate-pulse"></span>
          Nexora
        </div>
        <ul className="nav-links">
          {navItems.map(item => (
            <li key={item.id}>
              <a 
                href={`#${item.id}`}
                onClick={(e) => onNavClick(e, item.id)}
                className={activeSection === item.id ? 'active' : ''}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        <a 
          href="#contact" 
          onClick={(e) => onNavClick(e, 'contact')}
          className="btn btn-primary"
        >
          Get Started
        </a>
      </div>
    </nav>
  )
}

function Hero() {
  const style1 = { animationDelay: '0.1s' };
  const style2 = { animationDelay: '0.3s' };
  const style3 = { animationDelay: '0.5s' };
  return (
    <section id="home" className="hero">
      <div className="hero-overlay"></div>
      <div className="container hero-container">
        <div className="hero-content">
          <h1 className="animate-fade-in-up" style={style1}>Professional Software & App Development for Your Business</h1>
          <p className="animate-fade-in-up" style={style2}>We provide Website Development, App Development, AI Automation, AI Integration, and Full Stack Development services to help grow your business.</p>
          <div className="hero-buttons animate-fade-in-up" style={style3}>
            <a href="#services" className="btn btn-primary">Our Services</a>
          </div>
        </div>
      </div>
    </section>
  )
}

function ScrollAnimated({ children, delay = 0, animation = 'fade-in-up' }) {
  const ref = React.useRef(null);
  const [isVisible, setIsVisible] = React.useState(false);

  React.useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, []);

  const animationClass = {
    'fade-in-up': 'animate-fade-in-up',
    'fade-in': 'animate-fade-in',
    'scale-in': 'animate-scale-in',
    'slide-in-left': 'animate-slide-in-left',
    'slide-in-right': 'animate-slide-in-right',
    'bounce-in': 'animate-bounce-in'
  }[animation] || 'animate-fade-in-up';

  const style = {
    opacity: isVisible ? undefined : 0,
    animationDelay: `${delay}s`
  };

  return (
    <div
      ref={ref}
      className={isVisible ? animationClass : ''}
      style={style}
    >
      {children}
    </div>
  );
}

function Services() {
  const services = [
    { 
      id: 1, 
      title: 'Website Development', 
      desc: 'Beautiful, responsive, and fast websites that convert visitors into customers.', 
      hasBackground: true,
      icon: (
        <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="8" y="8" width="48" height="48" rx="16" fill="url(#g1-bg)" opacity="0.15"/>
          <rect x="8" y="8" width="48" height="48" rx="16" stroke="url(#gradient1)" strokeWidth="2.5"/>
          <path d="M26 20L18 32L26 44" stroke="url(#gradient1)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M38 20L46 32L38 44" stroke="url(#gradient1)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
          <defs>
            <linearGradient id="g1-bg" x1="8" y1="8" x2="56" y2="56">
              <stop offset="0" stopColor="#ffffff" stopOpacity="0.3"/>
              <stop offset="1" stopColor="#ffffff" stopOpacity="0"/>
            </linearGradient>
            <linearGradient id="gradient1" x1="8" y1="8" x2="56" y2="56">
              <stop offset="0" stopColor="#ffffff"/>
              <stop offset="1" stopColor="#ffffff"/>
            </linearGradient>
          </defs>
        </svg>
      )
    },
    { 
      id: 2, 
      title: 'App Development', 
      desc: 'iOS, Android, and cross-platform apps built with modern technologies.', 
      hasBackground: true,
      bgImage: 'https://images.unsplash.com/photo-1526498460520-4c246339dccb?w=1920&h=1080&fit=crop',
      icon: (
        <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="18" y="4" width="28" height="56" rx="10" fill="url(#g2-bg)" opacity="0.15"/>
          <rect x="18" y="4" width="28" height="56" rx="10" stroke="url(#gradient2)" strokeWidth="2.5"/>
          <rect x="22" y="12" width="20" height="32" rx="4" fill="url(#gradient2)" opacity="0.12"/>
          <path d="M27 28L32 33L27 38" stroke="url(#gradient2)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M37 28L32 33L37 38" stroke="url(#gradient2)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
          <rect x="24" y="48" width="16" height="4" rx="2" fill="url(#gradient2)"/>
          <rect x="22" y="6" width="20" height="4" rx="2" fill="url(#gradient2)" opacity="0.2"/>
          <defs>
            <linearGradient id="g2-bg" x1="18" y1="4" x2="46" y2="60">
              <stop offset="0" stopColor="#ffffff" stopOpacity="0.3"/>
              <stop offset="1" stopColor="#ffffff" stopOpacity="0"/>
            </linearGradient>
            <linearGradient id="gradient2" x1="18" y1="4" x2="46" y2="60">
              <stop offset="0" stopColor="#ffffff"/>
              <stop offset="1" stopColor="#ffffff"/>
            </linearGradient>
          </defs>
        </svg>
      )
    },
    { 
      id: 3, 
      title: 'AI Automation', 
      desc: 'Automate your workflows and save time with intelligent AI solutions.', 
      hasBackground: true,
      bgImage: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=1920&h=1080&fit=crop',
      icon: (
        <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="8" y="10" width="48" height="44" rx="12" fill="url(#g3-bg)" opacity="0.15"/>
          <rect x="8" y="10" width="48" height="44" rx="12" stroke="url(#gradient3)" strokeWidth="2.5"/>
          <rect x="18" y="16" width="28" height="20" rx="8" fill="url(#gradient3)" opacity="0.12"/>
          <rect x="18" y="16" width="28" height="20" rx="8" stroke="url(#gradient3)" strokeWidth="2"/>
          <circle cx="26" cy="24" r="3" fill="url(#gradient3)"/>
          <circle cx="38" cy="24" r="3" fill="url(#gradient3)"/>
          <path d="M26 34H38" stroke="url(#gradient3)" strokeWidth="2" strokeLinecap="round"/>
          <path d="M24 38L32 26L40 38" stroke="url(#gradient3)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <rect x="48" y="20" width="10" height="16" rx="3" fill="url(#gradient3)" opacity="0.15"/>
          <rect x="48" y="20" width="10" height="16" rx="3" stroke="url(#gradient3)" strokeWidth="2"/>
          <rect x="51" y="24" width="4" height="2" rx="1" fill="url(#gradient3)"/>
          <rect x="51" y="28" width="4" height="2" rx="1" fill="url(#gradient3)"/>
          <rect x="51" y="32" width="4" height="2" rx="1" fill="url(#gradient3)"/>
          <defs>
            <linearGradient id="g3-bg" x1="8" y1="10" x2="56" y2="54">
              <stop offset="0" stopColor="#ffffff" stopOpacity="0.3"/>
              <stop offset="1" stopColor="#ffffff" stopOpacity="0"/>
            </linearGradient>
            <linearGradient id="gradient3" x1="8" y1="10" x2="56" y2="54">
              <stop offset="0" stopColor="#ffffff"/>
              <stop offset="1" stopColor="#ffffff"/>
            </linearGradient>
          </defs>
        </svg>
      )
    },
    { 
      id: 4, 
      title: 'AI Integration', 
      desc: 'Seamlessly integrate AI capabilities into your existing systems and processes.', 
      hasBackground: true,
      bgImage: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1920&h=1080&fit=crop',
      icon: (
        <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="32" cy="32" r="28" fill="url(#g4-bg)" opacity="0.15"/>
          <circle cx="32" cy="32" r="22" stroke="url(#gradient4)" strokeWidth="2.5"/>
          <circle cx="32" cy="32" r="14" stroke="url(#gradient4)" strokeWidth="2"/>
          <circle cx="32" cy="32" r="6" fill="url(#gradient4)"/>
          <circle cx="32" cy="10" r="4" fill="url(#gradient4)"/>
          <circle cx="54" cy="32" r="4" fill="url(#gradient4)"/>
          <circle cx="32" cy="54" r="4" fill="url(#gradient4)"/>
          <circle cx="10" cy="32" r="4" fill="url(#gradient4)"/>
          <defs>
            <radialGradient id="g4-bg" cx="0.5" cy="0.5" r="0.5">
              <stop offset="0" stopColor="#ffffff" stopOpacity="0.3"/>
              <stop offset="1" stopColor="#ffffff" stopOpacity="0"/>
            </radialGradient>
            <linearGradient id="gradient4" x1="10" y1="10" x2="54" y2="54">
              <stop offset="0" stopColor="#ffffff"/>
              <stop offset="1" stopColor="#ffffff"/>
            </linearGradient>
          </defs>
        </svg>
      )
    },
    { 
      id: 5, 
      title: 'Full Stack Development', 
      desc: 'End-to-end development from frontend to backend with scalable architecture.', 
      hasBackground: true,
      bgImage: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1920&h=1080&fit=crop',
      icon: (
        <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="10" y="16" width="44" height="32" rx="6" fill="url(#g5-bg)" opacity="0.15"/>
          <rect x="10" y="16" width="44" height="32" rx="6" stroke="url(#gradient5)" strokeWidth="2.5"/>
          <rect x="16" y="24" width="16" height="16" rx="4" stroke="url(#gradient5)" strokeWidth="2"/>
          <rect x="36" y="24" width="16" height="16" rx="4" stroke="url(#gradient5)" strokeWidth="2"/>
          <line x1="24" y1="32" x2="40" y2="32" stroke="url(#gradient5)" strokeWidth="2"/>
          <circle cx="16" cy="24" r="2" fill="url(#gradient5)"/>
          <circle cx="22" cy="24" r="2" fill="url(#gradient5)"/>
          <defs>
            <linearGradient id="g5-bg" x1="10" y1="16" x2="54" y2="48">
              <stop offset="0" stopColor="#ffffff" stopOpacity="0.3"/>
              <stop offset="1" stopColor="#ffffff" stopOpacity="0"/>
            </linearGradient>
            <linearGradient id="gradient5" x1="10" y1="16" x2="54" y2="48">
              <stop offset="0" stopColor="#ffffff"/>
              <stop offset="1" stopColor="#ffffff"/>
            </linearGradient>
          </defs>
        </svg>
      )
    },
    { 
      id: 6, 
      title: 'Frontend Development', 
      desc: 'Modern, interactive, and pixel-perfect user interfaces that users love.', 
      hasBackground: true,
      bgImage: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=1920&h=1080&fit=crop',
      icon: (
        <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M32 10C42.5 10 51 18.5 51 29C51 39.5 42.5 48 32 48C21.5 48 13 39.5 13 29C13 18.5 21.5 10 32 10Z" fill="url(#g6-bg)" opacity="0.15"/>
          <path d="M32 10C42.5 10 51 18.5 51 29C51 39.5 42.5 48 32 48C21.5 48 13 39.5 13 29C13 18.5 21.5 10 32 10Z" stroke="url(#gradient6)" strokeWidth="2.5"/>
          <circle cx="25" cy="26" r="3.5" fill="url(#gradient6)"/>
          <circle cx="39" cy="26" r="3.5" fill="url(#gradient6)"/>
          <path d="M25 36C27 40 37 40 39 36" stroke="url(#gradient6)" strokeWidth="2.5" strokeLinecap="round"/>
          <path d="M45 14L52 8" stroke="url(#gradient6)" strokeWidth="3" strokeLinecap="round"/>
          <path d="M19 14L12 8" stroke="url(#gradient6)" strokeWidth="3" strokeLinecap="round"/>
          <path d="M12 56L19 50" stroke="url(#gradient6)" strokeWidth="3" strokeLinecap="round"/>
          <path d="M45 56L52 50" stroke="url(#gradient6)" strokeWidth="3" strokeLinecap="round"/>
          <defs>
            <radialGradient id="g6-bg" cx="0.5" cy="0.4638" r="0.5">
              <stop offset="0" stopColor="#ffffff" stopOpacity="0.3"/>
              <stop offset="1" stopColor="#ffffff" stopOpacity="0"/>
            </radialGradient>
            <linearGradient id="gradient6" x1="12" y1="8" x2="52" y2="56">
              <stop offset="0" stopColor="#ffffff"/>
              <stop offset="1" stopColor="#ffffff"/>
            </linearGradient>
          </defs>
        </svg>
      )
    },
    { 
      id: 7, 
      title: 'Backend Development', 
      desc: 'Robust, scalable, and secure server-side solutions for your applications.', 
      hasBackground: true,
      bgImage: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1920&h=1080&fit=crop',
      icon: (
        <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="8" y="12" width="48" height="40" rx="8" fill="url(#g7-bg)" opacity="0.15"/>
          <rect x="8" y="12" width="48" height="40" rx="8" stroke="url(#gradient7)" strokeWidth="2.5"/>
          <line x1="8" y1="24" x2="56" y2="24" stroke="url(#gradient7)" strokeWidth="2"/>
          <rect x="14" y="30" width="36" height="16" rx="4" stroke="url(#gradient7)" strokeWidth="2"/>
          <path d="M20 38H26" stroke="url(#gradient7)" strokeWidth="2" strokeLinecap="round"/>
          <path d="M30 38H44" stroke="url(#gradient7)" strokeWidth="2" strokeLinecap="round"/>
          <circle cx="14" cy="18" r="2.5" fill="url(#gradient7)"/>
          <circle cx="20" cy="18" r="2.5" fill="url(#gradient7)"/>
          <circle cx="26" cy="18" r="2.5" fill="url(#gradient7)"/>
          <defs>
            <linearGradient id="g7-bg" x1="8" y1="12" x2="56" y2="52">
              <stop offset="0" stopColor="#ffffff" stopOpacity="0.3"/>
              <stop offset="1" stopColor="#ffffff" stopOpacity="0"/>
            </linearGradient>
            <linearGradient id="gradient7" x1="8" y1="12" x2="56" y2="52">
              <stop offset="0" stopColor="#ffffff"/>
              <stop offset="1" stopColor="#ffffff"/>
            </linearGradient>
          </defs>
        </svg>
      )
    }
  ]

  return (
    <section id="services" className="services">
      <div className="services-background"></div>
      <div className="container">
        <ScrollAnimated animation="fade-in-up">
          <div className="section-header">
            <h2>What We Provide</h2>
          </div>
        </ScrollAnimated>
        <div className="services-grid">
          {services.map((service, index) => {
            const iconStyle = { animationDelay: `${index * 0.2}s` };
            const animationType = index % 2 === 0 ? 'fade-in-up' : 'scale-in';
            const cardClass = `service-card service-card-${index + 1}`;
            const iconClass = `service-icon service-icon-${index + 1} animate-float`;
            return (
              <ScrollAnimated key={service.id} delay={index * 0.15} animation={animationType}>
                <div className={cardClass}>
                  {service.hasBackground && (
                    <div className="service-card-background" style={{
                      backgroundImage: `url(${service.bgImage || "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=1920&h=1080&fit=crop"})`
                    }}></div>
                  )}
                  <div className={iconClass} style={iconStyle}>
                    {service.icon}
                  </div>
                  <h3>{service.title}</h3>
                  <p>{service.desc}</p>
                </div>
              </ScrollAnimated>
            );
          })}
        </div>
      </div>
    </section>
  )
}

function About() {
  const card2Style = { animationDelay: '0.5s' };
  return (
    <section id="about" className="about">
      <div className="about-background"></div>
      <div className="container about-container">
        <ScrollAnimated animation="slide-in-left">
          <div className="about-content">
            <ScrollAnimated animation="fade-in-up" delay={0.1}>
              <h2>Your Trusted Partner for Digital Solutions</h2>
            </ScrollAnimated>
            <ScrollAnimated animation="fade-in-up" delay={0.3}>
              <p>At Nexora, we are a professional software house dedicated to delivering top-quality development services. Whether you need a beautiful website, a powerful mobile app, AI automation, or full stack development, we have the expertise to make it happen.</p>
            </ScrollAnimated>
            <ScrollAnimated animation="fade-in-up" delay={0.5}>
              <p>Our expert team works closely with you to understand your requirements and build solutions that drive your business forward.</p>
            </ScrollAnimated>
          </div>
        </ScrollAnimated>
        <ScrollAnimated animation="slide-in-right" delay={0.2}>
          <div className="about-visual">
            <ScrollAnimated animation="bounce-in" delay={0.3}>
              <div className="about-card animate-float">
                <div className="card-number">100+</div>
                <div className="card-text">Projects Completed</div>
              </div>
            </ScrollAnimated>
            <ScrollAnimated animation="bounce-in" delay="0.5">
              <div className="about-card animate-float" style={card2Style}>
                <div className="card-number">80+</div>
                <div className="card-text">Happy Clients</div>
              </div>
            </ScrollAnimated>
          </div>
        </ScrollAnimated>
      </div>
    </section>
  )
}

function Contact() {
  const handleWhatsAppClick = () => {
    const whatsappNumber = '+923101306692';
    const whatsappUrl = `https://wa.me/${whatsappNumber.replace(/\D/g, '')}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <section id="contact" className="contact">
      <div className="container">
        <div className="contact-wrapper">
          <ScrollAnimated animation="slide-in-left">
            <div className="contact-info">
              <ScrollAnimated animation="fade-in-up" delay={0.1}>
                <h2>Ready to Start Your Project?</h2>
              </ScrollAnimated>
              <ScrollAnimated animation="fade-in-up" delay={0.3}>
                <p>Get in touch with Nexora today. Let's discuss how we can help build your website, app, or AI solution.</p>
              </ScrollAnimated>
            </div>
          </ScrollAnimated>
          <div className="contact-button-container">
            <ScrollAnimated animation="bounce-in" delay={0.5}>
              <button 
                type="button" 
                className="whatsapp-button animate-glow"
                onClick={handleWhatsAppClick}
              >
                <svg className="whatsapp-svg-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M20.52 3.48C18.27 1.23 15.34 0 12.01 0C5.38 0 0 5.38 0 12.01C0 14.15 0.56 16.17 1.58 17.91L0 24L6.18 22.42C7.91 23.44 9.92 24 12.01 24C18.64 24 24 18.63 24 12.01C24 8.68 22.77 5.74 20.52 3.48Z" fill="#25D366"/>
          <path d="M12.01 0.000396729C8.68 0.000396729 5.74 1.2304 3.49 3.4804C1.24 5.7304 0.01 8.6704 0.01 12.0004C0.01 14.1404 0.57 16.1604 1.59 17.9004L0.01 24.0004L6.19 22.4204C7.92 23.4404 9.93 24.0004 12.02 24.0004C18.65 24.0004 24.01 18.6404 24.01 12.0104C24.01 8.6804 22.78 5.7404 20.53 3.4904C18.28 1.2404 15.34 0.000396729 12.01 0.000396729Z" fill="url(#paint0_linear)"/>
          <path d="M19.56 14.41C19.15 15.19 17.16 16.35 14.84 16.47C14.25 16.5 13.35 16.33 12.15 15.66C10.23 14.58 8.69 11.75 8.55 11.48C8.41 11.21 7.12 9.62 7.12 7.88C7.12 6.14 8.09 5.3 8.4 4.99C8.71 4.68 9.15 4.58 9.57 4.58C9.99 4.58 10.4 4.59 10.7 4.85C11.01 5.11 11.56 5.95 11.73 6.46C11.9 6.97 11.98 7.33 11.88 7.62C11.77 7.91 11.56 8.16 11.36 8.37C11.16 8.58 10.96 8.8 10.86 9C10.75 9.2 10.65 9.46 10.79 9.77C10.93 10.08 11.31 10.71 11.81 11.46C12.56 12.49 13.65 13.33 14.98 13.69C15.56 13.85 16.06 13.8 16.46 13.71C16.86 13.62 17.45 13.25 17.87 12.55C18.29 11.85 18.44 11.36 18.56 11.17C18.68 10.98 18.8 10.97 18.99 10.92C19.18 10.87 19.7 10.71 20.1 11.03C20.5 11.35 20.76 11.83 20.76 12.37C20.77 12.91 20.58 13.63 19.56 14.41Z" fill="white"/>
          <defs>
            <linearGradient id="paint0_linear" x1="12.005" y1="0" x2="12.005" y2="24" gradientUnits="userSpaceOnUse">
              <stop stopColor="#25D366"/>
              <stop offset="1" stopColor="#128C7E"/>
            </linearGradient>
          </defs>
        </svg>
                <div className="whatsapp-text">Contact on WhatsApp</div>
              </button>
            </ScrollAnimated>
          </div>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer animate-fade-in">
      <div className="container">
        <div className="footer-content">
          <div className="footer-logo">
            <span className="logo-dot animate-pulse"></span>
            Nexora
          </div>
          <p>&copy; 2026 Nexora. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default App
