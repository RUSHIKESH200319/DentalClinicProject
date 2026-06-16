function Navbar() {
  return (
    <nav
      style={{
        backgroundColor: "#06b6d4",
        padding: "20px",
        color: "white",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <h1 style={{ fontSize: "28px" }}>
        SmileCare
      </h1>

      <div style={{ display: "flex", gap: "20px" }}>
        <a href="#home" style={{ color: "white", textDecoration: "none" }}>Home</a>
        <a href="#about" style={{ color: "white", textDecoration: "none" }}>About</a>
        <a href="#services" style={{ color: "white", textDecoration: "none" }}>Services</a>
        <a href="#doctors" style={{ color: "white", textDecoration: "none" }}>Doctors</a>
        <a href="#contact" style={{ color: "white", textDecoration: "none" }}>Contact</a>
      </div>
    </nav>
  );
}

export default Navbar;