
import { useContext } from 'react';
import { SettingsContext } from './SettingsContext';

export default function PreviewCard() {
  const { theme, language } = useContext(SettingsContext);

  const message = language === 'th'
    ? 'นี่คือหน้าตัวอย่างการตั้งค่า'
    : 'This is your preference preview';

  return (
    <div className="preview-card">
      <h3>{language === 'th' ? 'ตัวอย่าง' : 'Preview'}</h3>
      <div className="preview-info">
        <p><strong>Theme:</strong> {theme.charAt(0).toUpperCase() + theme.slice(1)}</p>
        <p><strong>Language:</strong> {language.toUpperCase()}</p>
        <p className="sample-text">{message}</p>
      </div>
    </div>
  );
}