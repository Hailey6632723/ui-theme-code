import { useContext } from 'react';
import { SettingsProvider, SettingsContext } from './SettingsContext';
import SettingsPanel from './SettingsPanel';
import PreviewCard from './PreviewCard';
import './App.css';

function AppContent() {
  const { theme } = useContext(SettingsContext);

  return (
    <div className={`app ${theme}`}>
      <Header />
      <main>
        <SettingsPanel />
        <PreviewCard />
      </main>
    </div>
  );
}

function Header() {
  const { language } = useContext(SettingsContext);
  
  const title = language === 'th' ? 'ยินดีต้อนรับ' 
: 'Welcome';

  return (
    <header>
      <h1>{title}</h1>
    </header>
  );
}

function App() {
  return (
    <SettingsProvider>
      <AppContent />
    </SettingsProvider>
  );
}

export default App;