import React from "react";
import gymImage from "./gym.png";
import img1 from "./gym1.jpeg";
import img2 from "./gym2.jpeg";
import img3 from "./gym3.jpeg";

function App() {
  return (
    <div style={{ fontFamily: "Arial", background: "#0f172a", color: "white" }}>

      {/* Navbar */}
      <nav style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap",
        padding: "10px 20px",
        background: "#020617",
        position: "sticky",
        top: 0,
        zIndex: 1000
      }}>
        <h2 style={{ margin: "5px 0" }}>Power Gym</h2>

        <div>
          <a href="#home" style={linkStyle}>Home</a>
          <a href="#services" style={linkStyle}>Services</a>
          <a href="#contact" style={linkStyle}>Contact</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home"
        style={{
          textAlign: "center",
          backgroundImage: `url(${gymImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          minHeight: "70vh",
          padding: "60px 20px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center"
        }}
      >
        <div style={{ background: "rgba(0,0,0,0.6)", padding: "30px", borderRadius: "10px" }}>
          <h1 style={{ fontSize: "clamp(24px, 5vw, 40px)" }}>
            Transform Your Body 💪
          </h1>
          <p>Join the best gym in your area</p>

          <a
            href="https://wa.me/919996860411?text=Hi%20I%20want%20to%20join%20your%20gym"
            style={buttonStyle}
            onMouseOver={(e) => {
              e.target.style.background = "#16a34a";
              e.target.style.transform = "scale(1.1)";
            }}
            onMouseOut={(e) => {
              e.target.style.background = "black";
              e.target.style.transform = "scale(1)";
            }}
          >
            Join Now on WhatsApp
          </a>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" style={{ padding: "40px 20px", textAlign: "center" }}>
        <h2>Our Services</h2>

        <div style={{
          display: "flex",
          justifyContent: "center",
          flexWrap: "wrap",
          gap: "20px",
          marginTop: "20px"
        }}>

          <div style={cardStyle}>
            <img src={img1} alt="training" style={imgStyle} />
            <h3>Personal Training</h3>
            <p>Get 1-on-1 coaching</p>
          </div>

          <div style={cardStyle}>
            <img src={img2} alt="weight" style={imgStyle} />
            <h3>Weight Loss</h3>
            <p>Lose fat fast</p>
          </div>

          <div style={cardStyle}>
            <img src={img3} alt="muscle" style={imgStyle} />
            <h3>Muscle Gain</h3>
            <p>Build strong body</p>
          </div>

        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" style={{ padding: "40px 20px", textAlign: "center" }}>
        <h2>Contact Us</h2>

        <p>📍 Location: Rewari, Haryana</p>
        <p>📞 Phone: +91 9996860411</p>
        <p>📧 Email: gym@email.com</p>

        <a
          href="https://wa.me/919996860411?text=Hi%20I%20am%20interested%20in%20joining%20your%20gym"
          style={{
            display: "inline-block",
            marginTop: "15px",
            background: "#16a34a",
            padding: "12px 25px",
            color: "white",
            borderRadius: "5px",
            textDecoration: "none"
          }}
        >
          Chat on WhatsApp
        </a>
      </section>

      {/* Footer */}
      <footer style={{ textAlign: "center", padding: "20px", background: "#020617" }}>
        <p>© 2026 Power Gym</p>
      </footer>

    </div>
  );
}

/* Styles */
const linkStyle = {
  margin: "10px",
  color: "white",
  textDecoration: "none"
};

const buttonStyle = {
  background: "black",
  padding: "12px 25px",
  color: "white",
  borderRadius: "5px",
  textDecoration: "none",
  display: "inline-block",
  marginTop: "15px",
  transition: "0.3s"
};

const imgStyle = {
  width: "100%",
  borderRadius: "10px",
  marginBottom: "10px"
};

const cardStyle = {
  background: "#1e293b",
  padding: "20px",
  width: "100%",
  maxWidth: "300px",
  borderRadius: "10px",
  transition: "0.3s"
};

export default App;