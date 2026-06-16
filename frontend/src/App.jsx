import axios from "axios";
import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";

function App() {
    const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    problem: "",
  });

    const [bookingMessage, setBookingMessage] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const response = await axios.post(
        "/api/book-appointment",
        formData
      );

      setBookingMessage("Your appointment is booked");
      setFormData({ name: "", email: "", phone: "", date: "", problem: "" });
      setTimeout(() => setBookingMessage(""), 4000);
      setIsSubmitting(false);

    } catch (error) {
      setBookingMessage("Failed to book appointment. Try again.");
      setTimeout(() => setBookingMessage(""), 4000);
      setIsSubmitting(false);
    }
  };

  useEffect(() => {
    const els = document.querySelectorAll('.reveal');
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            // once visible, unobserve for performance
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);
  return (
    <div style={{ scrollBehavior: "smooth" }}>
      <Navbar />

      <div
        style={{
          position: "fixed",
          top: 20,
          left: "50%",
          transform: `translate(-50%, ${bookingMessage ? "0" : "-20px"})`,
          opacity: bookingMessage ? 1 : 0,
          transition: "all 260ms ease",
          backgroundColor: "#059669",
          color: "white",
          padding: "12px 20px",
          borderRadius: 8,
          boxShadow: "0 6px 20px rgba(0,0,0,0.12)",
          zIndex: 1200,
          pointerEvents: bookingMessage ? "auto" : "none",
        }}
      >
        {bookingMessage}
      </div>

      <div id="home" className="section reveal" style={{height: "90vh", backgroundColor: "#ecfeff", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center"}}>
        <h1
          style={{
            fontSize: "60px",
            color: "#0f172a",
          }}
        >
          Your Smile, Our Priority
        </h1>

        <p
          style={{
            marginTop: "20px",
            fontSize: "22px",
            color: "#475569",
          }}
        >
          Modern Dental Care for a Healthy Smile
        </p>

        <button className="luxury-btn" style={{ marginTop: "30px" }}>Book Appointment</button>
      </div>

      {/* About Section */}
      <div id="about" className="section reveal" style={{padding: "80px 20px", backgroundColor: "#f8fafc", textAlign: "center"}}>
        <h2
          style={{
            fontSize: "40px",
            marginBottom: "30px",
            color: "#0f172a",
          }}
        >
          About SmileCare
        </h2>

        <p
          style={{
            maxWidth: "800px",
            margin: "auto",
            fontSize: "20px",
            color: "#475569",
            lineHeight: "1.8",
          }}
        >
          SmileCare Dental Clinic delivers advanced, compassionate dental care
          with a focus on comfort, hygiene, and modern treatments. Our team of
          specialists is dedicated to helping you maintain a healthy, beautiful
          smile.
        </p>
      </div>

            {/* Services Section */}

      <div id="services" className="section reveal" style={{padding: "80px 20px", backgroundColor: "white", textAlign: "center"}}>
        <h2 style={{ fontSize: "40px", marginBottom: "50px", color: "#0f172a" }}>Our Services</h2>
        <div style={{ display: "flex", justifyContent: "center", gap: "30px", flexWrap: "wrap" }}>
          <div className="card" style={{ width: "300px", padding: "30px", borderRadius: "20px" }}>
            <h3 style={{ fontSize: "28px" }}>Teeth Whitening</h3>
            <p style={{ marginTop: "20px", color: "#475569" }}>Professional whitening treatment for a brighter smile.</p>
          </div>

          <div className="card" style={{ width: "300px", padding: "30px", borderRadius: "20px" }}>
            <h3 style={{ fontSize: "28px" }}>Dental Implants</h3>
            <p style={{ marginTop: "20px", color: "#475569" }}>Advanced implant solutions with modern technology.</p>
          </div>

          <div className="card" style={{ width: "300px", padding: "30px", borderRadius: "20px" }}>
            <h3 style={{ fontSize: "28px" }}>Root Canal</h3>
            <p style={{ marginTop: "20px", color: "#475569" }}>Pain-free root canal treatment by experts.</p>
          </div>
        </div>
      </div>

      <div id="doctors" className="section reveal" style={{ padding: "80px 20px", backgroundColor: "#f8fafc", textAlign: "center" }}>
        <h2 style={{ fontSize: "40px", marginBottom: "50px", color: "#0f172a" }}>Meet Our Doctors</h2>
        <div style={{ display: "flex", justifyContent: "center", gap: "30px", flexWrap: "wrap" }}>
          <div className="card" style={{ width: "280px", padding: "20px", borderRadius: "20px" }}>
            <img src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d" alt="Doctor" style={{ width: "100%", height: "300px", objectFit: "cover", borderRadius: "15px" }} />
            <h3 style={{ marginTop: "20px", fontSize: "28px" }}>Dr. Sarah Johnson</h3>
            <p style={{ color: "#475569", marginTop: "10px" }}>Orthodontist Specialist</p>
          </div>

          <div className="card" style={{ width: "280px", padding: "20px", borderRadius: "20px" }}>
            <img src="https://images.unsplash.com/photo-1594824476967-48c8b964273f" alt="Doctor" style={{ width: "100%", height: "300px", objectFit: "cover", borderRadius: "15px" }} />
            <h3 style={{ marginTop: "20px", fontSize: "28px" }}>Dr. Michael Lee</h3>
            <p style={{ color: "#475569", marginTop: "10px" }}>Dental Implant Expert</p>
          </div>
        </div>
      </div>
            {/* Testimonials Section */}

      <div className="section reveal" style={{padding: "80px 20px", backgroundColor: "white", textAlign: "center"}}>
        <h2
          style={{
            fontSize: "40px",
            marginBottom: "50px",
            color: "#0f172a",
          }}
        >
          What Our Patients Say
        </h2>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "30px",
            flexWrap: "wrap",
          }}
        >

          {/* Testimonial 1 */}

          <div
            style={{
              width: "320px",
              backgroundColor: "#ecfeff",
              padding: "30px",
              borderRadius: "20px",
            }}
            className="card"
          >
            <p style={{ color: "#475569", fontSize: "18px" }}>
              “Amazing experience! The doctors were very professional and caring.”
            </p>

            <h4 style={{ marginTop: "20px" }}>
              - Priya Sharma
            </h4>
          </div>

          {/* Testimonial 2 */}

          <div
            style={{
              width: "320px",
              backgroundColor: "#ecfeff",
              padding: "30px",
              borderRadius: "20px",
            }}
            className="card"
          >
            <p style={{ color: "#475569", fontSize: "18px" }}>
              “Best dental clinic I’ve visited. Very modern and hygienic.”
            </p>

            <h4 style={{ marginTop: "20px" }}>
              - Rahul Verma
            </h4>
          </div>

          {/* Testimonial 3 */}

          <div
            style={{
              width: "320px",
              backgroundColor: "#ecfeff",
              padding: "30px",
              borderRadius: "20px",
            }}
            className="card"
          >
            <p style={{ color: "#475569", fontSize: "18px" }}>
              “Pain-free treatment and friendly staff. Highly recommended.”
            </p>

            <h4 style={{ marginTop: "20px" }}>
              - Sneha Patel
            </h4>
          </div>

        </div>
      </div>
            {/* Footer Section */}

      <footer id="contact" className="reveal" style={{backgroundColor: "#0f172a", color: "white", padding: "50px 20px", textAlign: "center"}}>
        <h2 style={{ fontSize: "35px" }}>
          SmileCare Dental Clinic
        </h2>

        <p style={{ marginTop: "20px", color: "#cbd5e1" }}>
          Providing advanced dental care with modern technology and expert doctors.
        </p>

        <div
          style={{
            marginTop: "30px",
            display: "flex",
            justifyContent: "center",
            gap: "30px",
            flexWrap: "wrap",
          }}
        >
          <p>Email: smilecare@gmail.com</p>
          <p>Phone: +91 9876543210</p>
          <p>Location: Nagpur, India</p>
        </div>

        <p
          style={{
            marginTop: "30px",
            color: "#94a3b8",
          }}
        >
          © 2026 SmileCare Dental Clinic. All Rights Reserved.
        </p>
              {/* Appointment Section */}

      <div className="section reveal" style={{padding: "80px 20px", backgroundColor: "#ecfeff", textAlign: "center"}}>
        <h2
          style={{
            fontSize: "40px",
            marginBottom: "40px",
            color: "#0f172a",
          }}
        >
          Book an Appointment
        </h2>

        <form
  onSubmit={handleSubmit}
  style={{
            maxWidth: "600px",
            margin: "auto",
            display: "flex",
            flexDirection: "column",
            gap: "20px",
          }}
        >

         <input
  type="text"
  name="name"
  value={formData.name}
  onChange={handleChange}
  placeholder="Full Name"
  style={{
    padding: "15px",
    borderRadius: "10px",
    border: "1px solid #cbd5e1",
  }}
/>

          <input
  type="email"
  name="email"
  value={formData.email}
  onChange={handleChange}
  placeholder="Email Address"
  style={{
    padding: "15px",
    borderRadius: "10px",
    border: "1px solid #cbd5e1",
  }}
/>

          <input
  type="tel"
  name="phone"
  value={formData.phone}
  onChange={handleChange}
  placeholder="Phone Number"
  style={{
    padding: "15px",
    borderRadius: "10px",
    border: "1px solid #cbd5e1",
  }}
/>

         <input
  type="date"
  name="date"
  value={formData.date}
  onChange={handleChange}
  style={{
    padding: "15px",
    borderRadius: "10px",
    border: "1px solid #cbd5e1",
  }}
/>

          <textarea
  name="problem"
  value={formData.problem}
  onChange={handleChange}
  placeholder="Describe Your Problem"
  rows="5"
  style={{
    padding: "15px",
    borderRadius: "10px",
    border: "1px solid #cbd5e1",
  }}
></textarea>

          <button type="submit" disabled={isSubmitting} className="luxury-btn" style={{ cursor: isSubmitting ? 'not-allowed' : 'pointer', opacity: isSubmitting ? 0.8 : 1 }}>
            {isSubmitting ? "Booking..." : "Book Appointment"}
          </button>

        </form>
      </div>
      </footer>
    </div>
  );
}

export default App;