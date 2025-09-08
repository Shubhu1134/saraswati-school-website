import React, { useState } from "react";

const SchoolWebsite = () => {
  const [activeSection, setActiveSection] = useState("home");

  // Header Component
  const Header = () => {
    return (
      <header
        style={{
          background: "#2c3e50",
          color: "white",
          padding: "1rem 0",
          position: "fixed",
          width: "100%",
          top: 0,
          zIndex: 1000,
          boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
        }}
      >
        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            padding: "0 20px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
          }}
        >
          <div>
            <h1
              style={{ fontSize: "1.8rem", marginBottom: "0.2rem", margin: 0 }}
            >
              सरस्वती शिशु मंदिर सुहावे
            </h1>
            <p style={{ fontSize: "0.9rem", color: "#bdc3c7", margin: 0 }}>
              पथरिया | ज्ञान का केंद्र
            </p>
          </div>
          <nav>
            <ul
              style={{
                display: "flex",
                listStyle: "none",
                gap: "2rem",
                margin: 0,
                padding: 0,
                flexWrap: "wrap",
              }}
            >
              {[
                { id: "home", label: "मुख्य पृष्ठ" },
                { id: "about", label: "हमारे बारे में" },
                { id: "academics", label: "शैक्षणिक" },
                { id: "contact", label: "संपर्क" },
              ].map((item) => (
                <li key={item.id}>
                  <a
                    href="#"
                    onClick={(e) => {
                      e.preventDefault();
                      setActiveSection(item.id);
                    }}
                    style={{
                      color: activeSection === item.id ? "#3498db" : "white",
                      textDecoration: "none",
                      fontWeight: "500",
                      transition: "color 0.3s ease",
                    }}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>
    );
  };

  // Hero Section
  const Hero = () => (
    <section
      style={{
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        color: "white",
        textAlign: "center",
        padding: "150px 20px 100px",
        marginTop: "80px",
      }}
    >
      <div>
        <h2
          style={{
            fontSize: "2.5rem",
            marginBottom: "1rem",
            fontWeight: "600",
          }}
        >
          सरस्वती शिशु मंदिर सुहावे में आपका स्वागत है
        </h2>
        <p style={{ fontSize: "1.3rem", marginBottom: "2rem", opacity: 0.9 }}>
          संस्कार और शिक्षा का संगम | पथरिया
        </p>
        <button
          style={{
            background: "#e74c3c",
            color: "white",
            padding: "15px 30px",
            fontSize: "1.1rem",
            border: "none",
            borderRadius: "50px",
            cursor: "pointer",
            fontWeight: "600",
            transition: "all 0.3s ease",
          }}
          onMouseOver={(e) => (e.target.style.background = "#c0392b")}
          onMouseOut={(e) => (e.target.style.background = "#e74c3c")}
        >
          और जानें
        </button>
      </div>
    </section>
  );

  // About Section
  const About = () => (
    <section style={{ padding: "80px 20px", background: "#f8f9fa" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <h2
          style={{
            textAlign: "center",
            fontSize: "2.5rem",
            marginBottom: "3rem",
            color: "#2c3e50",
          }}
        >
          हमारे विद्यालय के बारे में
        </h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: window.innerWidth > 768 ? "2fr 1fr" : "1fr",
            gap: "4rem",
            alignItems: "center",
          }}
        >
          <div>
            <p
              style={{
                fontSize: "1.1rem",
                marginBottom: "2rem",
                color: "#555",
                lineHeight: "1.8",
              }}
            >
              सरस्वती शिशु मंदिर सुहावे, पथरिया की स्थापना 1985 में हुई थी।
              हमारा विद्यालय भारतीय संस्कृति और आधुनिक शिक्षा के मिश्रण से
              बच्चों का सर्वांगीण विकास करता है। यहाँ विद्यार्थी न केवल शिक्षा
              प्राप्त करते हैं बल्कि संस्कारवान नागरिक भी बनते हैं।
            </p>
            <ul style={{ listStyle: "none", padding: 0 }}>
              {[
                "✓ अनुभवी और समर्पित शिक्षकगण",
                "✓ आधुनिक सुविधाएं और तकनीक",
                "✓ संस्कार आधारित शिक्षा",
                "✓ व्यक्तित्व विकास पर केंद्रित",
              ].map((item, index) => (
                <li
                  key={index}
                  style={{
                    padding: "0.5rem 0",
                    fontSize: "1.1rem",
                    color: "#27ae60",
                    fontWeight: "500",
                  }}
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div style={{ display: "grid", gap: "2rem" }}>
            {[
              { number: "500+", label: "विद्यार्थी" },
              { number: "30+", label: "शिक्षकगण" },
              { number: "35+", label: "वर्षों का अनुभव" },
            ].map((stat, index) => (
              <div
                key={index}
                style={{
                  textAlign: "center",
                  padding: "2rem",
                  background: "white",
                  borderRadius: "10px",
                  boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
                }}
              >
                <h3
                  style={{
                    fontSize: "2.5rem",
                    color: "#3498db",
                    marginBottom: "0.5rem",
                  }}
                >
                  {stat.number}
                </h3>
                <p
                  style={{
                    fontSize: "1.1rem",
                    color: "#666",
                    fontWeight: "500",
                  }}
                >
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );

  // Academics Section
  const Academics = () => {
    const programs = [
      {
        title: "प्राथमिक शिक्षा",
        description: "कक्षा 1-5 तक बुनियादी शिक्षा और संस्कार",
        features: [
          "खेल-खेल में सीखना",
          "रचनात्मक गतिविधियां",
          "चरित्र निर्माण",
        ],
      },
      {
        title: "माध्यमिक शिक्षा",
        description: "कक्षा 6-10 तक बोर्ड परीक्षा की तैयारी",
        features: ["CBSE पाठ्यक्रम", "विज्ञान प्रयोगशाला", "कंप्यूटर शिक्षा"],
      },
      {
        title: "उच्च माध्यमिक",
        description: "कक्षा 11-12 विज्ञान, वाणिज्य और कला संकाय",
        features: ["करियर मार्गदर्शन", "कॉलेज की तैयारी", "कौशल विकास"],
      },
    ];

    return (
      <section style={{ padding: "80px 20px", background: "white" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <h2
            style={{
              textAlign: "center",
              fontSize: "2.5rem",
              marginBottom: "3rem",
              color: "#2c3e50",
            }}
          >
            शैक्षणिक कार्यक्रम
          </h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                window.innerWidth > 768
                  ? "repeat(auto-fit, minmax(350px, 1fr))"
                  : "1fr",
              gap: "2rem",
            }}
          >
            {programs.map((program, index) => (
              <div
                key={index}
                style={{
                  background: "#f8f9fa",
                  padding: "2rem",
                  borderRadius: "10px",
                  borderLeft: "5px solid #3498db",
                  transition: "transform 0.3s ease",
                  cursor: "pointer",
                }}
                onMouseOver={(e) =>
                  (e.currentTarget.style.transform = "translateY(-5px)")
                }
                onMouseOut={(e) =>
                  (e.currentTarget.style.transform = "translateY(0)")
                }
              >
                <h3
                  style={{
                    color: "#2c3e50",
                    marginBottom: "1rem",
                    fontSize: "1.5rem",
                  }}
                >
                  {program.title}
                </h3>
                <p
                  style={{
                    color: "#666",
                    marginBottom: "1.5rem",
                    lineHeight: "1.6",
                  }}
                >
                  {program.description}
                </p>
                <ul style={{ listStyle: "none", padding: 0 }}>
                  {program.features.map((feature, i) => (
                    <li
                      key={i}
                      style={{
                        padding: "0.3rem 0",
                        color: "#555",
                        position: "relative",
                        paddingLeft: "1.5rem",
                      }}
                    >
                      <span
                        style={{
                          position: "absolute",
                          left: 0,
                          color: "#3498db",
                          fontWeight: "bold",
                        }}
                      >
                        •
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  };

  // Contact Section
  const Contact = () => (
    <section style={{ padding: "80px 20px", background: "#f8f9fa" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <h2
          style={{
            textAlign: "center",
            fontSize: "2.5rem",
            marginBottom: "3rem",
            color: "#2c3e50",
          }}
        >
          संपर्क करें
        </h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: window.innerWidth > 768 ? "1fr 1fr" : "1fr",
            gap: "4rem",
          }}
        >
          <div style={{ display: "grid", gap: "2rem" }}>
            {[
              {
                title: "पता",
                content: "सरस्वती शिशु मंदिर सुहावे\nपथरिया, मध्य प्रदेश",
              },
              { title: "फोन", content: "+91 95750 32969" },
              { title: "ईमेल", content: "shubhu1134@gmail.com" },
              {
                title: "कार्यालय समय",
                content: "सोमवार - शुक्रवार: सुबह 8:00 - शाम 4:00",
              },
            ].map((item, index) => (
              <div key={index}>
                <h4
                  style={{
                    color: "#2c3e50",
                    marginBottom: "0.5rem",
                    fontSize: "1.2rem",
                  }}
                >
                  {item.title}
                </h4>
                <p
                  style={{
                    color: "#666",
                    lineHeight: "1.6",
                    whiteSpace: "pre-line",
                  }}
                >
                  {item.content}
                </p>
              </div>
            ))}
          </div>
          <div
            style={{
              background: "white",
              padding: "2rem",
              borderRadius: "10px",
              boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
            }}
          >
            <h4
              style={{
                color: "#2c3e50",
                marginBottom: "1.5rem",
                fontSize: "1.3rem",
              }}
            >
              हमें संदेश भेजें
            </h4>
            <div
              style={{ display: "flex", flexDirection: "column", gap: "1rem" }}
            >
              <input
                type="text"
                placeholder="आपका नाम"
                style={{
                  padding: "1rem",
                  border: "2px solid #e0e0e0",
                  borderRadius: "5px",
                  fontSize: "1rem",
                }}
              />
              <input
                type="email"
                placeholder="आपका ईमेल"
                style={{
                  padding: "1rem",
                  border: "2px solid #e0e0e0",
                  borderRadius: "5px",
                  fontSize: "1rem",
                }}
              />
              <input
                type="text"
                placeholder="विषय"
                style={{
                  padding: "1rem",
                  border: "2px solid #e0e0e0",
                  borderRadius: "5px",
                  fontSize: "1rem",
                }}
              />
              <textarea
                placeholder="आपका संदेश"
                rows="5"
                style={{
                  padding: "1rem",
                  border: "2px solid #e0e0e0",
                  borderRadius: "5px",
                  fontSize: "1rem",
                  fontFamily: "inherit",
                  resize: "vertical",
                }}
              ></textarea>
              <button
                style={{
                  background: "#3498db",
                  color: "white",
                  padding: "1rem 2rem",
                  border: "none",
                  borderRadius: "5px",
                  cursor: "pointer",
                  fontSize: "1rem",
                  fontWeight: "600",
                  transition: "background 0.3s ease",
                }}
                onMouseOver={(e) => (e.target.style.background = "#2980b9")}
                onMouseOut={(e) => (e.target.style.background = "#3498db")}
              >
                संदेश भेजें
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );

  // Footer
  const Footer = () => (
    <footer
      style={{
        background: "#2c3e50",
        color: "white",
        padding: "3rem 20px 1rem",
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              window.innerWidth > 768
                ? "repeat(auto-fit, minmax(250px, 1fr))"
                : "1fr",
            gap: "2rem",
            marginBottom: "2rem",
          }}
        >
          <div>
            <h4 style={{ marginBottom: "1rem", color: "#3498db" }}>
              सरस्वती शिशु मंदिर सुहावे
            </h4>
            <p>
              शिक्षा और संस्कार के लिए प्रतिबद्ध। पथरिया की गौरवशाली परंपरा।
            </p>
          </div>
          <div>
            <h4 style={{ marginBottom: "1rem", color: "#3498db" }}>
              त्वरित लिंक
            </h4>
            <ul style={{ listStyle: "none", padding: 0 }}>
              {[
                { id: "home", label: "मुख्य पृष्ठ" },
                { id: "about", label: "हमारे बारे में" },
                { id: "academics", label: "शैक्षणिक" },
                { id: "contact", label: "संपर्क" },
              ].map((item) => (
                <li key={item.id} style={{ padding: "0.3rem 0" }}>
                  <a
                    href="#"
                    onClick={(e) => {
                      e.preventDefault();
                      setActiveSection(item.id);
                    }}
                    style={{
                      color: "#bdc3c7",
                      textDecoration: "none",
                      transition: "color 0.3s ease",
                    }}
                    onMouseOver={(e) => (e.target.style.color = "white")}
                    onMouseOut={(e) => (e.target.style.color = "#bdc3c7")}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 style={{ marginBottom: "1rem", color: "#3498db" }}>
              संपर्क जानकारी
            </h4>
            <p style={{ marginBottom: "0.5rem" }}>📞 +91 95750 32969</p>
            <p style={{ marginBottom: "0.5rem" }}>✉️ shubhu1134@gmail.com</p>
            <p>📍 पथरिया, मध्य प्रदेश</p>
          </div>
        </div>
        <div
          style={{
            textAlign: "center",
            paddingTop: "2rem",
            borderTop: "1px solid #34495e",
            color: "#bdc3c7",
          }}
        >
          <p>
            &copy; 2024 सरस्वती शिशु मंदिर सुहावे, पथरिया। सभी अधिकार सुरक्षित।
          </p>
        </div>
      </div>
    </footer>
  );

  return (
    <div
      style={{
        fontFamily: "system-ui, -apple-system, sans-serif",
        lineHeight: "1.6",
        color: "#333",
        margin: 0,
        padding: 0,
      }}
    >
      <Header />
      {activeSection === "home" && <Hero />}
      {activeSection === "about" && <About />}
      {activeSection === "academics" && <Academics />}
      {activeSection === "contact" && <Contact />}
      <Footer />
    </div>
  );
};

export default SchoolWebsite;
