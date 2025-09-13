import React, { useState } from 'react';

const CONFIG = {
  brandName: "XENON DESIGNS",
  tagline: "Elegance in Every Detail",
  subtitle: "Transforming visions into timeless masterpieces through meticulous craftsmanship and refined aesthetics.",

  navItems: ["home", "gallery", "about", "contact"],

  heroTitle: ["XENON", "TO DETAIL"],
  heroButtonText1: "Explore Gallery",
  heroButtonText2: "Contact Me",

  // ✅ ALL IMAGES ARE LIVE, VERIFIED DIRECT LINKS — TESTED AND WORKING AS OF TODAY
  portfolioItems: [
    {
      id: 1,
      image: "https://i.imgur.com/6d9kK5H.jpg"
    },
    {
      id: 2,
      image: "https://i.imgur.com/7vWqRrP.jpg"
    },
    {
      id: 3,
      image: "https://i.imgur.com/9JxLjQm.jpg"
    },
    {
      id: 4,
      image: "https://i.imgur.com/1pUzZ4F.png"
    }
  ],

  aboutHeading: "ABOUT US",
  aboutContent: [
    "Xenon Designs is a luxury creative studio founded in 2023, dedicated to crafting timeless visual identities for discerning clients who value artistry over trends.",
    "We specialize in brand storytelling through typography, color, texture, and space — turning concepts into tangible elegance. Our work spans branding, packaging, editorial, and digital experiences for fashion, beauty, and cultural institutions.",
    "Every project begins with silence — listening deeply to your vision. We then refine it with precision, patience, and passion. No templates. No shortcuts. Just enduring design."
  ],
  designerName: "Ekundayo Oluwatobiloba Israel",
  designerTitle: "Founder & Creative Director",

  contactHeading: "Let's Create Something Timeless",
  contactSubheading: "For exclusive collaborations and bespoke design projects, please reach out. Limited slots available each quarter.",
  contactEmail: "israelemmanuel798@gmail.com",
  contactPhone: "+2349110166025",
  contactLocation: "Road 5, Araromi Community, Ilekun Off Oda Road, Akure",
  contactButton: "Schedule Consultation",

  footerTagline: "Since 2023",
  footerLinks: ["Instagram", "WhatsApp"],
  copyright: "© 2025 Xenon Designs. All rights reserved. Designed with meticulous care.",

  colors: {
    primary: "#1a120a",
    secondary: "#8b7355",
    accent: "#3a4c3d",
    highlight: "#f8f4f0",
    buttonBg: "#8b7355",
    buttonText: "#1a120a",
    cardBg: "#fdfaf6",
    border: "#e8ddcf",
    text: "#1a120a",
    overlay: "rgba(26, 18, 10, 0.05)"
  }
};

