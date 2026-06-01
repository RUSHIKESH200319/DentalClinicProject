function Home() {
  return (
    <div
      style={{
        height: "90vh",
        backgroundColor: "#ecfeff",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column"
      }}
    >
      <h1 style={{
        fontSize: "60px",
        color: "#0f172a"
      }}>
        Your Smile, Our Priority
      </h1>

      <p style={{
        marginTop: "20px",
        fontSize: "20px",
        color: "#475569"
      }}>
        Modern Dental Care for a Healthier Smile
      </p>

      <button style={{
        marginTop: "30px",
        padding: "15px 30px",
        border: "none",
        backgroundColor: "#06b6d4",
        color: "white",
        borderRadius: "10px",
        cursor: "pointer"
      }}>
        Book Appointment
      </button>
    </div>
  );
}

export default Home;