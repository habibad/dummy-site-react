import React, { useState, useEffect, useRef } from "react";
import { Heart, Shield, Home, Users, Calendar, Clock, Phone, Mail, MapPin, Star, CheckCircle, Sunrise, Coffee, Utensils, Music, Book, Sun } from "lucide-react";

export default function GeorgianOasisWebsite() {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [activeImage, setActiveImage] = useState(0);
  const [formSent, setFormSent] = useState(false);
  const [isVisible, setIsVisible] = useState({});

  const images = [
    {
      src: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
      alt: "Warm welcome - Resident with caregiver enjoying tea in bright common room"
    },
    {
      src: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      alt: "Residents sharing a meal at cozy dining table"
    },
    {
      src: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      alt: "Group activity with cards and laughter in living room"
    },
    {
      src: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      alt: "Sunlit private bedroom with comfortable furnishings"
    },
    {
      src: "https://images.unsplash.com/photo-1594736797933-d0f06ba42541?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      alt: "Caregiver walking with resident in beautiful garden"
    },
    {
      src: "https://images.unsplash.com/photo-1577962917302-cd874c4e31d2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      alt: "Residents relaxing in comfortable living room space"
    }
  ];

  // Intersection Observer for animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(prev => ({ ...prev, [entry.target.id]: true }));
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll('[data-animate]').forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  // Close lightbox on Escape key
  useEffect(() => {
    function onKeyDown(e) {
      if (e.key === "Escape") setLightboxOpen(false);
      if (e.key === "ArrowRight") setActiveImage((i) => (i + 1) % images.length);
      if (e.key === "ArrowLeft") setActiveImage((i) => (i - 1 + images.length) % images.length);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <div className="min-h-screen text-neutral-900 antialiased overflow-x-hidden">
      {/* Enhanced CSS Custom Properties */}
      <style>{`
        :root {
          --georgian-brown: #8B6F47;
          --georgian-sage: #7A8471;
          --georgian-cream: #F5F1EB;
          --georgian-light: #E8DDD4;
          --georgian-dark: #5D4E37;
          --georgian-accent: #A0956B;
          --text-primary: #2D2D2D;
          --text-secondary: #666666;
        }
        
        .animate-fade-up {
          opacity: 0;
          transform: translateY(30px);
          transition: all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94);
        }
        
        .animate-fade-up.visible {
          opacity: 1;
          transform: translateY(0);
        }
        
        .animate-fade-in {
          opacity: 0;
          transition: opacity 0.6s ease-in-out;
        }
        
        .animate-fade-in.visible {
          opacity: 1;
        }
        
        .gradient-bg {
          background: linear-gradient(135deg, var(--georgian-cream) 0%, #FFFFFF 100%);
        }
        
        .card-hover {
          transition: all 0.3s ease;
        }
        
        .card-hover:hover {
          transform: translateY(-5px);
          box-shadow: 0 20px 40px rgba(0,0,0,0.1);
        }
        
        .button-primary {
          background: linear-gradient(135deg, var(--georgian-brown) 0%, var(--georgian-accent) 100%);
          transition: all 0.3s ease;
        }
        
        .button-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 25px rgba(139, 111, 71, 0.3);
        }
        
        .floating-logo {
          animation: float 6s ease-in-out infinite;
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        
        .section-padding {
          padding: 5rem 0;
        }
        
        @media (max-width: 768px) {
          .section-padding {
            padding: 3rem 0;
          }
        }
      `}</style>

      {/* Enhanced Sticky Mobile CTA */}
      <a
        href="#contact"
        className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-2xl bg-gradient-to-r from-[var(--georgian-brown)] to-[var(--georgian-accent)] px-6 py-4 text-white shadow-2xl transition-all duration-300 hover:scale-105 focus:outline-none focus:ring-4 focus:ring-[var(--georgian-light)] md:hidden"
        aria-label="Schedule a visit"
      >
        <Calendar className="h-5 w-5" />
        <span className="font-medium">Schedule Visit</span>
      </a>

      <Header />
      <main id="content">
        <Hero images={images} onPrimaryClick={() => {
          const el = document.getElementById("contact");
          el?.scrollIntoView({ behavior: "smooth" });
        }} />
        <Trustbar />
        <ComfortHighlights />
        <Services />
        <Gallery images={images} onOpen={(i)=>{setActiveImage(i); setLightboxOpen(true);}} />
        <Activities />
        <About />
        <Contact formSent={formSent} onSubmit={()=> setTimeout(()=> setFormSent(true), 600)} />
      </main>
      <Footer />

      {lightboxOpen && (
        <Lightbox
          images={images}
          index={activeImage}
          onClose={()=> setLightboxOpen(false)}
          onPrev={()=> setActiveImage((i)=> (i-1+images.length)%images.length)}
          onNext={()=> setActiveImage((i)=> (i+1)%images.length)}
        />
      )}
    </div>
  );
}

function Container({ children, className = "" }) {
  return (
    <div className={`mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 ${className}`}>{children}</div>
  );
}

function Header(){
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`sticky top-0 z-30 transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur-md shadow-lg' : 'bg-white/90 backdrop-blur-sm'} border-b border-[var(--georgian-light)]`}>
      <Container>
        <nav className="flex items-center justify-between py-4" aria-label="Primary">
          <a href="#home" className="flex items-center gap-3 group">
            <div className="relative">
              <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-[var(--georgian-brown)] to-[var(--georgian-accent)] shadow-lg group-hover:shadow-xl transition-shadow duration-300 flex items-center justify-center">
                <div className="h-8 w-8 rounded-xl bg-white/20 flex items-center justify-center">
                  <Home className="h-4 w-4 text-white" />
                </div>
              </div>
            </div>
            <div>
              <span className="text-xl font-bold tracking-tight text-[var(--text-primary)] group-hover:text-[var(--georgian-brown)] transition-colors">Georgian Oasis</span>
              <p className="text-sm text-[var(--georgian-sage)] font-medium">Assisted Living</p>
            </div>
          </a>
          
          <button
            className="md:hidden rounded-xl p-2 hover:bg-[var(--georgian-light)] focus:outline-none focus:ring-4 focus:ring-[var(--georgian-light)] transition-colors"
            aria-expanded={open}
            aria-controls="menu"
            onClick={()=> setOpen(o=>!o)}
          >
            <span className="sr-only">Toggle menu</span>
            <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" className="text-[var(--text-primary)]">
              <path d={open ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}/>
            </svg>
          </button>
          
          <ul id="menu" className={`${open ? 'block' : 'hidden'} absolute top-full left-0 right-0 bg-white/95 backdrop-blur-md border-b border-[var(--georgian-light)] md:relative md:top-auto md:left-auto md:right-auto md:bg-transparent md:border-0 md:backdrop-blur-none md:flex md:items-center md:gap-8 text-sm font-medium shadow-lg md:shadow-none`}>            
            {[
              ["Home", "#home", Home],
              ["Services", "#services", Heart],
              ["Gallery", "#gallery", Users],
              ["Activities", "#activities", Calendar],
              ["About", "#about", Shield],
              ["Contact", "#contact", Phone]
            ].map(([label, href, Icon])=> (
              <li key={label} className="border-b border-[var(--georgian-light)] md:border-0">
                <a className="flex items-center gap-2 px-6 py-4 md:px-0 md:py-2 text-[var(--text-secondary)] hover:text-[var(--georgian-brown)] transition-colors group" href={href}>
                  <Icon className="h-4 w-4 opacity-60 group-hover:opacity-100 transition-opacity" />
                  {label}
                </a>
              </li>
            ))}
            <li className="p-4 md:p-0">
              <a href="#contact" className="inline-flex items-center gap-2 rounded-2xl button-primary px-6 py-3 text-white shadow-lg font-medium">
                <Calendar className="h-4 w-4" />
                <span>Schedule Visit</span>
              </a>
            </li>
          </ul>
        </nav>
      </Container>
    </header>
  );
}

