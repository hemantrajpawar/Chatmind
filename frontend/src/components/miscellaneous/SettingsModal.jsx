import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { ChatState } from "../../Context/ChatProvider";
import "./SettingsModal.css";

const SettingsModal = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isExiting, setIsExiting] = useState(false);
  const { theme, toggleTheme } = ChatState();

  // Mock settings state
  const [settings, setSettings] = useState({
    notifications: true,
    sound: true,
    privacy: "public",
    readReceipts: true,
  });

  const openModal = () => {
    setIsOpen(true);
    setIsExiting(false);
  };

  const closeModal = () => {
    setIsExiting(true);
    setTimeout(() => {
      setIsOpen(false);
      setIsExiting(false);
    }, 300);
  };

  const handleToggle = (key) => {
    setSettings((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") closeModal();
    };
    if (isOpen) document.addEventListener("keydown", handleEsc);
    return () => document.removeEventListener("keydown", handleEsc);
  }, [isOpen]);

  const modalContent = isOpen && (
    <div className={`settings-overlay ${isExiting ? "exit" : ""}`} onClick={closeModal}>
      <div 
        className={`settings-modal ${isExiting ? "exit" : ""}`} 
        onClick={(e) => e.stopPropagation()}
        onMouseDown={(e) => e.stopPropagation()}
      >
        <div className="settings-header">
          <h2>Preferences</h2>
          <button className="settings-close-btn" onClick={closeModal}>✕</button>
        </div>

        <div className="settings-body">
          {/* Appearance Section */}
          <section className="settings-section">
            <h3>Visual Style</h3>
            <div className="settings-item-row" onClick={toggleTheme}>
              <div className="settings-item-info">
                <strong>Dark Universe</strong>
                <span>Toggle the overall theme of ChatMind</span>
              </div>
              <div className={`settings-switch ${theme === "dark" ? "active" : ""}`}>
                <div className="switch-knob" />
              </div>
            </div>
          </section>

          {/* Notifications Section */}
          <section className="settings-section">
            <h3>Alerts & Pings</h3>
            <div className="settings-item-row" onClick={() => handleToggle("notifications")}>
              <div className="settings-item-info">
                <strong>Digital Pings</strong>
                <span>Receive desktop notifications for new messages</span>
              </div>
              <div className={`settings-switch ${settings.notifications ? "active" : ""}`}>
                <div className="switch-knob" />
              </div>
            </div>
            <div className="settings-item-row" onClick={() => handleToggle("sound")}>
              <div className="settings-item-info">
                <strong>Audio Feedback</strong>
                <span>Play a sound when a message arrives</span>
              </div>
              <div className={`settings-switch ${settings.sound ? "active" : ""}`}>
                <div className="switch-knob" />
              </div>
            </div>
          </section>

          {/* Privacy Section */}
          <section className="settings-section">
            <h3>Privacy & Cloak</h3>
            <div className="settings-item-row" onClick={() => handleToggle("readReceipts")}>
              <div className="settings-item-info">
                <strong>Glimpse Insights</strong>
                <span>Let others know when you've read their messages</span>
              </div>
              <div className={`settings-switch ${settings.readReceipts ? "active" : ""}`}>
                <div className="switch-knob" />
              </div>
            </div>
          </section>

          {/* Help & About */}
          <section className="settings-footer">
            <div className="footer-version">ChatMind v2.4.0 High-End</div>
            <div className="footer-links">
              <span>Security Center</span>
              <span>•</span>
              <span>Legal Codex</span>
            </div>
          </section>
        </div>
      </div>
    </div>
  );

  return (
    <>
      <span onClick={openModal}>{children}</span>
      {isOpen && createPortal(modalContent, document.body)}
    </>
  );
};

export default SettingsModal;
