import { useEffect, useState, useRef } from "react";
import axios from "axios";
import io from "socket.io-client";

import { ChatState } from "../Context/ChatProvider";
import {
  getChatPartnerName,
  getChatPartner,
} from "../config/ChatLogics";

import ScrollableChat from "./ScrollableChat";
import ProfileModal from "./miscellaneous/ProfileModal";
import UpdateGroupChatModal from "./miscellaneous/UpdateGroupChatModal";
import EmojiOptions from "./EmojiOptions";

import Lottie from "lottie-react";
import animationData from "../animations/typing.json";

import "./SingleChat.css";

const ENDPOINT =
  window.location.hostname === "localhost"
    ? "http://localhost:5000"
    : "https://chat-mind-production.up.railway.app/";

let socket;

const SingleChat = ({ fetchAgain, setFetchAgain }) => {
  const {
    selectedChat,
    setSelectedChat,
    user,
    setNotification,
  } = ChatState();

  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [newMessage, setNewMessage] = useState("");
  const [socketConnected, setSocketConnected] = useState(false);
  const [typing, setTyping] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [showEmoji, setShowEmoji] = useState(false);

  const selectedChatRef = useRef();

  useEffect(() => {
    socket = io(ENDPOINT);
    socket.emit("setup", user);
    socket.on("connected", () => setSocketConnected(true));
    socket.on("typing", () => setIsTyping(true));
    socket.on("stop typing", () => setIsTyping(false));

    return () => {
      socket.disconnect();
    };
  }, [user]);

  const fetchMessages = async () => {
    if (!selectedChat) return;
    try {
      setLoading(true);
      setMessages([]);
      const { data } = await axios.get(`/api/message/${selectedChat._id}`);
      setMessages(data);
      socket.emit("join chat", selectedChat._id);
    } catch {
      console.error("Failed to load messages");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMessages();
    selectedChatRef.current = selectedChat;
  }, [selectedChat]);

  useEffect(() => {
    if (!socket) return;
    const handleMessage = (newMsg) => {
      if (!selectedChatRef.current || selectedChatRef.current._id !== newMsg.chat._id) {
        setNotification((prev) => [newMsg, ...prev]);
        setFetchAgain((prev) => !prev);
      } else {
        setMessages((prev) => [...prev, newMsg]);
      }
    };
    socket.on("message recieved", handleMessage);
    return () => {
      socket.off("message recieved", handleMessage);
    };
  }, [setNotification, setFetchAgain]);

  const sendMessage = async (e) => {
    if ((e.key === "Enter" || e === "send") && newMessage.trim()) {
      socket.emit("stop typing", selectedChat._id);
      try {
        const messageToSend = newMessage;
        setNewMessage("");
        const { data } = await axios.post("/api/message", {
          content: messageToSend,
          chatId: selectedChat._id,
        });
        socket.emit("new message", data);
        setMessages((prev) => [...prev, data]);
      } catch {
        console.error("Message send failed");
      }
    }
  };

  const typingHandler = (e) => {
    setNewMessage(e.target.value);
    if (!socketConnected) return;

    if (!typing) {
      setTyping(true);
      socket.emit("typing", selectedChat._id);
    }

    const lastTypingTime = new Date().getTime();
    setTimeout(() => {
      const timeDiff = new Date().getTime() - lastTypingTime;
      if (timeDiff >= 3000 && typing) {
        socket.emit("stop typing", selectedChat._id);
        setTyping(false);
      }
    }, 3000);
  };

  if (!selectedChat) {
    return (
      <div className="singlechat-empty">
        <svg className="empty-icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
          <path d="M8 9h8M8 13h5" />
        </svg>
        <h2>Select a Mind</h2>
        <p>Pick a connection from the left to start your journey.</p>
      </div>
    );
  }

  const partner = !selectedChat.isGroupChat ? getChatPartner(user, selectedChat.users) : null;

  return (
    <div className="singlechat">
      <div className="singlechat-header">
        <div className="sh-left">
          <button className="back-btn" onClick={() => setSelectedChat(null)}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="19" y1="12" x2="5" y2="12" />
              <polyline points="12 19 5 12 12 5" />
            </svg>
          </button>

          {!selectedChat.isGroupChat ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <img 
                src={partner?.pic} 
                alt={partner?.name} 
                style={{ width: '40px', height: '40px', borderRadius: '12px', border: '1px solid var(--glass-border)' }} 
              />
              <div className="singlechat-title">
                {partner?.name}
              </div>
            </div>
          ) : (
            <div className="singlechat-title">{selectedChat.chatName.toUpperCase()}</div>
          )}
        </div>

        {!selectedChat.isGroupChat ? (
          <ProfileModal user={getChatPartner(user, selectedChat.users)}>
            <button className="back-btn">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="16" x2="12" y2="12" />
                <line x1="12" y1="8" x2="12.01" y2="8" />
              </svg>
            </button>
          </ProfileModal>
        ) : (
          <UpdateGroupChatModal
            fetchMessages={fetchMessages}
            fetchAgain={fetchAgain}
            setFetchAgain={setFetchAgain}
          >
             <button className="back-btn">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                  <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
             </button>
          </UpdateGroupChatModal>
        )}
      </div>

      <div className="singlechat-body">
        {loading ? (
          <div className="singlechat-empty"><h2>Synchronizing...</h2></div>
        ) : (
          <ScrollableChat messages={messages} />
        )}

        {isTyping && (
          <div className="typing-indicator-modern">
            Thinking...
          </div>
        )}
      </div>
      
      <div className="singlechat-input-wrapper">
        <div className="singlechat-input-container">
          <button className="emoji-btn-modern" style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '0 10px', display: 'flex', alignItems: 'center' }} onClick={() => setShowEmoji((p) => !p)}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={showEmoji ? 'var(--accent)' : 'var(--text-dim)'} strokeWidth="2">
              <circle cx="12" cy="12" r="10" />
              <path d="M8 14s1.5 2 4 2 4-2 4-2" />
              <line x1="9" y1="9" x2="9.01" y2="9" />
              <line x1="15" y1="9" x2="15.01" y2="9" />
            </svg>
          </button>
          
          <input
            placeholder="Type a message..."
            value={newMessage}
            onChange={typingHandler}
            onKeyDown={sendMessage}
          />

          <button className="send-btn-modern" onClick={() => sendMessage("send")}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="22" y1="2" x2="11" y2="13" />
              <polygon points="22 2 15 22 11 13 2 9 22 2" />
            </svg>
          </button>
        </div>

        {showEmoji && (
          <div className="emoji-picker-container" style={{ position: 'absolute', bottom: '100px', right: '24px', zIndex: 1000 }}>
            <EmojiOptions
              handleEmojiClick={(emoji) =>
                setNewMessage((prev) => prev + emoji)
              }
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default SingleChat;