import { useState } from "react";
import MainLayout from "./layouts/MainLayout";
import Home from "./pages/Home";
function App() {
  const [darkMode, setDarkMode] = useState(false);
  return (
    <MainLayout darkMode={darkMode} setDarkMode={setDarkMode}>
      <Home darkMode={darkMode} />
    </MainLayout>
  );
}
export default App;
