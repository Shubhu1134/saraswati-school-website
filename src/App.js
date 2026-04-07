import React, { useMemo, useState } from "react";
import "./App.css";

const schoolName = "सरस्वती शिशु मंदिर सुहावे";
const whatsappNumber = "919575032969";
const displayPhone = "+91 95750 32969";
const schoolLocation = "सुहाव, पथरिया, दमोह, मध्य प्रदेश - 470666";
const schoolTime = "सुबह 10:00 बजे से शाम 4:00 बजे तक";
const publicUrl = process.env.PUBLIC_URL || "";

function assetPath(fileName) {
  return `${publicUrl}/assets/${fileName}`;
}

const heroHighlights = [
  "हिंदी माध्यम में कक्षा 1 से 8 तक अध्ययन",
  "संस्कार, प्रार्थना और अनुशासन आधारित वातावरण",
  "अभिभावकों के लिए सीधी WhatsApp enquiry सुविधा",
];

const quickFacts = [
  { value: "1 से 8", label: "उपलब्ध कक्षाएं" },
  { value: "हिंदी", label: "शिक्षण माध्यम" },
  { value: "10 से 4", label: "विद्यालय समय" },
  { value: "पथरिया", label: "विकासखंड" },
  { value: "470666", label: "पिन कोड" },
];

const values = [
  {
    title: "भाषा से जुड़ी शिक्षा",
    description:
      "हिंदी माध्यम के कारण बच्चों को विषयों की समझ अपनी भाषा में मजबूत होती है और सीखना अधिक सहज बनता है।",
  },
  {
    title: "संस्कार के साथ दिनचर्या",
    description:
      "प्रार्थना, अनुशासन, समूह गतिविधियां और दैनिक अभ्यास बच्चों में आत्मविश्वास और जिम्मेदारी विकसित करते हैं।",
  },
  {
    title: "अभिभावक सहयोग",
    description:
      "प्रवेश, समय, कक्षाओं और विद्यालय भ्रमण के लिए कॉल और WhatsApp दोनों से सीधे संपर्क की सुविधा।",
  },
];

const academicJourney = [
  {
    title: "कक्षा 1 से 3",
    description:
      "भाषा, पठन, लिखावट, गणित और बुनियादी समझ पर केंद्रित शुरुआती शिक्षा।",
  },
  {
    title: "कक्षा 4 से 5",
    description:
      "नियमित अभ्यास, पाठ की समझ, लेखन क्षमता और कक्षा अनुशासन के साथ मजबूत आधार।",
  },
  {
    title: "कक्षा 6 से 8",
    description:
      "उच्च प्राथमिक स्तर पर विषय समझ, परीक्षा तैयारी और अगले चरण के लिए आत्मविश्वासपूर्ण तैयारी।",
  },
];

const admissionsSteps = [
  "पहले WhatsApp या फोन पर पूछताछ करें।",
  "विद्यालय आकर परिसर, कक्षाएं और वातावरण देखें।",
  "आवश्यक दस्तावेजों के साथ प्रवेश प्रक्रिया पूरी करें।",
];

const facilities = [
  "अनुभवी शिक्षकगण",
  "प्रार्थना सभा और मूल्य-आधारित वातावरण",
  "साफ-सुथरा परिसर और अनुशासित कक्षाएं",
  "अभिभावकों के लिए आसान संपर्क सुविधा",
];

const galleryMoments = [
  {
    src: assetPath("preyer.jpeg"),
    alt: "विद्यालय की प्रार्थना सभा",
    title: "प्रार्थना और दिन की शुरुआत",
  },
  {
    src: assetPath("students.jpeg"),
    alt: "विद्यालय के छात्र",
    title: "उत्साही विद्यार्थी जीवन",
  },
  {
    src: assetPath("student1.jpeg"),
    alt: "कक्षा गतिविधि में छात्र",
    title: "सीखने का आत्मविश्वास",
  },
  {
    src: assetPath("student2.jpeg"),
    alt: "विद्यालय गतिविधि में छात्र",
    title: "दैनिक सहभागिता",
  },
  {
    src: assetPath("student3.jpeg"),
    alt: "विद्यालय के बच्चों का दृश्य",
    title: "बाल विकास पर ध्यान",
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
    alt: "विद्यालय के शिक्षकों की तस्वीर",
    title: "विद्यालय परिवार",
  },
];

