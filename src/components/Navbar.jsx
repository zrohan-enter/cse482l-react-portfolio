function Navbar({ darkMode, setDarkMode }) {
  return (
    <nav className="navbar">
      <div className="brand">
        <span className="brandBox">ZT</span>
        <h2>Zawed Bin Tariq</h2>
      </div>
      <div className="navLinks">
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#projects">Projects</a>
        <a href="#skills">Skills</a>
        <a href="#education">Education</a>
        <a href="#contact">Contact</a>
      </div>
      <button className="smallBtn" onClick={() => setDarkMode(!darkMode)}>
        {darkMode ? "Light" : "Dark"}
      </button>
    </nav>
  );
}
export default Navbar;
