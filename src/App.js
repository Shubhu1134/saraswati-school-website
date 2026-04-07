import React, { useEffect, useMemo, useState } from "react";
import "./App.css";

const schoolName = "सरस्वती शिशु मंदिर सुहावे";
const whatsappNumber = "919575032969";
const displayPhone = "+91 95750 32969";
const schoolLocation = "सुहाव, पथरिया, दमोह, मध्य प्रदेश - 470666";
const schoolTime = "सुबह 10:00 बजे से शाम 4:00 बजे तक";
const publicUrl = process.env.PUBLIC_URL || "";

const navigationItems = [
  { id: "home", label: "होम" },
  { id: "about", label: "परिचय" },
  { id: "academics", label: "शैक्षणिक" },
  { id: "gallery", label: "विद्यालय जीवन" },
  { id: "contact", label: "संपर्क" },
];

function assetPath(fileName) {
  return `${publicUrl}/assets/${fileName}`;
}

const heroHighlights = [
  "कक्षा 1 से 8 तक अध्ययन",
  "हिंदी माध्यम शिक्षा",
  "सीधी WhatsApp enquiry",
];

const quickFacts = [
  { value: "1 से 8", label: "कक्षाएं" },
  { value: "हिंदी", label: "माध्यम" },
  { value: "10 से 4", label: "समय" },
  { value: "पथरिया", label: "विकासखंड" },
  { value: "470666", label: "पिन कोड" },
];

const values = [
  {
    title: "अपनी भाषा में मजबूत आधार",
    description: "हिंदी माध्यम में सीखना बच्चों के लिए अधिक सहज और स्पष्ट बनता है।",
  },
  {
    title: "अनुशासन और संस्कार",
    description: "प्रार्थना, दिनचर्या और समूह गतिविधियां बच्चों में आत्मविश्वास बढ़ाती हैं।",
  },
  {
    title: "अभिभावकों से सीधा संवाद",
    description: "प्रवेश और जानकारी के लिए कॉल और WhatsApp दोनों उपलब्ध हैं।",
  },
];

const academicJourney = [
  {
    title: "कक्षा 1 से 3",
    description: "भाषा, पठन, लिखावट और गणित की बुनियादी समझ पर ध्यान।",
  },
  {
    title: "कक्षा 4 से 5",
    description: "अभ्यास, विषय समझ और अनुशासित अध्ययन की मजबूत प्रगति।",
  },
  {
    title: "कक्षा 6 से 8",
    description: "उच्च प्राथमिक स्तर पर समझ, तैयारी और आत्मविश्वास का विकास।",
  },
];

const admissionsSteps = [
  "WhatsApp या फोन पर पूछताछ करें।",
  "विद्यालय आकर वातावरण और कक्षाएं देखें।",
  "आवश्यक दस्तावेजों के साथ प्रवेश पूरा करें।",
];

const facilities = [
  "अनुभवी शिक्षकगण",
  "प्रार्थना सभा और मूल्य आधारित वातावरण",
  "साफ और अनुशासित कक्षाएं",
  "अभिभावकों के लिए आसान संपर्क",
];

const galleryMoments = [
  {
    src: assetPath("preyer.jpeg"),
    alt: "विद्यालय की प्रार्थना सभा का दृश्य",
    title: "प्रार्थना सभा",
  },
  {
    src: assetPath("students.jpeg"),
    alt: "विद्यालय परिसर में छात्र",
    title: "विद्यार्थी जीवन",
  },
  {
    src: assetPath("student1.jpeg"),
    alt: "कक्षा गतिविधि में शामिल छात्र",
    title: "सीखने का आत्मविश्वास",
  },
  {
    src: assetPath("student2.jpeg"),
    alt: "विद्यालय गतिविधि में भाग लेते विद्यार्थी",
    title: "दैनिक सहभागिता",
  },
  {
    src: assetPath("student3.jpeg"),
    alt: "विद्यालय के बच्चों का समूह",
    title: "बाल विकास",
  },
  {
    src: assetPath("teachers.jpeg"),
    alt: "विद्यालय के शिक्षकगण",
    title: "मार्गदर्शक शिक्षक",
  },
];

const facultyShowcase = [
  {
    src: assetPath("facukty.jpeg"),
    alt: "विद्यालय के स्टाफ का समूह",
    title: "सहयोगी शिक्षण टीम",
  },
  {
    src: assetPath("teacher2.jpeg"),
    alt: "विद्यालय के शिक्षक",
    title: "समर्पित मार्गदर्शन",
  },
  {
    src: assetPath("teaqchers.jpeg"),
    alt: "विद्यालय परिवार के सदस्य",
    title: "विद्यालय परिवार",
  },
];