const noticeBoard = [
  {
    src: assetPath("memo1.jpeg"),
    alt: "विद्यालय सूचना पत्र",
    title: "सूचना और संदेश",
  },
  {
    src: assetPath("memo2.jpeg"),
    alt: "विद्यालय का नोटिस",
    title: "अभिभावक हेतु अपडेट",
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

  const defaultMessage = useMemo(
    () =>
      [
        `नमस्ते, मैं ${schoolName} के बारे में जानकारी चाहता/चाहती हूं।`,
        "कृपया प्रवेश प्रक्रिया, उपलब्ध कक्षाएं और विद्यालय समय की जानकारी साझा करें।",
      ].join("\n"),
    []
  );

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

  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">
        सीधे मुख्य सामग्री पर जाएं
      </a>

      <header className="site-header">
        <div className="top-strip">
          <p>हिंदी माध्यम विद्यालय | पथरिया, दमोह</p>
          <div className="top-strip-links">
            <a href={`tel:${displayPhone.replace(/\s+/g, "")}`}>{displayPhone}</a>
            <a
              href={createWhatsAppLink(defaultMessage)}
              target="_blank"
              rel="noreferrer"
            >
              WhatsApp enquiry
            </a>
          </div>
        </div>

        <div className="nav-shell">
          <div className="brand-block">
            <p className="brand-kicker">ज्ञान | संस्कार | अनुशासन</p>
            <h1>{schoolName}</h1>
            <p className="brand-subline">सुहाव, पथरिया, दमोह</p>
          </div>

          <nav aria-label="मुख्य नेविगेशन">
            <a href="#about">परिचय</a>
            <a href="#academics">शैक्षणिक</a>
            <a href="#gallery">विद्यालय जीवन</a>
            <a href="#contact">संपर्क</a>
          </nav>
        </div>
      </header>

      <main id="main-content">
        <section className="hero-section">
          <div className="hero-copy">
            <p className="section-kicker">हिंदी माध्यम शिक्षा का विश्वास</p>
            <h2>
              संस्कार, सरल शिक्षा और विद्यालय जीवन की असली झलक अब आपकी स्क्रीन
              पर।
            </h2>
            <p className="hero-text">
              {schoolName} का यह नया homepage अब विद्यालय की वास्तविक छवि,
              प्रार्थना, विद्यार्थियों, शिक्षकगण और अभिभावक संपर्क को एक ही
              जगह पर लेकर आता है। यहां कक्षा 1 से 8 तक हिंदी माध्यम में अध्ययन
              उपलब्ध है।
            </p>

            <div className="hero-actions">
              <a
                className="primary-button"
                href={createWhatsAppLink(defaultMessage)}
                target="_blank"
                rel="noreferrer"
              >
                WhatsApp पर पूछताछ करें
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
              <img src={assetPath("preyer.jpeg")} alt="विद्यालय की प्रार्थना सभा" />
              <div className="image-overlay">
                <p>प्रार्थना सभा</p>
                <span>दिन की शुरुआत संस्कार और अनुशासन के साथ</span>
              </div>
            </article>

            <div className="hero-image-stack">
              <article className="hero-image-card">
                <img src={assetPath("students.jpeg")} alt="विद्यालय के विद्यार्थी" />
                <div className="image-overlay compact">
                  <p>विद्यार्थी जीवन</p>
                </div>
              </article>
              <article className="hero-image-card">
                <img src={assetPath("teachers.jpeg")} alt="विद्यालय के शिक्षकगण" />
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
            <h2>यह वेबसाइट अब विद्यालय के असली वातावरण और हिंदी माध्यम पहचान को सामने लाती है।</h2>
            <p>
              एक परिवार जब पहली बार स्कूल की वेबसाइट देखता है, तो उसे भवन से
              ज्यादा वातावरण, शिक्षक, दिनचर्या और संपर्क की स्पष्टता चाहिए।
              इसलिए इस नए UI में हमने वास्तविक school images, parent-friendly
              navigation और साफ Hindi-first content को प्राथमिकता दी है।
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
              <h2>हिंदी माध्यम के अनुरूप सीखने का क्रम, बच्चों की उम्र और स्तर के साथ।</h2>
              <p className="section-body">
                विद्यालय में अध्ययन का फोकस भाषा समझ, नियमित अभ्यास, आत्मविश्वास,
                प्रार्थना और अनुशासन के संतुलन पर रखा गया है ताकि बच्चे अपने
                स्तर के अनुसार आगे बढ़ें।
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
            <h2>प्रार्थना, कक्षा, विद्यार्थी और शिक्षकगण की वास्तविक झलकियां।</h2>
            <p>
              आपने जो images जोड़ी हैं, उन्हें अब layout का मुख्य हिस्सा बनाया गया
              है ताकि परिवारों को विद्यालय का वास्तविक माहौल दिखाई दे।
            </p>
          </div>

          <div className="gallery-grid">
            {galleryMoments.map((item) => (
              <article key={item.src} className="gallery-card">
                <img src={item.src} alt={item.alt} />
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
            <h2>विद्यालय परिवार की उपस्थिति अब वेबसाइट की पहचान का हिस्सा है।</h2>
          </div>

          <div className="faculty-layout">
            <div className="faculty-grid">
              {facultyShowcase.map((item) => (
                <article key={item.src} className="faculty-card">
                  <img src={item.src} alt={item.alt} />
                  <div className="faculty-copy">
                    <h3>{item.title}</h3>
                  </div>
                </article>
              ))}
            </div>

            <div className="text-panel">
              <p className="panel-label">हमारी प्राथमिकता</p>
              <h3>छोटे शहर के परिवारों के लिए भरोसा सबसे महत्वपूर्ण है।</h3>
              <p>
                इसलिए UI को इस तरह बदला गया है कि website में वास्तविक school
                photos, faculty presence, Hindi content और सीधे action buttons
                सबसे पहले दिखें।
              </p>
            </div>
          </div>
        </section>

        <section className="content-section notice-section">
          <div className="section-heading">
            <p className="section-kicker">प्रवेश और सूचना</p>
            <h2>अब school notices और अभिभावक संवाद को भी layout में जगह दी गई है।</h2>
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
                  <img src={item.src} alt={item.alt} />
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
              <h2>प्रवेश, समय या विद्यालय भ्रमण के लिए सीधे हमसे जुड़ें।</h2>
              <p>
                यदि आप अपने बच्चे के लिए हिंदी माध्यम विद्यालय खोज रहे हैं, तो
                WhatsApp enquiry सबसे तेज तरीका है। चाहें तो सीधे फोन पर भी बात
                कर सकते हैं।
              </p>
            </div>

            <div className="contact-actions">
              <a
                className="primary-button"
                href={createWhatsAppLink(defaultMessage)}
                target="_blank"
                rel="noreferrer"
              >
                WhatsApp चैट खोलें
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
              placeholder="प्रवेश, कक्षा, समय, विद्यालय भ्रमण"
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
          <a href="#about">परिचय</a>
          <a href="#academics">शैक्षणिक</a>
          <a href="#gallery">विद्यालय जीवन</a>
          <a href="#contact">संपर्क</a>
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
