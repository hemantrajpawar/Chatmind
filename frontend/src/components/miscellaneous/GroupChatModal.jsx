import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import axios from "axios";

import { ChatState } from "../../Context/ChatProvider";
import UserBadgeItem from "../userAvatar/UserBadgeItem";
import UserListItem from "../userAvatar/UserListItem";
import "./GroupChatModal.css";

const GroupChatModal = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isExiting, setIsExiting] = useState(false);
  const [groupChatName, setGroupChatName] = useState("");
  const [selectedUsers, setSelectedUsers] = useState([]);
  const [searchResult, setSearchResult] = useState([]);
  const [loading, setLoading] = useState(false);

  const { chats, setChats } = ChatState();

  const openModal = () => {
    setIsOpen(true);
    setIsExiting(false);
  };

  const closeModal = () => {
    setIsExiting(true);
    setTimeout(() => {
      setIsOpen(false);
      setIsExiting(false);
      setSearchResult([]);
      setSelectedUsers([]);
      setGroupChatName("");
    }, 300);
  };

  const handleGroup = (user) => {
    if (selectedUsers.find((u) => u._id === user._id)) return;
    setSelectedUsers([...selectedUsers, user]);
  };

  const handleDelete = (user) => {
    setSelectedUsers(selectedUsers.filter((u) => u._id !== user._id));
  };

  const handleSearch = async (query) => {
    if (!query) {
      setSearchResult([]);
      return;
    }

    try {
      setLoading(true);
      const { data } = await axios.get(`/api/user?search=${query}`);
      setSearchResult(data);
    } catch {
      console.error("Failed to load users");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async () => {
    if (!groupChatName || selectedUsers.length < 2) {
      alert("Please provide a name and select at least 2 other members.");
      return;
    }

    try {
      const { data } = await axios.post("/api/chat/group", {
        name: groupChatName,
        users: JSON.stringify(selectedUsers.map((u) => u._id)),
      });

      setChats([data, ...chats]);
      closeModal();
    } catch {
      alert("Failed to create this hub. Try again later.");
    }
  };

  return (
    <>
      <span onClick={openModal}>{children}</span>

      {isOpen && createPortal(
        <div className={`modal-overlay ${isExiting ? 'exit' : ''}`} onClick={closeModal}>
          <div className={`modal ${isExiting ? 'exit' : ''}`} onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closeModal}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>

            <h2 className="modal-title">Forge a New Hub</h2>

            <div className="modal-body">
              <div className="input-group">
                <input
                  className="input-modern"
                  placeholder="The hub's designation"
                  value={groupChatName}
                  onChange={(e) => setGroupChatName(e.target.value)}
                />
              </div>

              <div className="input-group">
                <input
                  className="input-modern"
                  placeholder="Seek out fellow travelers"
                  onChange={(e) => handleSearch(e.target.value)}
                />
              </div>

              <div className="selected-users">
                {selectedUsers.map((u) => (
                  <UserBadgeItem
                    key={u._id}
                    user={u}
                    handleFunction={() => handleDelete(u)}
                  />
                ))}
              </div>

              <div className="search-results-modal">
                {loading ? (
                  <p style={{ textAlign: 'center', color: 'var(--text-dim)', padding: '20px' }}>Seeking connections...</p>
                ) : (
                  searchResult
                    .slice(0, 4)
                    .map((user) => (
                      <UserListItem
                        key={user._id}
                        user={user}
                        handleFunction={() => handleGroup(user)}
                      />
                    ))
                )}
              </div>
            </div>

            <div className="modal-footer">
              <button 
                className="create-btn-modern" 
                onClick={handleSubmit}
                disabled={!groupChatName || selectedUsers.length < 2}
              >
                Assemble Hub
              </button>
            </div>
          </div>
        </div>,
        document.body
      )}
    </>
  );
};

export default GroupChatModal;