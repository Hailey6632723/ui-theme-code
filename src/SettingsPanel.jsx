import { useContext } from 'react';
import { SettingsContext } from './SettingsContext';

export default function SettingsPanel() {
  const { theme, language, setTheme, setLanguage, resetSettings } = useContext(SettingsContext);

  return (
    <section className="settings-panel">
      <h2>{language === 'th' ? 'การตั้งค่า' : 'Settings'}</h2>

      <div className="setting-group">
        <label>{language === 'th' ? 'ธีม' : 'Theme'}</label>
        <div className="button-group">
          <button 
            className={theme === 'light' ? 'active' : ''}
            onClick={() => setTheme('light')}
          >
            Light
          </button>
          <button 
            className={theme === 'dark' ? 'active' : ''}
            onClick={() => setTheme('dark')}
          >
            Dark
          </button>
        </div>
      </div>

      <div className="setting-group">
        <label>{language === 'th' ? 'ภาษา' : 'Language'}</label>
        <div className="button-group">
          <button 
            className={language === 'en' ? 'active' : ''}
            onClick={() => setLanguage('en')}
          >
            English
          </button>
          <button 
            className={language === 'th' ? 'active' : ''}
            onClick={() => setLanguage('th')}
          >
            ไทย
          </button>
        </div>
      </div>

      <button className="reset-btn" onClick={resetSettings}>
        {language === 'th' ? 'รีเซ็ตการตั้งค่า' : 'Reset to Defaults'}
      </button>
    </section>
  );
}