const noticeBoard = [
  {
    src: assetPath("memo1.jpeg"),
    alt: "विद्यालय सूचना पत्र",
    title: "सूचना पत्र",
  },
  {
    src: assetPath("memo2.jpeg"),
    alt: "अभिभावकों के लिए विद्यालय नोटिस",
    title: "अभिभावक अपडेट",
  },
];

function createWhatsAppLink(message) {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

function App() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    interest: "",
    message: "",
  });
  const [activeSection, setActiveSection] = useState("home");
  const [isCompactHeader, setIsCompactHeader] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const defaultMessage = useMemo(
    () =>
      [
        `नमस्ते, मैं ${schoolName} के बारे में जानकारी चाहता/चाहती हूं।`,
        "कृपया प्रवेश प्रक्रिया, उपलब्ध कक्षाएं और विद्यालय समय बताएं।",
      ].join("\n"),
    []
  );

  useEffect(() => {
    const handleScroll = () => {
      setIsCompactHeader(window.scrollY > 24);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sections = navigationItems
      .map((item) => document.getElementById(item.id))
      .filter(Boolean);

    if (!sections.length) {
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntry = entries
          .filter((entry) => entry.isIntersecting)
          .sort((first, second) => second.intersectionRatio - first.intersectionRatio)[0];

        if (visibleEntry?.target?.id) {
          setActiveSection(visibleEntry.target.id);
        }
      },
      {
        rootMargin: "-30% 0px -45% 0px",
        threshold: [0.2, 0.35, 0.55],
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 820) {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleEnquirySubmit = (event) => {
    event.preventDefault();

    const lines = [
      "नमस्ते, मैं विद्यालय के बारे में जानकारी चाहता/चाहती हूं।",
      `नाम: ${formData.name || "साझा नहीं किया"}`,
      `फोन: ${formData.phone || "साझा नहीं किया"}`,
      `रुचि: ${formData.interest || "सामान्य पूछताछ"}`,
      `संदेश: ${formData.message || "कृपया प्रवेश प्रक्रिया की जानकारी साझा करें।"}`,
    ];

    window.open(
      createWhatsAppLink(lines.join("\n")),
      "_blank",
      "noopener,noreferrer"
    );
  };

  const handleNavClick = () => {
    setIsMenuOpen(false);
  };

  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">
        सीधे मुख्य सामग्री पर जाएं
      </a>

      <header className={`site-header ${isCompactHeader ? "is-compact" : ""}`}>
        <div className="top-strip">
          <p>
            <span className="top-strip-badge">हिंदी माध्यम</span>
            पथरिया, दमोह
          </p>
          <div className="top-strip-links">
            <a href={`tel:${displayPhone.replace(/\s+/g, "")}`}>{displayPhone}</a>
            <a
              href={createWhatsAppLink(defaultMessage)}
              target="_blank"
              rel="noreferrer"
            >
              प्रवेश पूछताछ
            </a>
          </div>
        </div>

        <div className="nav-shell">
          <div className="brand-block">
            <p className="brand-kicker">ज्ञान | संस्कार | अनुशासन</p>
            <h1>{schoolName}</h1>
            <p className="brand-subline">सुहाव, पथरिया, दमोह</p>
          </div>

          <button
            type="button"
            className="nav-toggle"
            aria-expanded={isMenuOpen}
            aria-label="मेनू खोलें"
            onClick={() => setIsMenuOpen((current) => !current)}
          >
            <span />
            <span />
            <span />
          </button>

          <div className={`nav-group ${isMenuOpen ? "is-open" : ""}`}>
            <nav aria-label="मुख्य नेविगेशन">
              {navigationItems.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={activeSection === item.id ? "is-active" : ""}
                  aria-current={activeSection === item.id ? "page" : undefined}
                  onClick={handleNavClick}
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <a
              className="nav-cta"
              href={createWhatsAppLink(defaultMessage)}
              target="_blank"
              rel="noreferrer"
              onClick={handleNavClick}
            >
              WhatsApp
            </a>
          </div>
        </div>
      </header>

      <main id="main-content">
        <section className="hero-section" id="home">
          <div className="hero-copy">
            <p className="section-kicker">हिंदी माध्यम शिक्षा का विश्वास</p>
            <h2>सरल शिक्षा, संस्कार और सच्चा विद्यालय वातावरण।</h2>
            <p className="hero-text">
              कक्षा 1 से 8 तक हिंदी माध्यम शिक्षा, अनुशासित दिनचर्या और
              अभिभावकों के लिए सीधा संपर्क।
            </p>

            <div className="hero-actions">
              <a
                className="primary-button"
                href={createWhatsAppLink(defaultMessage)}
                target="_blank"
                rel="noreferrer"
              >
                प्रवेश पूछताछ
              </a>
              <a
                className="secondary-button"
                href={`tel:${displayPhone.replace(/\s+/g, "")}`}
              >
                अभी कॉल करें
              </a>
            </div>

            <ul className="highlight-list" aria-label="विद्यालय की मुख्य विशेषताएं">
              {heroHighlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="hero-visual">
            <article className="hero-image-card hero-image-main">
              <img
                src={assetPath("preyer.jpeg")}
                alt="विद्यालय की प्रार्थना सभा का दृश्य"
                fetchPriority="high"
                decoding="async"
              />
              <div className="image-overlay">
                <p>प्रार्थना सभा</p>
                <span>दिन की शुरुआत संस्कार और अनुशासन के साथ</span>
              </div>
            </article>

            <div className="hero-image-stack">
              <article className="hero-image-card">
                <img
                  src={assetPath("students.jpeg")}
                  alt="विद्यालय के विद्यार्थी"
                  decoding="async"
                />
                <div className="image-overlay compact">
                  <p>विद्यार्थी जीवन</p>
                </div>
              </article>
              <article className="hero-image-card">
                <img
                  src={assetPath("teachers.jpeg")}
                  alt="विद्यालय के शिक्षकगण"
                  decoding="async"
                />
                <div className="image-overlay compact">
                  <p>समर्पित शिक्षकगण</p>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="facts-strip" aria-label="विद्यालय के मुख्य तथ्य">
          {quickFacts.map((fact) => (
            <article key={fact.label}>
              <strong>{fact.value}</strong>
              <span>{fact.label}</span>
            </article>
          ))}
        </section>

        <section className="content-section about-section" id="about">
          <div className="section-heading">
            <p className="section-kicker">विद्यालय परिचय</p>
            <h2>भाषा, संस्कार और भरोसे को केंद्र में रखकर बनाया गया विद्यालय वातावरण।</h2>
            <p>
              यहां परिवारों को पहली नजर में यही दिखाई देता है कि विद्यालय कैसे
              पढ़ाता है, कैसे संवाद करता है और किस वातावरण में बच्चे बढ़ते हैं।
            </p>
          </div>

          <div className="values-layout">
            <div className="values-grid">
              {values.map((item) => (
                <article key={item.title} className="feature-card">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              ))}
            </div>

            <aside className="info-panel">
              <p className="panel-label">त्वरित जानकारी</p>
              <h3>अभिभावकों के लिए जरूरी बातें</h3>
              <div className="panel-grid">
                <div>
                  <span>कक्षाएं</span>
                  <strong>कक्षा 1 से 8 तक</strong>
                </div>
                <div>
                  <span>समय</span>
                  <strong>{schoolTime}</strong>
                </div>
                <div>
                  <span>स्थान</span>
                  <strong>{schoolLocation}</strong>
                </div>
              </div>
            </aside>
          </div>
        </section>

        <section className="content-section warm-section" id="academics">
          <div className="split-layout">
            <div>
              <p className="section-kicker">शैक्षणिक यात्रा</p>
              <h2>स्तर के अनुसार सीखना, अभ्यास और आत्मविश्वास।</h2>
              <p className="section-body">
                भाषा समझ, नियमित अभ्यास और अनुशासित दिनचर्या पर आधारित स्पष्ट
                शैक्षणिक क्रम।
              </p>

              <ul className="bullet-list">
                {facilities.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="program-stack">
              {academicJourney.map((program) => (
                <article key={program.title} className="program-card">
                  <h3>{program.title}</h3>
                  <p>{program.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="content-section" id="gallery">
          <div className="section-heading">
            <p className="section-kicker">विद्यालय जीवन</p>
            <h2>प्रार्थना, कक्षा और विद्यालय के वास्तविक पल।</h2>
            <p>विद्यालय का माहौल शब्दों से नहीं, अनुभव से समझ आता है।</p>
          </div>

          <div className="gallery-grid">
            {galleryMoments.map((item) => (
              <article key={item.src} className="gallery-card">
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  decoding="async"
                />
                <div className="gallery-caption">
                  <h3>{item.title}</h3>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="content-section warm-section">
          <div className="section-heading">
            <p className="section-kicker">शिक्षक और वातावरण</p>
            <h2>समर्पित शिक्षक, शांत वातावरण और स्पष्ट अभिभावक संवाद।</h2>
          </div>

          <div className="faculty-layout">
            <div className="faculty-grid">
              {facultyShowcase.map((item) => (
                <article key={item.src} className="faculty-card">
                  <img
                    src={item.src}
                    alt={item.alt}
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="faculty-copy">
                    <h3>{item.title}</h3>
                  </div>
                </article>
              ))}
            </div>

            <div className="text-panel">
              <p className="panel-label">हमारी प्राथमिकता</p>
              <h3>परिवारों के लिए भरोसा और स्पष्टता सबसे महत्वपूर्ण है।</h3>
              <p>इसीलिए वेबसाइट में संपर्क, वातावरण और विद्यालय जीवन को सबसे आगे रखा गया है।</p>
            </div>
          </div>
        </section>

        <section className="content-section notice-section">
          <div className="section-heading">
            <p className="section-kicker">प्रवेश और सूचना</p>
            <h2>प्रवेश प्रक्रिया और नोटिस अब जल्दी समझ आते हैं।</h2>
          </div>

          <div className="notice-layout">
            <div className="timeline-list">
              <h3>प्रवेश प्रक्रिया</h3>
              <ol>
                {admissionsSteps.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
            </div>

            <div className="memo-grid">
              {noticeBoard.map((item) => (
                <article key={item.src} className="memo-card">
                  <img
                    src={item.src}
                    alt={item.alt}
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="memo-caption">
                    <p>{item.title}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="content-section contact-section" id="contact">
          <div className="contact-panel">
            <div className="section-heading left-aligned">
              <p className="section-kicker">संपर्क करें</p>
              <h2>प्रवेश या जानकारी के लिए सीधे विद्यालय से जुड़ें।</h2>
              <p>WhatsApp सबसे तेज तरीका है। चाहें तो सीधे फोन पर भी बात कर सकते हैं।</p>
            </div>

            <div className="contact-actions">
              <a
                className="primary-button"
                href={createWhatsAppLink(defaultMessage)}
                target="_blank"
                rel="noreferrer"
              >
                WhatsApp चैट
              </a>
              <a
                className="secondary-button secondary-dark"
                href={`tel:${displayPhone.replace(/\s+/g, "")}`}
              >
                {displayPhone}
              </a>
            </div>

            <div className="contact-meta">
              <div>
                <span>पता</span>
                <strong>{schoolLocation}</strong>
              </div>
              <div>
                <span>विद्यालय समय</span>
                <strong>{schoolTime}</strong>
              </div>
              <div>
                <span>ईमेल</span>
                <strong>shubhu1134@gmail.com</strong>
              </div>
            </div>
          </div>

          <form className="enquiry-form" onSubmit={handleEnquirySubmit}>
            <h3>WhatsApp enquiry भेजें</h3>

            <label htmlFor="name">अभिभावक का नाम</label>
            <input
              id="name"
              name="name"
              type="text"
              value={formData.name}
              onChange={handleInputChange}
              placeholder="अपना नाम लिखें"
            />

            <label htmlFor="phone">मोबाइल नंबर</label>
            <input
              id="phone"
              name="phone"
              type="tel"
              value={formData.phone}
              onChange={handleInputChange}
              placeholder="जैसे 9876543210"
            />

            <label htmlFor="interest">आप किस बारे में पूछना चाहते हैं?</label>
            <input
              id="interest"
              name="interest"
              type="text"
              value={formData.interest}
              onChange={handleInputChange}
              placeholder="प्रवेश, समय, विद्यालय भ्रमण"
            />

            <label htmlFor="message">संदेश</label>
            <textarea
              id="message"
              name="message"
              rows="5"
              value={formData.message}
              onChange={handleInputChange}
              placeholder="अपनी पूछताछ लिखें"
            />

            <button type="submit" className="primary-button full-width-button">
              WhatsApp पर संदेश भेजें
            </button>
          </form>
        </section>
      </main>

      <footer className="site-footer">
        <div>
          <p className="brand-kicker">सरस्वती शिशु मंदिर सुहावे</p>
          <h3>हिंदी माध्यम शिक्षा, संस्कार और अभिभावक विश्वास के लिए समर्पित।</h3>
        </div>
        <div className="footer-links">
          {navigationItems.map((item) => (
            <a key={item.id} href={`#${item.id}`}>
              {item.label}
            </a>
          ))}
        </div>
        <p className="footer-note">
          &copy; 2026 {schoolName}, सुहाव, पथरिया, दमोह। सभी अधिकार सुरक्षित।
        </p>
      </footer>

      <a
        className="floating-whatsapp"
        href={createWhatsAppLink(defaultMessage)}
        target="_blank"
        rel="noreferrer"
        aria-label="WhatsApp पर पूछताछ करें"
      >
        WhatsApp Enquiry
      </a>
    </div>
  );
}

export default App;
