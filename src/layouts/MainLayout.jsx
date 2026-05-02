import Navbar from "../components/Navbar";
function MainLayout({ children, darkMode, setDarkMode }) {
  return (
    <div className={darkMode ? "app dark" : "app light"}>
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
      <main>{children}</main>
    </div>
  );
}
export default MainLayout;