function Hero({ images, onPrimaryClick }){
  return (
    <section id="home" className="relative isolate overflow-hidden gradient-bg">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <svg className="w-full h-full" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
          <pattern id="tree-pattern" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
            <circle cx="10" cy="10" r="1" fill="var(--georgian-brown)" opacity="0.3"/>
          </pattern>
          <rect width="100" height="100" fill="url(#tree-pattern)" />
        </svg>
      </div>
      
      <Container className="relative grid gap-12 py-16 lg:grid-cols-2 lg:items-center lg:gap-20 section-padding">
        <div data-animate id="hero-content" className={`animate-fade-up ${isVisible['hero-content'] ? 'visible' : ''}`}>
          <div className="inline-flex items-center gap-3 rounded-2xl bg-gradient-to-r from-[var(--georgian-sage)]/20 to-[var(--georgian-brown)]/20 px-4 py-2 text-[var(--georgian-dark)] border border-[var(--georgian-sage)]/30">
            <div className="h-3 w-3 rounded-full bg-[var(--georgian-sage)] animate-pulse" />
            <span className="font-medium">Compassionate Board & Care</span>
          </div>
          
          <h1 className="mt-6 text-4xl font-bold leading-tight tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-6xl">
            Your home away from 
            <span className="block text-transparent bg-gradient-to-r from-[var(--georgian-brown)] to-[var(--georgian-accent)] bg-clip-text">home</span>
          </h1>
          
          <p className="mt-6 max-w-xl text-lg text-[var(--text-secondary)] leading-relaxed">
            Experience the warmth of Georgian Oasis, where personalized care meets the comfort of home. Our dedicated team provides compassionate support in a beautiful, family-like environment.
          </p>
          
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button 
              onClick={onPrimaryClick} 
              className="inline-flex items-center gap-2 rounded-2xl button-primary px-8 py-4 text-white font-medium shadow-xl"
            >
              <Calendar className="h-5 w-5" />
              Schedule a Tour
            </button>
            <a 
              href="#services" 
              className="inline-flex items-center gap-2 rounded-2xl border-2 border-[var(--georgian-sage)] px-8 py-4 text-[var(--georgian-sage)] hover:bg-[var(--georgian-sage)] hover:text-white transition-all duration-300 font-medium"
            >
              <Heart className="h-5 w-5" />
              Our Services
            </a>
          </div>
          
          <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {[
              ["24/7", "Expert Care Team", Clock],
              ["Home-cooked", "Nutritious Meals", Utensils],
              ["Licensed", "RCFE Facility", Shield],
            ].map(([title, subtitle, Icon]) => (
              <div key={title} className="flex items-center gap-4 rounded-2xl border border-[var(--georgian-light)] bg-white/60 backdrop-blur-sm p-4 shadow-sm card-hover">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--georgian-brown)]/10">
                  <Icon className="h-6 w-6 text-[var(--georgian-brown)]" />
                </div>
                <div>
                  <p className="font-bold text-[var(--text-primary)]">{title}</p>
                  <p className="text-sm text-[var(--text-secondary)]">{subtitle}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <div data-animate id="hero-image" className={`animate-fade-up ${isVisible['hero-image'] ? 'visible' : ''}`}>
          <div className="relative">
            <div className="absolute -inset-4 rounded-3xl bg-gradient-to-r from-[var(--georgian-brown)]/20 to-[var(--georgian-sage)]/20 blur-2xl"></div>
            <img
              src={images[0].src}
              alt={images[0].alt}
              className="relative aspect-[4/3] w-full rounded-3xl object-cover shadow-2xl"
            />
            <div className="absolute -bottom-6 -right-6 rounded-2xl bg-white p-4 shadow-xl">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--georgian-sage)]/10">
                  <Star className="h-5 w-5 text-[var(--georgian-sage)] fill-current" />
                </div>
                <div>
                  <p className="font-bold text-[var(--text-primary)]">5-Star</p>
                  <p className="text-xs text-[var(--text-secondary)]">Family Rating</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

function Trustbar(){
  return (
    <section className="bg-white border-y border-[var(--georgian-light)]">
      <Container className="py-12">
        <div data-animate id="trustbar" className={`animate-fade-up ${isVisible['trustbar'] ? 'visible' : ''}`}>
          <div className="grid gap-6 sm:grid-cols-3">
            {[
              ["Family-Sized", "Maximum 6 residents", Users, "Creating intimate, personalized care"],
              ["Licensed RCFE", "State certified facility", Shield, "Meeting all regulatory standards"],
              ["Community Roots", "Locally owned & operated", Heart, "Deep ties to our neighborhood"],
            ].map(([title, subtitle, Icon, description]) => (
              <div key={title} className="group text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[var(--georgian-brown)] to-[var(--georgian-accent)] shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-110">
                  <Icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-[var(--text-primary)] mb-2">{title}</h3>
                <p className="text-[var(--text-secondary)] font-medium mb-2">{subtitle}</p>
                <p className="text-sm text-[var(--text-secondary)] opacity-75">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

function ComfortHighlights(){
  const items = [
    {
      title: "Comfortable Living Spaces",
      copy: "Sun-filled rooms with modern amenities, secure bathrooms, and thoughtfully designed common areas that promote independence and dignity.",
      icon: Home,
      color: "from-blue-500 to-blue-600"
    },
    {
      title: "Community Dining",
      copy: "Fresh, home-style meals prepared daily by our culinary team, accommodating dietary preferences and promoting social connections.",
      icon: Utensils,
      color: "from-green-500 to-green-600"
    },
    {
      title: "Personalized Care",
      copy: "Compassionate assistance with daily activities, medication management, and mobility support—always respecting individual preferences.",
      icon: Heart,
      color: "from-red-500 to-red-600"
    },
  ];

  return (
    <section className="gradient-bg">
      <Container className="section-padding">
        <div data-animate id="comfort-header" className={`animate-fade-up ${isVisible['comfort-header'] ? 'visible' : ''} text-center mb-16`}>
          <h2 className="text-3xl font-bold text-[var(--text-primary)] sm:text-4xl mb-4">
            Why Families Choose Georgian Oasis
          </h2>
          <p className="text-lg text-[var(--text-secondary)] max-w-2xl mx-auto">
            Every detail is designed with your loved one's comfort, safety, and happiness in mind
          </p>
        </div>
        
        <div className="grid gap-8 lg:grid-cols-3">
          {items.map((item, index) => (
            <div 
              key={item.title} 
              data-animate 
              id={`comfort-${index}`}
              className={`animate-fade-up ${isVisible[`comfort-${index}`] ? 'visible' : ''} group card-hover`}
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <article className="relative overflow-hidden rounded-3xl border border-[var(--georgian-light)] bg-white p-8 shadow-lg h-full">
                <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-[var(--georgian-brown)] to-[var(--georgian-accent)]"></div>
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-[var(--georgian-brown)]/10 group-hover:bg-[var(--georgian-brown)]/20 transition-colors">
                  <item.icon className="h-8 w-8 text-[var(--georgian-brown)]" />
                </div>
                <h3 className="text-xl font-bold text-[var(--text-primary)] mb-4">{item.title}</h3>
                <p className="text-[var(--text-secondary)] leading-relaxed">{item.copy}</p>
                <div className="mt-6 inline-flex items-center gap-2 text-[var(--georgian-brown)] font-medium group-hover:gap-3 transition-all">
                  <span>Learn more</span>
                  <CheckCircle className="h-4 w-4" />
                </div>
              </article>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

function Services(){
  const tiers = [
    {
      name: "Independent Living Support",
      description: "For residents who need minimal assistance but enjoy community living",
      icon: Home,
      points: [
        "Private or shared accommodations",
        "Three nutritious meals daily",
        "Housekeeping & laundry services",
        "Social activities & outings",
        "24/7 staff availability",
      ],
      featured: false
    },
    {
      name: "Personalized Assisted Living",
      description: "Comprehensive care tailored to individual needs",
      icon: Heart,
      points: [
        "Medication management & reminders",
        "Personal care assistance",
        "Mobility & transfer support",
        "Regular family care conferences",
        "Health monitoring & coordination",
      ],
      featured: true
    },
    {
      name: "Memory Care Services",
      description: "Specialized support for early to moderate cognitive changes",
      icon: Shield,
      points: [
        "Secure, structured environment",
        "Cognitive stimulation activities",
        "Consistent daily routines",
        "Specialized staff training",
        "Family education & support",
      ],
      featured: false
    },
  ];

  const amenities = [
    "Licensed nursing oversight",
    "Fire safety & emergency systems",
    "Accessible design throughout",
    "Beautiful garden spaces",
    "Family communication portal",
    "Transportation coordination",
  ];

  return (
    <section id="services" className="bg-white">
      <Container className="section-padding">
        <div data-animate id="services-header" className={`animate-fade-up ${isVisible['services-header'] ? 'visible' : ''} max-w-3xl mb-16`}>
          <h2 className="text-3xl font-bold text-[var(--text-primary)] sm:text-4xl mb-4">
            Comprehensive Care Services
          </h2>
          <p className="text-lg text-[var(--text-secondary)] leading-relaxed">
            Our flexible care model adapts to your loved one's changing needs, ensuring they receive exactly the right level of support while maintaining their independence and dignity.
          </p>
        </div>
        
        <div className="grid gap-8 lg:grid-cols-3 mb-16">
          {tiers.map((tier, index) => (
            <div 
              key={tier.name} 
              data-animate 
              id={`service-${index}`}
              className={`animate-fade-up ${isVisible[`service-${index}`] ? 'visible' : ''}`}
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <article className={`relative overflow-hidden rounded-3xl border-2 ${
                tier.featured 
                  ? 'border-[var(--georgian-brown)] bg-gradient-to-br from-[var(--georgian-brown)]/5 to-[var(--georgian-accent)]/5' 
                  : 'border-[var(--georgian-light)] bg-white'
              } p-8 shadow-lg card-hover h-full`}>
                {tier.featured && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <div className="rounded-full bg-[var(--georgian-brown)] px-4 py-1 text-xs font-medium text-white">
                      Most Popular
                    </div>
                  </div>
                )}
                
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-[var(--georgian-brown)]/10">
                  <tier.icon className="h-8 w-8 text-[var(--georgian-brown)]" />
                </div>
                
                <h3 className="text-xl font-bold text-[var(--text-primary)] mb-3">{tier.name}</h3>
                <p className="text-[var(--text-secondary)] mb-6 leading-relaxed">{tier.description}</p>
                
                <ul className="space-y-3 mb-8">
                  {tier.points.map((point) => (
                    <li key={point} className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-[var(--georgian-sage)] mt-0.5 flex-shrink-0" />
                      <span className="text-[var(--text-secondary)]">{point}</span>
                    </li>
                  ))}
                </ul>
                
                <a 
                  href="#contact" 
                  className={`inline-flex w-full items-center justify-center gap-2 rounded-2xl px-6 py-3 font-medium transition-all duration-300 ${
                    tier.featured
                      ? 'button-primary text-white shadow-lg'
                      : 'border-2 border-[var(--georgian-brown)] text-[var(--georgian-brown)] hover:bg-[var(--georgian-brown)] hover:text-white'
                  }`}
                >
                  <Phone className="h-4 w-4" />
                  Discuss Availability
                </a>
              </article>
            </div>
          ))}
        </div>
        
        <div data-animate id="amenities" className={`animate-fade-up ${isVisible['amenities'] ? 'visible' : ''} rounded-3xl border border-[var(--georgian-light)] bg-gradient-to-br from-[var(--georgian-cream)] to-white p-8 shadow-lg`}>
          <div className="flex items-center gap-4 mb-6">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--georgian-brown)]/10">
              <Star className="h-6 w-6 text-[var(--georgian-brown)]" />
            </div>
            <h3 className="text-2xl font-bold text-[var(--text-primary)]">Included Amenities</h3>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {amenities.map((amenity) => (
              <div key={amenity} className="flex items-center gap-3 rounded-xl bg-white/60 p-3">
                <CheckCircle className="h-5 w-5 text-[var(--georgian-brown)] flex-shrink-0" />
                <span className="text-[var(--text-secondary)] font-medium">{amenity}</span>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

function Gallery({ images, onOpen }){
  return (
    <section id="gallery" className="gradient-bg">
      <Container className="section-padding">
        <div data-animate id="gallery-header" className={`animate-fade-up ${isVisible['gallery-header'] ? 'visible' : ''} text-center mb-16`}>
          <h2 className="text-3xl font-bold text-[var(--text-primary)] sm:text-4xl mb-4">
            Life at Georgian Oasis
          </h2>
          <p className="text-lg text-[var(--text-secondary)] max-w-2xl mx-auto">
            Experience the warmth and joy of our community through these glimpses into daily life
          </p>
        </div>
        
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {images.slice(0,6).map((img, i)=> (
            <div 
              key={i} 
              data-animate 
              id={`gallery-${i}`}
              className={`animate-fade-up ${isVisible[`gallery-${i}`] ? 'visible' : ''} group`}
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <button 
                onClick={()=> onOpen(i)} 
                className="relative w-full overflow-hidden rounded-2xl focus:outline-none focus:ring-4 focus:ring-[var(--georgian-brown)]/30 card-hover"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img 
                    src={img.src} 
                    alt={img.alt} 
                    className="h-full w-full object-cover transition-all duration-500 group-hover:scale-110"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-4 left-4 right-4">
                    <p className="text-white font-medium text-sm leading-relaxed">{img.alt}</p>
                  </div>
                </div>
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="rounded-full bg-white/90 p-2">
                    <svg className="h-4 w-4 text-[var(--georgian-brown)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                    </svg>
                  </div>
                </div>
              </button>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <button 
            onClick={() => onOpen(0)}
            className="inline-flex items-center gap-2 rounded-2xl border-2 border-[var(--georgian-brown)] px-8 py-4 text-[var(--georgian-brown)] hover:bg-[var(--georgian-brown)] hover:text-white transition-all duration-300 font-medium"
          >
            <Users className="h-5 w-5" />
            View Full Gallery
          </button>
        </div>
      </Container>
    </section>
  );
}

function Activities(){
  const activities = [
    {
      title: "Morning Wellness",
      time: "8:00 AM",
      description: "Light exercise, stretching, and meditation to start the day with energy",
      icon: Sunrise,
      color: "bg-amber-50 text-amber-600"
    },
    {
      title: "Social Coffee Hour",
      time: "10:30 AM", 
      description: "Coffee, conversation, and connection with fellow residents",
      icon: Coffee,
      color: "bg-brown-50 text-amber-700"
    },
    {
      title: "Creative Arts",
      time: "2:00 PM",
      description: "Painting, crafts, music, and other creative expression activities",
      icon: Music,
      color: "bg-purple-50 text-purple-600"
    },
    {
      title: "Reading Circle",
      time: "4:00 PM",
      description: "Shared stories, book discussions, and quiet reading time",
      icon: Book,
      color: "bg-green-50 text-green-600"
    },
    {
      title: "Garden Time",
      time: "5:30 PM",
      description: "Tending to plants, enjoying fresh air, and connecting with nature",
      icon: Sun,
      color: "bg-emerald-50 text-emerald-600"
    },
  ];

  return (
    <section id="activities" className="bg-white">
      <Container className="section-padding">
        <div data-animate id="activities-header" className={`animate-fade-up ${isVisible['activities-header'] ? 'visible' : ''} text-center mb-16`}>
          <h2 className="text-3xl font-bold text-[var(--text-primary)] sm:text-4xl mb-4">
            Daily Activities & Enrichment
          </h2>
          <p className="text-lg text-[var(--text-secondary)] max-w-2xl mx-auto">
            Every day brings new opportunities for engagement, creativity, and joy
          </p>
        </div>
        
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {activities.map((activity, index) => (
            <div 
              key={activity.title}
              data-animate 
              id={`activity-${index}`}
              className={`animate-fade-up ${isVisible[`activity-${index}`] ? 'visible' : ''} card-hover`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="rounded-2xl border border-[var(--georgian-light)] bg-white p-6 shadow-sm h-full">
                <div className="flex items-center gap-4 mb-4">
                  <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${activity.color}`}>
                    <activity.icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-[var(--text-primary)]">{activity.title}</h3>
                    <p className="text-sm text-[var(--georgian-sage)] font-medium">{activity.time}</p>
                  </div>
                </div>
                <p className="text-[var(--text-secondary)] leading-relaxed">{activity.description}</p>
              </div>
            </div>
          ))}
        </div>
        
        <div data-animate id="activities-cta" className={`animate-fade-up ${isVisible['activities-cta'] ? 'visible' : ''} text-center mt-12`}>
          <div className="rounded-3xl border border-[var(--georgian-light)] bg-gradient-to-br from-[var(--georgian-cream)] to-white p-8 shadow-lg">
            <h3 className="text-2xl font-bold text-[var(--text-primary)] mb-4">
              Personalized Activity Programs
            </h3>
            <p className="text-[var(--text-secondary)] mb-6 max-w-2xl mx-auto">
              We work with each resident to create a schedule that matches their interests, abilities, and preferences. No two days are exactly the same!
            </p>
            <a 
              href="#contact" 
              className="inline-flex items-center gap-2 rounded-2xl button-primary px-8 py-4 text-white font-medium shadow-xl"
            >
              <Calendar className="h-5 w-5" />
              Learn About Our Programs
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}

function About(){
  return (
    <section id="about" className="gradient-bg">
      <Container className="section-padding">
        <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
          <div data-animate id="about-content" className={`animate-fade-up ${isVisible['about-content'] ? 'visible' : ''}`}>
            <div className="flex items-center gap-4 mb-6">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[var(--georgian-brown)]/10">
                <Shield className="h-8 w-8 text-[var(--georgian-brown)]" />
              </div>
              <div>
                <h2 className="text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">About Georgian Oasis</h2>
                <p className="text-[var(--georgian-sage)] font-medium">Your family's peace of mind</p>
              </div>
            </div>
            
            <div className="space-y-6 text-[var(--text-secondary)] leading-relaxed">
              <p>
                Georgian Oasis was founded on the belief that every person deserves to age with dignity, surrounded by care and compassion. Our small, family-style board and care home provides the perfect balance of independence and support.
              </p>
              <p>
                Located in a quiet residential neighborhood, our home offers a peaceful environment where residents can enjoy their golden years without the institutional feel of larger facilities. With a maximum of six residents, we ensure personalized attention and genuine relationships.
              </p>
              <p>
                Our experienced care team is available 24/7, providing assistance with daily activities while encouraging independence. We believe that quality of life comes from maintaining connections, pursuing interests, and feeling valued as part of a caring community.
              </p>
            </div>
            
            <div className="mt-8 grid grid-cols-2 gap-6">
              <div className="rounded-2xl border border-[var(--georgian-light)] bg-white/60 p-6">
                <div className="text-3xl font-bold text-[var(--georgian-brown)] mb-2">15+</div>
                <p className="text-[var(--text-secondary)] font-medium">Years of Experience</p>
              </div>
              <div className="rounded-2xl border border-[var(--georgian-light)] bg-white/60 p-6">
                <div className="text-3xl font-bold text-[var(--georgian-brown)] mb-2">100%</div>
                <p className="text-[var(--text-secondary)] font-medium">Family Satisfaction</p>
              </div>
            </div>
          </div>
          
          <div data-animate id="about-image" className={`animate-fade-up ${isVisible['about-image'] ? 'visible' : ''}`}>
            <div className="relative">
              <div className="absolute -inset-4 rounded-3xl bg-gradient-to-r from-[var(--georgian-sage)]/20 to-[var(--georgian-brown)]/20 blur-2xl"></div>
              <img
                src="https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
                alt="Our caring team with a resident in the garden"
                className="relative aspect-[4/3] w-full rounded-3xl object-cover shadow-2xl"
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

function Contact({ formSent, onSubmit }){
  return (
    <section id="contact" className="bg-white">
      <Container className="section-padding">
        <div className="grid gap-16 lg:grid-cols-5">
          <div className="lg:col-span-2" data-animate id="contact-info" >
            <div className="flex items-center gap-4 mb-6">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[var(--georgian-brown)]/10">
                <Phone className="h-8 w-8 text-[var(--georgian-brown)]" />
              </div>
              <div>
                <h2 className="text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">Get in Touch</h2>
                <p className="text-[var(--georgian-sage)] font-medium">We'd love to hear from you</p>
              </div>
            </div>
            
            <p className="text-[var(--text-secondary)] mb-8 leading-relaxed">
              Ready to learn more about Georgian Oasis? Contact us today to schedule a personal tour and see how we can provide the caring environment your loved one deserves.
            </p>
            
            <div className="space-y-6">
              {[
                [Phone, "(555) 123-4567", "Call us anytime"],
                [Mail, "info@georgianoasis.com", "Send us an email"],
                [MapPin, "123 Peaceful Lane, Your City", "Visit our location"],
              ].map(([Icon, contact, label]) => (
                <div key={contact} className="flex items-center gap-4 rounded-2xl border border-[var(--georgian-light)] bg-[var(--georgian-cream)]/50 p-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--georgian-brown)]/10">
                    <Icon className="h-6 w-6 text-[var(--georgian-brown)]" />
                  </div>
                  <div>
                    <p className="font-bold text-[var(--text-primary)]">{contact}</p>
                    <p className="text-sm text-[var(--text-secondary)]">{label}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="lg:col-span-3" data-animate id="contact-form" >
            {formSent ? (
              <div className="rounded-3xl border border-green-200 bg-green-50 p-8 text-center">
                <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
                  <CheckCircle className="h-8 w-8 text-green-600" />
                </div>
                <h3 className="text-2xl font-bold text-green-900 mb-4">Thank You!</h3>
                <p className="text-green-700 mb-6">
                  We've received your message and will contact you within 24 hours to schedule your visit.
                </p>
                <div className="inline-flex items-center gap-2 rounded-2xl bg-green-600 px-6 py-3 text-white font-medium">
                  <Heart className="h-4 w-4" />
                  We're excited to meet you!
                </div>
              </div>
            ) : (
              <form onSubmit={(e) => { e.preventDefault(); onSubmit(); }} className="rounded-3xl border border-[var(--georgian-light)] bg-white p-8 shadow-lg">
                <h3 className="text-2xl font-bold text-[var(--text-primary)] mb-6">Schedule Your Visit</h3>
                
                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label htmlFor="firstName" className="block text-sm font-medium text-[var(--text-primary)] mb-2">
                      First Name *
                    </label>
                    <input
                      type="text"
                      id="firstName"
                      required
                      className="w-full rounded-xl border border-[var(--georgian-light)] bg-[var(--georgian-cream)]/30 px-4 py-3 text-[var(--text-primary)] placeholder-[var(--text-secondary)] focus:border-[var(--georgian-brown)] focus:outline-none focus:ring-4 focus:ring-[var(--georgian-brown)]/20 transition-all"
                      placeholder="Your first name"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="lastName" className="block text-sm font-medium text-[var(--text-primary)] mb-2">
                      Last Name *
                    </label>
                    <input
                      type="text"
                      id="lastName"
                      required
                      className="w-full rounded-xl border border-[var(--georgian-light)] bg-[var(--georgian-cream)]/30 px-4 py-3 text-[var(--text-primary)] placeholder-[var(--text-secondary)] focus:border-[var(--georgian-brown)] focus:outline-none focus:ring-4 focus:ring-[var(--georgian-brown)]/20 transition-all"
                      placeholder="Your last name"
                    />
                  </div>
                </div>
                
                <div className="mt-6">
                  <label htmlFor="email" className="block text-sm font-medium text-[var(--text-primary)] mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    required
                    className="w-full rounded-xl border border-[var(--georgian-light)] bg-[var(--georgian-cream)]/30 px-4 py-3 text-[var(--text-primary)] placeholder-[var(--text-secondary)] focus:border-[var(--georgian-brown)] focus:outline-none focus:ring-4 focus:ring-[var(--georgian-brown)]/20 transition-all"
                    placeholder="your.email@example.com"
                  />
                </div>
                
                <div className="mt-6">
                  <label htmlFor="phone" className="block text-sm font-medium text-[var(--text-primary)] mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    className="w-full rounded-xl border border-[var(--georgian-light)] bg-[var(--georgian-cream)]/30 px-4 py-3 text-[var(--text-primary)] placeholder-[var(--text-secondary)] focus:border-[var(--georgian-brown)] focus:outline-none focus:ring-4 focus:ring-[var(--georgian-brown)]/20 transition-all"
                    placeholder="(555) 123-4567"
                  />
                </div>
                
                <div className="mt-6">
                  <label htmlFor="message" className="block text-sm font-medium text-[var(--text-primary)] mb-2">
                    Tell us about your needs
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    className="w-full rounded-xl border border-[var(--georgian-light)] bg-[var(--georgian-cream)]/30 px-4 py-3 text-[var(--text-primary)] placeholder-[var(--text-secondary)] focus:border-[var(--georgian-brown)] focus:outline-none focus:ring-4 focus:ring-[var(--georgian-brown)]/20 transition-all resize-none"
                    placeholder="Share any specific care needs, questions, or preferences..."
                  ></textarea>
                </div>
                
                <button
                  type="submit"
                  className="mt-8 w-full inline-flex items-center justify-center gap-2 rounded-2xl button-primary px-8 py-4 text-white font-medium shadow-xl"
                >
                  <Calendar className="h-5 w-5" />
                  Schedule My Visit
                </button>
                
                <p className="mt-4 text-sm text-[var(--text-secondary)] text-center">
                  We'll contact you within 24 hours to arrange your personal tour
                </p>
              </form>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}

function Footer(){
  return (
    <footer className="bg-[var(--text-primary)] text-white">
      <Container className="py-16">
        <div className="grid gap-12 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-[var(--georgian-brown)] to-[var(--georgian-accent)] shadow-lg flex items-center justify-center">
                <Home className="h-6 w-6 text-white" />
              </div>
              <div>
                <span className="text-xl font-bold">Georgian Oasis</span>
                <p className="text-sm text-gray-400 font-medium">Assisted Living</p>
              </div>
            </div>
            <p className="text-gray-300 leading-relaxed max-w-md mb-6">
              Providing compassionate, personalized care in a warm, home-like environment. Your family's comfort and peace of mind are our priority.
            </p>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 text-[var(--georgian-accent)]">
                <Shield className="h-4 w-4" />
                <span className="text-sm font-medium">Licensed RCFE</span>
              </div>
              <div className="flex items-center gap-2 text-[var(--georgian-accent)]">
                <Star className="h-4 w-4" />
                <span className="text-sm font-medium">Family Owned</span>
              </div>
            </div>
          </div>
          
          <div>
            <h4 className="font-bold mb-4">Contact Info</h4>
            <div className="space-y-3 text-gray-300">
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-[var(--georgian-accent)]" />
                <span>(555) 123-4567</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-[var(--georgian-accent)]" />
                <span>info@georgianoasis.com</span>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-[var(--georgian-accent)] mt-1 flex-shrink-0" />
                <span>123 Peaceful Lane<br />Your City, State 12345</span>
              </div>
            </div>
          </div>
          
          <div>
            <h4 className="font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-300">
              {[
                ["Our Services", "#services"],
                ["Daily Activities", "#activities"],
                ["Photo Gallery", "#gallery"],
                ["About Us", "#about"],
                ["Schedule Visit", "#contact"],
              ].map(([label, href]) => (
                <li key={label}>
                  <a href={href} className="hover:text-[var(--georgian-accent)] transition-colors">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        
        <div className="mt-12 border-t border-gray-700 pt-8 text-center text-gray-400">
          <p>&copy; 2025 Georgian Oasis Assisted Living. All rights reserved.</p>
        </div>
      </Container>
    </footer>
  );
}

function Lightbox({ images, index, onClose, onPrev, onNext }){
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4">
      <button 
        onClick={onClose}
        className="absolute top-4 right-4 z-10 rounded-full bg-white/10 p-3 text-white hover:bg-white/20 focus:outline-none focus:ring-4 focus:ring-white/30 transition-all"
        aria-label="Close gallery"
      >
        <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
      
      <button 
        onClick={onPrev}
        className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-3 text-white hover:bg-white/20 focus:outline-none focus:ring-4 focus:ring-white/30 transition-all"
        aria-label="Previous image"
      >
        <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>
      
      <button 
        onClick={onNext}
        className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-3 text-white hover:bg-white/20 focus:outline-none focus:ring-4 focus:ring-white/30 transition-all"
        aria-label="Next image"
      >
        <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>
      
      <div className="max-h-full max-w-4xl">
        <img
          src={images[index].src}
          alt={images[index].alt}
          className="max-h-full max-w-full rounded-2xl object-contain shadow-2xl"
        />
        <div className="mt-4 rounded-2xl bg-white/10 backdrop-blur-sm p-4 text-center">
          <p className="text-white font-medium">{images[index].alt}</p>
          <p className="text-white/70 text-sm mt-1">
            {index + 1} of {images.length}
          </p>
        </div>
      </div>
    </div>
  );
}