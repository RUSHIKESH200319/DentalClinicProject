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
        <a href="/">Home</a>
        <a href="/about">About</a>
        <a href="/services">Services</a>
        <a href="/doctors">Doctors</a>
        <a href="/contact">Contact</a>
      </div>
    </nav>
  );
}

export default Navbar;