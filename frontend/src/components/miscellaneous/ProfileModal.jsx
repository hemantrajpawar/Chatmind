import { useEffect, useState, useRef } from "react";
import { createPortal } from "react-dom";
import axios from "axios";
import { ChatState } from "../../Context/ChatProvider";
import { formatDateTimeIST } from "../../config/ChatLogics";
import "./ProfileModal.css";

const ProfileModal = ({ user, children }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isExiting, setIsExiting] = useState(false);
  const [loading, setLoading] = useState(false);
  const { user: loggedUser, setUser } = ChatState();
  const fileInputRef = useRef(null);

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

  const isCurrentUser = loggedUser && user && loggedUser._id === user._id;

  const handleAvatarClick = () => {
    if (isCurrentUser) {
      fileInputRef.current.click();
    }
  };

  const handleImageChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async () => {
      if (reader.readyState === 2) {
        try {
          setLoading(true);
          const { data } = await axios.put("/api/user/update", {
            pic: reader.result,
          });

          const updatedUser = { ...loggedUser, pic: data.pic };
          localStorage.setItem("userInfo", JSON.stringify(updatedUser));
          setUser(updatedUser);
        } catch (err) {
          console.error("Failed to update profile picture");
        } finally {
          setLoading(false);
        }
      }
    };
    reader.readAsDataURL(file);
  };

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") closeModal();
    };
    if (isOpen) document.addEventListener("keydown", handleEsc);
    return () => document.removeEventListener("keydown", handleEsc);
  }, [isOpen]);

  if (!user) return null;

  const modalContent = isOpen && (
    <div className={`profile-overlay ${isExiting ? "exit" : ""}`} onClick={closeModal}>
      <div 
        className={`profile-modal ${isExiting ? "exit" : ""}`} 
        onClick={(e) => e.stopPropagation()}
        onMouseDown={(e) => e.stopPropagation()}
      >
        {/* Full-bleed Banner */}
        <div className="profile-banner">
          <button className="profile-close-btn" onClick={closeModal}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <div className="profile-body">
          {/* Centered Avatar Wrapper */}
          <div 
            className={`profile-avatar-wrapper ${isCurrentUser ? "editable" : ""}`}
            onClick={handleAvatarClick}
          >
            <img
              src={isCurrentUser ? loggedUser.pic : user.pic}
              alt={user.name}
              className="profile-image-full"
            />
            {isCurrentUser && (
              <div className="avatar-edit-overlay-large">
                {loading ? (
                  <span className="spinning">⋯</span>
                ) : (
                  <>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                      <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                    </svg>
                    <span>Update Photo</span>
                  </>
                )}
              </div>
            )}
            <input
              type="file"
              hidden
              ref={fileInputRef}
              accept="image/*"
              onChange={handleImageChange}
            />
          </div>

          {/* Identity Section */}
          <div className="profile-identity">
            <h2 className="profile-display-name">{user.name}</h2>
            <p className="profile-display-email">{user.email}</p>
          </div>

          {/* Stats Grid */}
          <div className="profile-identity-stats">
            <div className="identity-stat-item">
              <span className="is-label">Security ID</span>
              <span className="is-value">#{user._id?.toString().substring(0, 10).toUpperCase()}</span>
            </div>
            <div className="identity-stat-item">
              <span className="is-label">Registry Date</span>
              <span className="is-value">{formatDateTimeIST(user.createdAt).split(',')[0]}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {children ? (
        <span onClick={openModal}>{children}</span>
      ) : (
        <button className="profile-open-btn" onClick={openModal}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
            <circle cx="12" cy="12" r="3" />
          </svg>
        </button>
      )}

      {isOpen && createPortal(modalContent, document.body)}
    </>
  );
};

export default ProfileModal;