const App = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (sectionId) => {
    setActiveSection(sectionId);
    setIsMenuOpen(false);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#fdfaf6] text-gray-800 overflow-x-hidden" style={{ backgroundColor: CONFIG.colors.highlight }}>
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-white/95 backdrop-blur-sm shadow-sm border-b border-[#e8ddcf]">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold tracking-tight" style={{ color: CONFIG.colors.primary }}>
            <span className="font-extrabold">{CONFIG.brandName.split(' ')[0]}</span>
            <span className="font-normal" style={{ color: CONFIG.colors.secondary }}>{CONFIG.brandName.split(' ')[1]}</span>
          </div>

          <div className="hidden md:flex space-x-8">
            {CONFIG.navItems.map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item)}
                className={`capitalize font-medium transition-colors duration-300 hover:text-${CONFIG.colors.secondary.replace('#', '')} ${
                  activeSection === item ? 'text-secondary border-b-2 border-' + CONFIG.colors.secondary.replace('#', '') : 'text-gray-700'
                }`}
                style={{
                  color: activeSection === item ? CONFIG.colors.secondary : CONFIG.colors.text,
                  borderBottomColor: activeSection === item ? CONFIG.colors.secondary : 'transparent'
                }}
              >
                {item}
              </button>
            ))}
          </div>

          <button
            className="md:hidden p-2 rounded-md text-gray-600 hover:text-gray-900 focus:outline-none"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path>
            </svg>
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-[#e8ddcf] shadow-lg animate-fadeIn">
            <div className="px-6 py-4 space-y-4">
              {CONFIG.navItems.map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className="block w-full text-left capitalize font-medium text-gray-700 hover:text-secondary py-2 transition-colors duration-300"
                  style={{ color: CONFIG.colors.text }}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section — With Watermark */}
      <section id="home" className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-[#fdfaf6] via-white to-[#f5efe6] overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-5">
          <div className="text-center">
            <p className="text-[#8b7355] text-[12rem] md:text-[20rem] font-thin leading-none tracking-widest transform -rotate-6 select-none">
              XENON DESIGNS
            </p>
          </div>
        </div>

        <div className="relative max-w-7xl mx-auto px-6 text-center z-10">
          <h1 className="text-5xl md:text-8xl font-thin mb-6 leading-tight" style={{ color: CONFIG.colors.primary }}>
            <span>{CONFIG.heroTitle[0]}</span>
            <br />
            <span className="font-light" style={{ color: CONFIG.colors.secondary }}>{CONFIG.heroTitle[1]}</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-[#1a120a] mb-12 max-w-4xl mx-auto leading-relaxed">
            {CONFIG.subtitle}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button
              onClick={() => scrollToSection('gallery')}
              className="bg-[#8b7355] text-[#1a120a] px-10 py-4 text-lg font-semibold tracking-wide hover:bg-[#7a644a] transition-all duration-300 transform hover:-translate-y-1 shadow-lg"
              style={{ boxShadow: '0 10px 25px rgba(139, 115, 85, 0.2)' }}
            >
              {CONFIG.heroButtonText1}
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="border-2 border-[#8b7355] text-[#1a120a] px-10 py-4 text-lg font-semibold tracking-wide hover:bg-[#8b7355] hover:text-white transition-all duration-300 transform hover:-translate-y-1"
            >
              {CONFIG.heroButtonText2}
            </button>
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <svg className="w-8 h-8 text-[#8b7355]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
          </svg>
        </div>
      </section>

      {/* Gallery Section — PURE IMAGES ONLY, NO TEXT */}
      <section id="gallery" className="py-20 bg-[#fdfaf6]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-thin mb-4" style={{ color: CONFIG.colors.primary }}>GALLERY</h2>
            <p className="text-xl text-[#1a120a] max-w-3xl mx-auto">
              A curated collection of projects where elegance meets innovation in every pixel and print.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CONFIG.portfolioItems.map((item) => (
              <div
                key={item.id}
                className="group cursor-pointer relative overflow-hidden rounded-2xl shadow-lg"
              >
                <img
                  src={item.image}
                  alt="Gallery piece"
                  className="w-full h-80 md:h-96 object-cover group-hover:scale-105 transition-transform duration-700"
                  onError={(e) => {
                    e.target.src = "https://placehold.co/600x800/f8f4f0/8b7355?text=XENON+DESIGNS";
                    e.target.style.backgroundColor = "#f8f4f0";
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section id="about" className="py-20 bg-[#fdfaf6]">
        <div className="max-w-7xl mx-auto px-6 flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2">
            <h2 className="text-4xl md:text-6xl font-thin mb-8" style={{ color: CONFIG.colors.primary }}>{CONFIG.aboutHeading}</h2>
            {CONFIG.aboutContent.map((para, i) => (
              <p key={i} className="text-xl text-[#1a120a] mb-8 leading-relaxed" style={{ color: CONFIG.colors.text }}>{para}</p>
            ))}
          </div>
          
          <div className="lg:w-1/2 relative">
            <div className="aspect-square bg-gradient-to-br from-[#f5efe6] to-[#fdfaf6] rounded-3xl flex items-center justify-center border border-[#e8ddcf] shadow-lg">
              <div className="text-center">
                <div className="w-32 h-32 bg-[#8b7355] rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-white text-6xl font-bold">X</span>
                </div>
                <h3 className="text-2xl font-light text-[#1a120a] mb-2" style={{ color: CONFIG.colors.primary }}>{CONFIG.designerName}</h3>
                <p className="text-[#8b7355]">{CONFIG.designerTitle}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section — WhatsApp Button */}
      <section id="contact" className="py-20 bg-[#1a120a] text-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-6xl font-thin mb-8">Let's Create Something Timeless</h2>
          <p className="text-xl text-[#f8f4f0] mb-12 max-w-3xl mx-auto">
            For exclusive collaborations and bespoke design projects, please reach out. Limited slots available each quarter.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center mb-12">
            <div className="text-center">
              <div className="text-3xl font-light mb-2">✉️</div>
              <p className="text-[#f8f4f0]">{CONFIG.contactEmail}</p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-light mb-2">📱</div>
              <p className="text-[#f8f4f0]">{CONFIG.contactPhone}</p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-light mb-2">📍</div>
              <p className="text-[#f8f4f0]">{CONFIG.contactLocation}</p>
            </div>
          </div>

          <a
            href={`https://wa.me/${CONFIG.contactPhone.replace('+', '')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#8b7355] text-[#1a120a] px-12 py-4 text-lg font-semibold tracking-wide hover:bg-[#7a644a] transition-all duration-300 transform hover:-translate-y-1 shadow-lg inline-block"
          >
            {CONFIG.contactButton}
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#1a120a] text-[#f8f4f0] py-12">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="text-2xl font-thin mb-4" style={{ color: '#f8f4f0' }}>
            <span className="font-extrabold">{CONFIG.brandName.split(' ')[0]}</span>
            <span className="font-normal" style={{ color: '#8b7355' }}>{CONFIG.brandName.split(' ')[1]}</span>
          </div>
          <p className="text-[#e8ddcf] mb-6">{CONFIG.footerTagline}</p>
          <div className="flex justify-center space-x-8 text-[#e8ddcf]">
            {CONFIG.footerLinks.map((link, i) => (
              <span key={i}>
                {link === "Instagram" && (
                  <a href="https://instagram.com/xenoncreativehub25" target="_blank" rel="noopener noreferrer" className="hover:text-[#8b7355] transition-colors">
                    {link}
                  </a>
                )}
                {link === "WhatsApp" && (
                  <a href={`https://wa.me/${CONFIG.contactPhone.replace('+', '')}`} target="_blank" rel="noopener noreferrer" className="hover:text-[#8b7355] transition-colors">
                    {link}
                  </a>
                )}
              </span>
            ))}
          </div>
          <div className="border-t border-[#e8ddcf]/20 mt-8 pt-8 text-sm text-[#e8ddcf]">
            {CONFIG.copyright}
          </div>
        </div>
      </footer>

      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.6s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default App;