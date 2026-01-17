// src/components/Header.jsx
import { useSettings } from '../context/SettingsContext';

const translations = {
  en: "Welcome",
  th: "ยินดีต้อนรับ"
};

function Header() {
  const { language } = useSettings();

  return (
    <header className="header">
      <h1>{translations[language]}</h1>
    </header>
  );
}

export default Header;